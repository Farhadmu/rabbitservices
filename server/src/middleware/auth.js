const jwt = require('jsonwebtoken');
const env = require('../config/env');
const Admin = require('../models/Admin');
const { sendError } = require('../utils/apiResponse');

async function protectAdmin(req, res, next) {
  try {
    let token = null;
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.slice(7).trim();
    } else if (req.cookies && req.cookies.rabbit_admin_token) {
      token = req.cookies.rabbit_admin_token;
    }

    if (!token) {
      return sendError(res, { statusCode: 401, message: 'অননুমোদিত প্রবেশ। অনুগ্রহ করে অ্যাডমিন লগইন করুন।' });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, env.jwtSecret);
    } catch (_err) {
      return sendError(res, { statusCode: 401, message: 'সেশন মেয়াদোত্তীর্ণ বা অবৈধ টোকেন। আবার লগইন করুন।' });
    }

    const admin = await Admin.findById(decoded.id).select('-passwordHash');
    if (!admin || !admin.active) {
      return sendError(res, { statusCode: 401, message: 'অ্যাডমিন অ্যাকাউন্ট সক্রিয় নয় বা পাওয়া যায়নি।' });
    }

    req.admin = admin;
    return next();
  } catch (err) {
    return next(err);
  }
}

function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.admin || !allowedRoles.includes(req.admin.role)) {
      return sendError(res, {
        statusCode: 403,
        message: 'এই কাজটি করার জন্য আপনার পর্যাপ্ত অনুমতি (Role) নেই।',
      });
    }
    return next();
  };
}

module.exports = { protectAdmin, requireRole };
