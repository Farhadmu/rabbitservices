const express = require('express');
const rateLimit = require('express-rate-limit');
const {
  createBooking,
  trackBooking,
  getAllBookings,
  getBookingById,
  updateBookingStatus,
  assignTechnician,
} = require('../controllers/bookingController');
const { protectAdmin, requireRole } = require('../middleware/auth');
const { uploadBookingImages } = require('../middleware/upload');

const router = express.Router();

const publicBookingLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'অনেকগুলো অনুরোধ পাঠানো হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর চেষ্টা করুন।',
  },
});

router.post('/', publicBookingLimiter, uploadBookingImages.array('images', 4), createBooking);
router.get('/track', publicBookingLimiter, trackBooking);

router.get('/', protectAdmin, getAllBookings);
router.get('/:id', protectAdmin, getBookingById);
router.patch('/:id/status', protectAdmin, requireRole('super_admin', 'admin', 'operator'), updateBookingStatus);
router.patch('/:id/assign-technician', protectAdmin, requireRole('super_admin', 'admin', 'operator'), assignTechnician);

module.exports = router;
