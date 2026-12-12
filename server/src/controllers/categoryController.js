const ServiceCategory = require('../models/ServiceCategory');
const Service = require('../models/Service');
const { categorySchema } = require('../validators/schemas');
const { sendSuccess, sendError, asyncHandler } = require('../utils/apiResponse');
const { logAudit } = require('../utils/audit');

const getCategories = asyncHandler(async (req, res) => {
  const includeInactive = req.query.all === 'true' && Boolean(req.admin);
  const filter = includeInactive ? {} : { activeStatus: true };

  if (req.query.propertyType) {
    filter.propertyTypes = req.query.propertyType;
  }

  const categories = await ServiceCategory.find(filter).sort({ displayOrder: 1, createdAt: 1 }).lean();

  // Include active service count & preview services
  const services = await Service.find(includeInactive ? {} : { activeStatus: true })
    .select('name nameEn slug category startingPrice isDemoPrice propertyTypes icon displayOrder')
    .sort({ displayOrder: 1 })
    .lean();

  const grouped = new Map();
  for (const svc of services) {
    const k = String(svc.category);
    if (!grouped.has(k)) grouped.set(k, []);
    grouped.get(k).push(svc);
  }

  const enriched = categories.map((cat) => ({
    ...cat,
    services: grouped.get(String(cat._id)) || [],
  }));

  return sendSuccess(res, {
    message: 'সার্ভিস ক্যাটাগরি তালিকা।',
    data: enriched,
  });
});

const createCategory = asyncHandler(async (req, res) => {
  const parsed = categorySchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, {
      statusCode: 400,
      message: parsed.error.issues[0]?.message || 'ক্যাটাগরি তথ্য সঠিক নয়।',
      errors: parsed.error.issues,
    });
  }

  const category = await ServiceCategory.create(parsed.data);
  await logAudit({
    req,
    action: 'CREATE_CATEGORY',
    targetCollection: 'ServiceCategory',
    targetId: category._id,
    details: { name: category.nameEn, slug: category.slug },
  });

  return sendSuccess(res, {
    statusCode: 201,
    message: 'নতুন সার্ভিস ক্যাটাগরি তৈরি হয়েছে।',
    data: category,
  });
});

const updateCategory = asyncHandler(async (req, res) => {
  const parsed = categorySchema.partial().safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, {
      statusCode: 400,
      message: parsed.error.issues[0]?.message || 'আপডেট তথ্য সঠিক নয়।',
      errors: parsed.error.issues,
    });
  }

  const category = await ServiceCategory.findByIdAndUpdate(req.params.id, parsed.data, {
    new: true,
    runValidators: true,
  });

  if (!category) {
    return sendError(res, { statusCode: 404, message: 'ক্যাটাগরি পাওয়া যায়নি।' });
  }

  await logAudit({
    req,
    action: 'UPDATE_CATEGORY',
    targetCollection: 'ServiceCategory',
    targetId: category._id,
    details: parsed.data,
  });

  return sendSuccess(res, {
    message: 'ক্যাটাগরি আপডেট হয়েছে।',
    data: category,
  });
});

const deleteCategory = asyncHandler(async (req, res) => {
  const linkedCount = await Service.countDocuments({ category: req.params.id });
  if (linkedCount > 0) {
    return sendError(res, {
      statusCode: 400,
      message: `এই ক্যাটাগরিতে ${linkedCount}টি সার্ভিস যুক্ত রয়েছে। আগে সার্ভিসগুলো সরিয়ে নিন বা নিষ্ক্রিয় করুন।`,
    });
  }

  const deleted = await ServiceCategory.findByIdAndDelete(req.params.id);
  if (!deleted) {
    return sendError(res, { statusCode: 404, message: 'ক্যাটাগরি পাওয়া যায়নি।' });
  }

  await logAudit({
    req,
    action: 'DELETE_CATEGORY',
    targetCollection: 'ServiceCategory',
    targetId: deleted._id,
    details: { name: deleted.nameEn },
  });

  return sendSuccess(res, { message: 'ক্যাটাগরি ডিলিট করা হয়েছে।' });
});

module.exports = { getCategories, createCategory, updateCategory, deleteCategory };
