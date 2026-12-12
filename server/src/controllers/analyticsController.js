const Booking = require('../models/Booking');
const Technician = require('../models/Technician');
const TechnicianApplication = require('../models/TechnicianApplication');
const Review = require('../models/Review');
const AuditLog = require('../models/AuditLog');
const { sendSuccess, asyncHandler } = require('../utils/apiResponse');

const getAnalytics = asyncHandler(async (_req, res) => {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
  sevenDaysAgo.setHours(0, 0, 0, 0);

  const [
    newBookings,
    ongoingBookings,
    completedBookings,
    totalTechnicians,
    pendingApplications,
    pendingReviews,
    dailyStatsRaw,
    categoryDemandRaw,
    serviceDemandRaw,
    recentBookings,
    recentLogs,
  ] = await Promise.all([
    Booking.countDocuments({ status: 'Booking Received' }),
    Booking.countDocuments({ status: { $in: ['Technician Assigned', 'Technician on the Way'] } }),
    Booking.countDocuments({ status: 'Service Completed' }),
    Technician.countDocuments(),
    TechnicianApplication.countDocuments({ status: 'Pending' }),
    Review.countDocuments({ approvalStatus: 'Pending' }),
    Booking.aggregate([
      { $match: { createdAt: { $gte: sevenDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]),
    Booking.aggregate([
      {
        $group: {
          _id: '$serviceCategory',
          count: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: 'servicecategories',
          localField: '_id',
          foreignField: '_id',
          as: 'cat',
        },
      },
      { $unwind: { path: '$cat', preserveNullAndEmptyArrays: true } },
      {
        $project: {
          name: { $ifNull: ['$cat.name', 'অন্যান্য'] },
          nameEn: { $ifNull: ['$cat.nameEn', 'Other'] },
          count: 1,
        },
      },
      { $sort: { count: -1 } },
    ]),
    Booking.aggregate([
      {
        $group: {
          _id: '$service',
          count: { $sum: 1 },
        },
      },
      {
        $lookup: {
          from: 'services',
          localField: '_id',
          foreignField: '_id',
          as: 'svc',
        },
      },
      { $unwind: { path: '$svc', preserveNullAndEmptyArrays: true } },
      {
        $project: {
          name: { $ifNull: ['$svc.name', 'সার্ভিস'] },
          count: 1,
        },
      },
      { $sort: { count: -1 } },
      { $limit: 6 },
    ]),
    Booking.find({})
      .populate('service', 'name nameEn')
      .populate('serviceCategory', 'name nameEn')
      .populate('technician', 'name technicianId')
      .sort({ createdAt: -1 })
      .limit(8)
      .lean(),
    AuditLog.find({}).sort({ createdAt: -1 }).limit(10).lean(),
  ]);

  // Fill in all 7 days even if count is 0
  const dayMap = new Map(dailyStatsRaw.map((d) => [d._id, d.count]));
  const last7Days = [];
  for (let i = 6; i >= 0; i -= 1) {
    const dt = new Date();
    dt.setDate(dt.getDate() - i);
    const key = dt.toISOString().slice(0, 10);
    last7Days.push({
      date: key,
      label: dt.toLocaleDateString('bn-BD', { weekday: 'short', day: 'numeric' }),
      bookings: dayMap.get(key) || 0,
    });
  }

  return sendSuccess(res, {
    message: 'অ্যাডমিন অ্যানালিটিক্স।',
    data: {
      kpis: {
        newBookings,
        ongoingBookings,
        completedBookings,
        totalTechnicians,
        pendingApplications,
        pendingReviews,
      },
      last7Days,
      categoryDemand: categoryDemandRaw,
      serviceDemand: serviceDemandRaw,
      recentBookings,
      recentLogs,
    },
  });
});

module.exports = { getAnalytics };
