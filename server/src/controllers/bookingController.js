const Booking = require('../models/Booking');
const Service = require('../models/Service');
const ServiceCategory = require('../models/ServiceCategory');
const Technician = require('../models/Technician');
const WebsiteSettings = require('../models/WebsiteSettings');
const {
  createBookingSchema,
  trackBookingSchema,
  updateBookingStatusSchema,
  assignTechnicianSchema,
} = require('../validators/schemas');
const { sendSuccess, sendError, asyncHandler } = require('../utils/apiResponse');
const { notifyNewBooking } = require('../services/emailService');
const { logAudit } = require('../utils/audit');

async function generateNextBookingId() {
  const last = await Booking.findOne({}).sort({ createdAt: -1 }).select('bookingId').lean();
  let nextNum = 1024;
  if (last && last.bookingId) {
    const match = last.bookingId.match(/RS-B-(\d+)/i);
    if (match) {
      nextNum = Math.max(1024, Number(match[1]) + 1);
    }
  }

  // Ensure uniqueness even under concurrent requests
  for (let i = 0; i < 10; i += 1) {
    const candidate = `RS-B-${nextNum + i}`;
    const exists = await Booking.exists({ bookingId: candidate });
    if (!exists) return candidate;
  }
  return `RS-B-${Date.now().toString().slice(-6)}`;
}

function computeWarrantyStatus(booking) {
  if (booking.status !== 'Service Completed' || !booking.completedAt || !booking.warrantyEnd) {
    return {
      isActive: false,
      label: 'গ্যারান্টি এখনো শুরু হয়নি (কাজ সম্পন্ন হলে ৫ দিনের গ্যারান্টি সক্রিয় হবে)',
      daysRemaining: 0,
    };
  }
  const now = new Date();
  const end = new Date(booking.warrantyEnd);
  const diffMs = end.getTime() - now.getTime();
  if (diffMs > 0) {
    const daysRemaining = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
    return {
      isActive: true,
      label: `৫ দিনের ফ্রি সার্ভিস গ্যারান্টি সক্রিয় (${daysRemaining} দিন বাকি)`,
      daysRemaining,
    };
  }
  return {
    isActive: false,
    label: '৫ দিনের গ্যারান্টি মেয়াদ শেষ হয়েছে',
    daysRemaining: 0,
  };
}

const createBooking = asyncHandler(async (req, res) => {
  const parsed = createBookingSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, {
      statusCode: 400,
      message: parsed.error.issues[0]?.message || 'বুকিং ফরমের তথ্য সঠিক নয়।',
      errors: parsed.error.issues,
    });
  }

  const data = parsed.data;

  // Prevent duplicate submission via idempotencyKey or rapid identical submission (within 60s)
  if (data.idempotencyKey) {
    const existing = await Booking.findOne({ idempotencyKey: data.idempotencyKey })
      .populate('service', 'name nameEn slug startingPrice')
      .populate('serviceCategory', 'name nameEn');
    if (existing) {
      return sendSuccess(res, {
        statusCode: 200,
        message: 'আপনার বুকিংটি ইতিমধ্যেই গৃহীত হয়েছে।',
        data: existing,
      });
    }
  }

  const sixtySecAgo = new Date(Date.now() - 60 * 1000);
  const recentDuplicate = await Booking.findOne({
    phone: data.phone,
    service: data.service,
    area: data.area,
    createdAt: { $gte: sixtySecAgo },
  });
  if (recentDuplicate) {
    return sendError(res, {
      statusCode: 409,
      message: `এই নম্বরে একটু আগেই একটি বুকিং (${recentDuplicate.bookingId}) জমা হয়েছে। ডুপ্লিকেট বুকিং এড়াতে অনুগ্রহ করে অপেক্ষা করুন বা ট্র্যাক করুন।`,
    });
  }

  const [categoryDoc, serviceDoc, settings] = await Promise.all([
    ServiceCategory.findById(data.serviceCategory),
    Service.findById(data.service),
    WebsiteSettings.findOne({ singletonKey: 'main' }).lean(),
  ]);

  if (!categoryDoc || !serviceDoc) {
    return sendError(res, { statusCode: 404, message: 'নির্বাচিত সার্ভিস বা ক্যাটাগরি পাওয়া যায়নি।' });
  }

  const uploadedImages = (req.files || []).map((f) => `/uploads/bookings/${f.filename}`);
  const bookingId = await generateNextBookingId();
  const warrantyDays = settings?.warrantySettings?.durationDays || 5;

  const booking = await Booking.create({
    bookingId,
    customerName: data.customerName,
    phone: data.phone,
    propertyType: data.propertyType,
    serviceCategory: categoryDoc._id,
    service: serviceDoc._id,
    area: data.area,
    fullAddress: data.fullAddress,
    preferredTime: data.preferredTime,
    problemDescription: data.problemDescription,
    uploadedImages,
    estimatedPrice: data.estimatedPrice ?? serviceDoc.startingPrice ?? 0,
    status: 'Booking Received',
    statusHistory: [{ status: 'Booking Received', changedAt: new Date(), note: 'গ্রাহকের বুকিং রিকোয়েস্ট গৃহীত হয়েছে' }],
    warrantyDays,
    idempotencyKey: data.idempotencyKey || null,
  });

  // Fire email notification without breaking saved booking on failure
  notifyNewBooking(booking, serviceDoc.name, categoryDoc.name).catch((err) => {
    console.error('Background booking email error:', err.message);
  });

  const populated = await Booking.findById(booking._id)
    .populate('service', 'name nameEn slug startingPrice isDemoPrice')
    .populate('serviceCategory', 'name nameEn slug')
    .lean();

  return sendSuccess(res, {
    statusCode: 201,
    message: `আপনার বুকিং সফলভাবে সম্পন্ন হয়েছে! বুকিং আইডি: ${booking.bookingId}`,
    data: populated,
  });
});

const trackBooking = asyncHandler(async (req, res) => {
  const parsed = trackBookingSchema.safeParse({
    bookingId: req.query.bookingId,
    phone: req.query.phone,
  });

  if (!parsed.success) {
    return sendError(res, {
      statusCode: 400,
      message: parsed.error.issues[0]?.message || 'সঠিক বুকিং আইডি ও মোবাইল নম্বর দিন।',
      errors: parsed.error.issues,
    });
  }

  const { bookingId, phone } = parsed.data;
  const booking = await Booking.findOne({ bookingId, phone })
    .populate('service', 'name nameEn slug')
    .populate('serviceCategory', 'name nameEn')
    .populate('technician', 'name technicianId experience verificationStatus availabilityStatus')
    .select('-adminNotes -idempotencyKey')
    .lean();

  if (!booking) {
    return sendError(res, {
      statusCode: 404,
      message: 'প্রদত্ত বুকিং আইডি এবং মোবাইল নম্বরের সাথে কোনো বুকিং পাওয়া যায়নি।',
    });
  }

  const warrantyStatus = computeWarrantyStatus(booking);

  return sendSuccess(res, {
    message: 'বুকিংয়ের সর্বশেষ অবস্থা পাওয়া গেছে।',
    data: {
      booking,
      warrantyStatus,
    },
  });
});

const getAllBookings = asyncHandler(async (req, res) => {
  const page = Math.max(1, Number(req.query.page) || 1);
  const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 20));
  const skip = (page - 1) * limit;

  const filter = {};
  if (req.query.status) {
    filter.status = req.query.status;
  }
  if (req.query.search && String(req.query.search).trim()) {
    const q = String(req.query.search).trim();
    filter.$or = [
      { bookingId: { $regex: q, $options: 'i' } },
      { customerName: { $regex: q, $options: 'i' } },
      { phone: { $regex: q, $options: 'i' } },
      { area: { $regex: q, $options: 'i' } },
    ];
  }
  if (req.query.dateFrom || req.query.dateTo) {
    filter.createdAt = {};
    if (req.query.dateFrom) {
      filter.createdAt.$gte = new Date(req.query.dateFrom);
    }
    if (req.query.dateTo) {
      const end = new Date(req.query.dateTo);
      end.setHours(23, 59, 59, 999);
      filter.createdAt.$lte = end;
    }
  }

  const [bookings, total] = await Promise.all([
    Booking.find(filter)
      .populate('service', 'name nameEn slug startingPrice')
      .populate('serviceCategory', 'name nameEn')
      .populate('technician', 'name technicianId skills availabilityStatus')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),
    Booking.countDocuments(filter),
  ]);

  const enriched = bookings.map((b) => ({
    ...b,
    warrantyStatus: computeWarrantyStatus(b),
  }));

  return sendSuccess(res, {
    message: 'বুকিং তালিকা।',
    data: enriched,
    meta: { page, limit, total, totalPages: Math.ceil(total / limit) },
  });
});

const getBookingById = asyncHandler(async (req, res) => {
  const booking = await Booking.findById(req.params.id)
    .populate('service', 'name nameEn slug skillTags category')
    .populate('serviceCategory', 'name nameEn')
    .populate('technician', 'name technicianId skills serviceAreas availabilityStatus')
    .lean();

  if (!booking) {
    return sendError(res, { statusCode: 404, message: 'বুকিং পাওয়া যায়নি।' });
  }

  return sendSuccess(res, {
    message: 'বুকিং বিস্তারিত।',
    data: {
      ...booking,
      warrantyStatus: computeWarrantyStatus(booking),
    },
  });
});

const updateBookingStatus = asyncHandler(async (req, res) => {
  const parsed = updateBookingStatusSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, {
      statusCode: 400,
      message: parsed.error.issues[0]?.message || 'স্ট্যাটাস তথ্য সঠিক নয়।',
      errors: parsed.error.issues,
    });
  }

  const booking = await Booking.findById(req.params.id);
  if (!booking) {
    return sendError(res, { statusCode: 404, message: 'বুকিং পাওয়া যায়নি।' });
  }

  const { status, adminNotes, finalPrice, note } = parsed.data;
  const previousStatus = booking.status;
  booking.status = status;

  if (adminNotes !== undefined) booking.adminNotes = adminNotes;
  if (finalPrice !== undefined) booking.finalPrice = finalPrice;

  if (status !== previousStatus) {
    booking.statusHistory.push({
      status,
      changedAt: new Date(),
      note: note || `স্ট্যাটাস পরিবর্তিত হয়েছে: ${status}`,
    });
  }

  if (status === 'Service Completed' && previousStatus !== 'Service Completed') {
    const settings = await WebsiteSettings.findOne({ singletonKey: 'main' }).lean();
    const days = settings?.warrantySettings?.durationDays || 5;
    const completedAt = new Date();
    const warrantyEnd = new Date(completedAt.getTime() + days * 24 * 60 * 60 * 1000);

    booking.completedAt = completedAt;
    booking.warrantyStart = completedAt;
    booking.warrantyEnd = warrantyEnd;
    booking.warrantyDays = days;

    if (booking.technician) {
      await Technician.findByIdAndUpdate(booking.technician, { $inc: { completedJobs: 1 } });
    }
  }

  await booking.save();

  await logAudit({
    req,
    action: 'UPDATE_BOOKING_STATUS',
    targetCollection: 'Booking',
    targetId: booking._id,
    details: { bookingId: booking.bookingId, from: previousStatus, to: status },
  });

  const updated = await Booking.findById(booking._id)
    .populate('service', 'name nameEn slug')
    .populate('serviceCategory', 'name nameEn')
    .populate('technician', 'name technicianId availabilityStatus')
    .lean();

  return sendSuccess(res, {
    message: 'বুকিং স্ট্যাটাস আপডেট করা হয়েছে।',
    data: {
      ...updated,
      warrantyStatus: computeWarrantyStatus(updated),
    },
  });
});

const assignTechnician = asyncHandler(async (req, res) => {
  const parsed = assignTechnicianSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, {
      statusCode: 400,
      message: parsed.error.issues[0]?.message || 'টেকনিশিয়ান নির্বাচন সঠিক নয়।',
    });
  }

  const booking = await Booking.findById(req.params.id).populate('service', 'name nameEn skillTags category');
  if (!booking) {
    return sendError(res, { statusCode: 404, message: 'বুকিং পাওয়া যায়নি।' });
  }

  const tech = await Technician.findById(parsed.data.technicianId);
  if (!tech) {
    return sendError(res, { statusCode: 404, message: 'টেকনিশিয়ান পাওয়া যায়নি।' });
  }

  if (tech.availabilityStatus === 'On Leave') {
    return sendError(res, {
      statusCode: 400,
      message: `${tech.name} (${tech.technicianId}) বর্তমানে ছুটিতে (On Leave) আছেন। সক্রিয় টেকনিশিয়ান নির্বাচন করুন।`,
    });
  }

  // Check compatibility: either serviceCategory matches OR at least one skill tag matches
  const catMatches = (tech.serviceCategories || []).some(
    (c) => String(c) === String(booking.serviceCategory) || String(c) === String(booking.service?.category)
  );
  const serviceSkills = booking.service?.skillTags || [];
  const skillMatches =
    serviceSkills.length === 0 ||
    (tech.skills || []).some((sk) => serviceSkills.includes(sk));

  if (!catMatches && !skillMatches) {
    return sendError(res, {
      statusCode: 400,
      message: `নির্বাচিত টেকনিশিয়ানের (${tech.name}) দক্ষতা এই সার্ভিসের (${booking.service?.name}) সাথে সামঞ্জস্যপূর্ণ নয়।`,
    });
  }

  booking.technician = tech._id;
  if (parsed.data.adminNotes !== undefined) {
    booking.adminNotes = parsed.data.adminNotes;
  }
  if (booking.status === 'Booking Received') {
    booking.status = 'Technician Assigned';
    booking.statusHistory.push({
      status: 'Technician Assigned',
      changedAt: new Date(),
      note: `টেকনিশিয়ান নির্ধারিত: ${tech.name} (${tech.technicianId})`,
    });
  }

  await booking.save();

  await logAudit({
    req,
    action: 'ASSIGN_TECHNICIAN',
    targetCollection: 'Booking',
    targetId: booking._id,
    details: { bookingId: booking.bookingId, technicianId: tech.technicianId },
  });

  const updated = await Booking.findById(booking._id)
    .populate('service', 'name nameEn slug')
    .populate('serviceCategory', 'name nameEn')
    .populate('technician', 'name technicianId skills availabilityStatus')
    .lean();

  return sendSuccess(res, {
    message: `টেকনিশিয়ান ${tech.name} (${tech.technicianId}) নির্ধারিত হয়েছেন।`,
    data: {
      ...updated,
      warrantyStatus: computeWarrantyStatus(updated),
    },
  });
});

module.exports = {
  createBooking,
  trackBooking,
  getAllBookings,
  getBookingById,
  updateBookingStatus,
  assignTechnician,
  computeWarrantyStatus,
};
