const Service = require('../models/Service');
const ServiceCategory = require('../models/ServiceCategory');
const Technician = require('../models/Technician');
const { serviceSchema } = require('../validators/schemas');
const { sendSuccess, sendError, asyncHandler } = require('../utils/apiResponse');
const { logAudit } = require('../utils/audit');

const getServices = asyncHandler(async (req, res) => {
  const includeInactive = req.query.all === 'true';
  const filter = includeInactive ? {} : { activeStatus: true };

  if (req.query.category) {
    // Support either ObjectId or category slug
    if (req.query.category.match(/^[0-9a-fA-F]{24}$/)) {
      filter.category = req.query.category;
    } else {
      const cat = await ServiceCategory.findOne({ slug: req.query.category.toLowerCase() }).select('_id');
      if (cat) filter.category = cat._id;
    }
  }

  if (req.query.propertyType) {
    filter.propertyTypes = req.query.propertyType;
  }

  if (req.query.featured === 'true') {
    filter.featured = true;
  }

  if (req.query.search && String(req.query.search).trim()) {
    const q = String(req.query.search).trim();
    filter.$or = [
      { name: { $regex: q, $options: 'i' } },
      { nameEn: { $regex: q, $options: 'i' } },
      { description: { $regex: q, $options: 'i' } },
      { descriptionBn: { $regex: q, $options: 'i' } },
    ];
  }

  const services = await Service.find(filter)
    .populate('category', 'name nameEn slug categoryNumber')
    .sort({ displayOrder: 1, createdAt: 1 })
    .lean();

  return sendSuccess(res, {
    message: 'সার্ভিস তালিকা।',
    data: services,
  });
});

const getServiceBySlug = asyncHandler(async (req, res) => {
  const service = await Service.findOne({ slug: req.params.slug.toLowerCase(), activeStatus: true })
    .populate('category', 'name nameEn slug categoryNumber description descriptionBn')
    .populate('relatedServices', 'name nameEn slug startingPrice isDemoPrice icon estimatedDuration')
    .lean();

  if (!service) {
    return sendError(res, { statusCode: 404, message: 'সার্ভিসটি পাওয়া যায়নি।' });
  }

  // Pull matching technicians from the single shared Technician collection
  const skillOrCatFilter = {
    availabilityStatus: { $ne: 'On Leave' },
    $or: [{ serviceCategories: service.category._id }],
  };
  if (service.skillTags && service.skillTags.length > 0) {
    skillOrCatFilter.$or.push({ skills: { $in: service.skillTags } });
  }

  const technicians = await Technician.find(skillOrCatFilter)
    .select('-phone')
    .sort({ completedJobs: -1 })
    .limit(6)
    .lean();

  return sendSuccess(res, {
    message: 'সার্ভিসের বিস্তারিত তথ্য।',
    data: {
      service,
      technicians,
    },
  });
});

const createService = asyncHandler(async (req, res) => {
  const parsed = serviceSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, {
      statusCode: 400,
      message: parsed.error.issues[0]?.message || 'সার্ভিস তথ্য সঠিক নয়।',
      errors: parsed.error.issues,
    });
  }

  const categoryExists = await ServiceCategory.findById(parsed.data.category);
  if (!categoryExists) {
    return sendError(res, { statusCode: 404, message: 'নির্বাচিত ক্যাটাগরি পাওয়া যায়নি।' });
  }

  const service = await Service.create(parsed.data);
  await logAudit({
    req,
    action: 'CREATE_SERVICE',
    targetCollection: 'Service',
    targetId: service._id,
    details: { nameEn: service.nameEn, slug: service.slug },
  });

  return sendSuccess(res, {
    statusCode: 201,
    message: 'নতুন সার্ভিস যুক্ত করা হয়েছে।',
    data: service,
  });
});

const updateService = asyncHandler(async (req, res) => {
  const parsed = serviceSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, {
      statusCode: 400,
      message: parsed.error.issues[0]?.message || 'সার্ভিস আপডেট তথ্য সঠিক নয়।',
      errors: parsed.error.issues,
    });
  }

  const service = await Service.findByIdAndUpdate(req.params.id, parsed.data, {
    new: true,
    runValidators: true,
  }).populate('category', 'name nameEn slug');

  if (!service) {
    return sendError(res, { statusCode: 404, message: 'সার্ভিসটি পাওয়া যায়নি।' });
  }

  await logAudit({
    req,
    action: 'UPDATE_SERVICE',
    targetCollection: 'Service',
    targetId: service._id,
    details: { nameEn: service.nameEn },
  });

  return sendSuccess(res, {
    message: 'সার্ভিস আপডেট হয়েছে।',
    data: service,
  });
});

const deleteService = asyncHandler(async (req, res) => {
  const deleted = await Service.findByIdAndDelete(req.params.id);
  if (!deleted) {
    return sendError(res, { statusCode: 404, message: 'সার্ভিসটি পাওয়া যায়নি।' });
  }

  await logAudit({
    req,
    action: 'DELETE_SERVICE',
    targetCollection: 'Service',
    targetId: deleted._id,
    details: { nameEn: deleted.nameEn },
  });

  return sendSuccess(res, { message: 'সার্ভিস ডিলিট করা হয়েছে।' });
});

module.exports = {
  getServices,
  getServiceBySlug,
  createService,
  updateService,
  deleteService,
};
