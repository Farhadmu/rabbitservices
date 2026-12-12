const express = require('express');
const {
  createApplication,
  getApplications,
  updateApplication,
} = require('../controllers/applicationController');
const { protectAdmin, requireRole } = require('../middleware/auth');

const router = express.Router();

router.post('/', createApplication);
router.get('/', protectAdmin, getApplications);
router.patch('/:id', protectAdmin, requireRole('super_admin', 'admin'), updateApplication);

module.exports = router;
