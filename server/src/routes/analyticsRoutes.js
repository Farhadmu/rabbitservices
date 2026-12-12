const express = require('express');
const { getAnalytics } = require('../controllers/analyticsController');
const { protectAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/analytics', protectAdmin, getAnalytics);

module.exports = router;
