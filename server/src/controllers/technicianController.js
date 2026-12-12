const Technician = require('../models/Technician');
const { technicianSchema } = require('../validators/schemas');
const { sendSuccess, sendError, asyncHandler } = require('../utils/apiResponse');
const { logAudit } = require('../utils/audit');

const getTechnicians = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.skill) {
    filter.skills = req.query.skill;
  }
  if (req.query.area) {
    filter.serviceAreas = req.query.area;
  }
  if (req.query.availability) {
    filter.availabilityStatus = req.query.availability;
  }
  if (req.query.category) {
    filter.serviceCategories = req.query.category;
  }
  if (req.query.search && String(req.query.search).trim()) {
    const q = String(req.query.search).trim();
    filter.$or = [
      { name: { $regex: q, $options: 'i' } },
      { technicianId: { $regex: q, $options: 'i' } },
      { skills: { $regex: q, $options: 'i' } },
      { serviceAreas: { $regex: q, $options: 'i' } },
    ];
  }

  const includePrivatePhone = Boolean(req.admin);
  const query = Technician.find(filter)
    .populate('serviceCategories', 'name nameEn slug')
    .sort({ technicianId: 1 });

  if (includePrivatePhone) {
    query.select('+phone');
  } else {
    query.select('-phone');
  }

  const technicians = await query.lean();
  return sendSuccess(res, {
    message: 'টেকনিশিয়ান তালিকা।',
    data: technicians,
  });
});

const getTechnicianById = asyncHandler(async (req, res) => {
  const identifier = req.params.id;
  const isObjectId = /^[0-9a-fA-F]{24}$/.test(identifier);

  const query = isObjectId
    ? Technician.findById(identifier)
    : Technician.findOne({ technicianId: identifier.toUpperCase() });

  if (req.admin) {
    query.select('+phone');
  } else {
    query.select('-phone');
  }

  const technician = await query.populate('serviceCategories', 'name nameEn slug').lean();

  if (!technician) {
    return sendError(res, { statusCode: 404, message: 'টেকনিশিয়ান প্রোফাইল পাওয়া যায়নি।' });
  }

  return sendSuccess(res, {
    message: 'টেকনিশিয়ান প্রোফাইল।',
    data: technician,
  });
});

const createTechnician = asyncHandler(async (req, res) => {
  const parsed = technicianSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, {
      statusCode: 400,
      message: parsed.error.issues[0]?.message || 'টেকনিশিয়ান তথ্য সঠিক নয়।',
      errors: parsed.error.issues,
    });
  }

  const technician = await Technician.create(parsed.data);
  await logAudit({
    req,
    action: 'CREATE_TECHNICIAN',
    targetCollection: 'Technician',
    targetId: technician._id,
    details: { technicianId: technician.technicianId, name: technician.name },
  });

  return sendSuccess(res, {
    statusCode: 201,
    message: 'নতুন টেকনিশিয়ান যুক্ত হয়েছে।',
    data: technician,
  });
});

const updateTechnician = asyncHandler(async (req, res) => {
  const parsed = technicianSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, {
      statusCode: 400,
      message: parsed.error.issues[0]?.message || 'আপডেট তথ্য সঠিক নয়।',
      errors: parsed.error.issues,
    });
  }

  const technician = await Technician.findByIdAndUpdate(req.params.id, parsed.data, {
    new: true,
    runValidators: true,
  }).select('+phone');

  if (!technician) {
    return sendError(res, { statusCode: 404, message: 'টেকনিশিয়ান পাওয়া যায়নি।' });
  }

  await logAudit({
    req,
    action: 'UPDATE_TECHNICIAN',
    targetCollection: 'Technician',
    targetId: technician._id,
    details: { technicianId: technician.technicianId },
  });

  return sendSuccess(res, {
    message: 'টেকনিশিয়ান প্রোফাইল আপডেট হয়েছে।',
    data: technician,
  });
});

const deleteTechnician = asyncHandler(async (req, res) => {
  const deleted = await Technician.findByIdAndDelete(req.params.id);
  if (!deleted) {
    return sendError(res, { statusCode: 404, message: 'টেকনিশিয়ান পাওয়া যায়নি।' });
  }

  await logAudit({
    req,
    action: 'DELETE_TECHNICIAN',
    targetCollection: 'Technician',
    targetId: deleted._id,
    details: { technicianId: deleted.technicianId, name: deleted.name },
  });

  return sendSuccess(res, { message: 'টেকনিশিয়ান ডিলিট করা হয়েছে।' });
});

module.exports = {
  getTechnicians,
  getTechnicianById,
  createTechnician,
  updateTechnician,
  deleteTechnician,
};
