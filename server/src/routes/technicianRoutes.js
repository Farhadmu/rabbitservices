const express = require('express');
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const Admin = require('../models/Admin');
const {
  getTechnicians,
  getTechnicianById,
  createTechnician,
  updateTechnician,
  deleteTechnician,
} = require('../controllers/technicianController');
const { protectAdmin, requireRole } = require('../middleware/auth');

const router = express.Router();

async function optionalAdmin(req, _res, next) {
  try {
    let token = null;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.slice(7).trim();
    } else if (req.cookies && req.cookies.rabbit_admin_token) {
      token = req.cookies.rabbit_admin_token;
    }
    if (token) {
      const decoded = jwt.verify(token, env.jwtSecret);
      const admin = await Admin.findById(decoded.id).select('-passwordHash');
      if (admin && admin.active) req.admin = admin;
    }
  } catch (_err) {
    // Ignore invalid optional token on public read routes
  }
  next();
}

router.get('/', optionalAdmin, getTechnicians);
router.get('/:id', optionalAdmin, getTechnicianById);
router.post('/', protectAdmin, requireRole('super_admin', 'admin'), createTechnician);
router.put('/:id', protectAdmin, requireRole('super_admin', 'admin'), updateTechnician);
router.delete('/:id', protectAdmin, requireRole('super_admin', 'admin'), deleteTechnician);

module.exports = router;
