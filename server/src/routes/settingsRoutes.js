const express = require('express');
const { getSettings, updateSettings } = require('../controllers/settingsController');
const { protectAdmin, requireRole } = require('../middleware/auth');

const router = express.Router();

router.get('/', getSettings);
router.put('/', protectAdmin, requireRole('super_admin', 'admin'), updateSettings);

module.exports = router;
