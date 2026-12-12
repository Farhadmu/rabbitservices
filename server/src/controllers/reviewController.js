const Review = require('../models/Review');
const { createReviewSchema, reviewApprovalSchema } = require('../validators/schemas');
const { sendSuccess, sendError, asyncHandler } = require('../utils/apiResponse');
const { notifyNewReview } = require('../services/emailService');
const { logAudit } = require('../utils/audit');

const createReview = asyncHandler(async (req, res) => {
  const parsed = createReviewSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, {
      statusCode: 400,
      message: parsed.error.issues[0]?.message || 'মতামতের তথ্য সঠিক নয়।',
      errors: parsed.error.issues,
    });
  }

  const review = await Review.create({
    customerName: parsed.data.customerName,
    area: parsed.data.area || 'ঢাকা',
    service: parsed.data.service || null,
    serviceName: parsed.data.serviceName || '',
    bookingId: parsed.data.bookingId || '',
    rating: parsed.data.rating,
    comment: parsed.data.comment,
    approvalStatus: 'Pending',
  });

  notifyNewReview(review).catch((err) => {
    console.error('Review email error:', err.message);
  });

  return sendSuccess(res, {
    statusCode: 201,
    message: 'আপনার মতামতের জন্য ধন্যবাদ! অ্যাডমিন পর্যালোচনার পর এটি ওয়েবসাইটে প্রকাশিত হবে।',
    data: review,
  });
});

const getApprovedReviews = asyncHandler(async (_req, res) => {
  const reviews = await Review.find({ approvalStatus: 'Approved' })
    .populate('service', 'name nameEn slug')
    .sort({ createdAt: -1 })
    .limit(20)
    .lean();

  return sendSuccess(res, {
    message: 'অনুমোদিত গ্রাহক মতামত।',
    data: reviews,
  });
});

const getAllReviews = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.approvalStatus) {
    filter.approvalStatus = req.query.approvalStatus;
  }

  const reviews = await Review.find(filter)
    .populate('service', 'name nameEn slug')
    .sort({ createdAt: -1 })
    .lean();

  return sendSuccess(res, {
    message: 'সকল গ্রাহক মতামত।',
    data: reviews,
  });
});

const updateReviewApproval = asyncHandler(async (req, res) => {
  const parsed = reviewApprovalSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, {
      statusCode: 400,
      message: 'অ্যাপ্রুভাল স্ট্যাটাস সঠিক নয়।',
    });
  }

  const review = await Review.findByIdAndUpdate(
    req.params.id,
    {
      approvalStatus: parsed.data.approvalStatus,
      reviewedBy: req.admin._id,
    },
    { new: true }
  );

  if (!review) {
    return sendError(res, { statusCode: 404, message: 'রিভিউটি পাওয়া যায়নি।' });
  }

  await logAudit({
    req,
    action: 'UPDATE_REVIEW_APPROVAL',
    targetCollection: 'Review',
    targetId: review._id,
    details: { approvalStatus: review.approvalStatus },
  });

  return sendSuccess(res, {
    message: 'রিভিউ স্ট্যাটাস আপডেট হয়েছে।',
    data: review,
  });
});

module.exports = {
  createReview,
  getApprovedReviews,
  getAllReviews,
  updateReviewApproval,
};
