const TechnicianApplication = require('../models/TechnicianApplication');
const { createApplicationSchema, updateApplicationSchema } = require('../validators/schemas');
const { sendSuccess, sendError, asyncHandler } = require('../utils/apiResponse');
const { notifyNewApplication } = require('../services/emailService');
const { logAudit } = require('../utils/audit');

const createApplication = asyncHandler(async (req, res) => {
  const parsed = createApplicationSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, {
      statusCode: 400,
      message: parsed.error.issues[0]?.message || 'আবেদনের তথ্য সঠিক নয়।',
      errors: parsed.error.issues,
    });
  }

  const skillsArray = Array.isArray(parsed.data.skills)
    ? parsed.data.skills
    : parsed.data.skills
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

  const application = await TechnicianApplication.create({
    name: parsed.data.name,
    phone: parsed.data.phone,
    skills: skillsArray,
    experience: parsed.data.experience,
    preferredServiceArea: parsed.data.preferredServiceArea,
  });

  notifyNewApplication(application).catch((err) => {
    console.error('Application email error:', err.message);
  });

  return sendSuccess(res, {
    statusCode: 201,
    message: 'আপনার টেকনিশিয়ান আবেদন সফলভাবে জমা হয়েছে। আমাদের টিম যাচাই করে যোগাযোগ করবে।',
    data: application,
  });
});

const getApplications = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.status) {
    filter.status = req.query.status;
  }

  const applications = await TechnicianApplication.find(filter)
    .populate('reviewedBy', 'name email')
    .sort({ createdAt: -1 })
    .lean();

  return sendSuccess(res, {
    message: 'টেকনিশিয়ান আবেদন তালিকা।',
    data: applications,
  });
});

const updateApplication = asyncHandler(async (req, res) => {
  const parsed = updateApplicationSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, {
      statusCode: 400,
      message: parsed.error.issues[0]?.message || 'আপডেট তথ্য সঠিক নয়।',
    });
  }

  const application = await TechnicianApplication.findByIdAndUpdate(
    req.params.id,
    {
      status: parsed.data.status,
      adminNotes: parsed.data.adminNotes ?? '',
      reviewedBy: req.admin._id,
      reviewedAt: new Date(),
    },
    { new: true }
  );

  if (!application) {
    return sendError(res, { statusCode: 404, message: 'আবেদনটি পাওয়া যায়নি।' });
  }

  await logAudit({
    req,
    action: 'REVIEW_APPLICATION',
    targetCollection: 'TechnicianApplication',
    targetId: application._id,
    details: { status: application.status, name: application.name },
  });

  return sendSuccess(res, {
    message: 'আবেদন স্ট্যাটাস আপডেট হয়েছে।',
    data: application,
  });
});

module.exports = { createApplication, getApplications, updateApplication };
