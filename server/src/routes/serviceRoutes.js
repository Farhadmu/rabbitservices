const express = require('express');
const {
  getServices,
  getServiceBySlug,
  createService,
  updateService,
  deleteService,
} = require('../controllers/serviceController');
const { protectAdmin, requireRole } = require('../middleware/auth');

const router = express.Router();

router.get('/', getServices);
router.get('/:slug', getServiceBySlug);
router.post('/', protectAdmin, requireRole('super_admin', 'admin'), createService);
router.put('/:id', protectAdmin, requireRole('super_admin', 'admin'), updateService);
router.delete('/:id', protectAdmin, requireRole('super_admin', 'admin'), deleteService);

module.exports = router;
