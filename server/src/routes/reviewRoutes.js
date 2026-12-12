const express = require('express');
const {
  createReview,
  getApprovedReviews,
  getAllReviews,
  updateReviewApproval,
} = require('../controllers/reviewController');
const { protectAdmin, requireRole } = require('../middleware/auth');

const router = express.Router();

router.post('/', createReview);
router.get('/approved', getApprovedReviews);
router.get('/', protectAdmin, getAllReviews);
router.patch('/:id/approval', protectAdmin, requireRole('super_admin', 'admin'), updateReviewApproval);

module.exports = router;
