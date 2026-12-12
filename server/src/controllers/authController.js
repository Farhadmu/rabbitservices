const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const env = require('../config/env');
const { loginSchema } = require('../validators/schemas');
const { sendSuccess, sendError, asyncHandler } = require('../utils/apiResponse');
const { logAudit } = require('../utils/audit');

function signAdminToken(admin) {
  return jwt.sign({ id: admin._id, role: admin.role }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });
}

const login = asyncHandler(async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, {
      statusCode: 400,
      message: parsed.error.issues[0]?.message || 'লগইন তথ্য সঠিক নয়।',
      errors: parsed.error.issues,
    });
  }

  const { email, password } = parsed.data;
  const admin = await Admin.findOne({ email }).select('+passwordHash');

  if (!admin || !admin.active) {
    return sendError(res, { statusCode: 401, message: 'ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।' });
  }

  const isMatch = await bcrypt.compare(password, admin.passwordHash);
  if (!isMatch) {
    return sendError(res, { statusCode: 401, message: 'ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।' });
  }

  admin.lastLoginAt = new Date();
  await admin.save();

  const token = signAdminToken(admin);

  res.cookie('rabbit_admin_token', token, {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  req.admin = admin;
  await logAudit({
    req,
    action: 'ADMIN_LOGIN',
    targetCollection: 'Admin',
    targetId: admin._id,
  });

  return sendSuccess(res, {
    message: 'সফলভাবে লগইন হয়েছে।',
    data: {
      token,
      admin: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        lastLoginAt: admin.lastLoginAt,
      },
    },
  });
});

const logout = asyncHandler(async (req, res) => {
  res.clearCookie('rabbit_admin_token', {
    httpOnly: true,
    secure: env.nodeEnv === 'production',
    sameSite: env.nodeEnv === 'production' ? 'none' : 'lax',
  });

  if (req.admin) {
    await logAudit({
      req,
      action: 'ADMIN_LOGOUT',
      targetCollection: 'Admin',
      targetId: req.admin._id,
    });
  }

  return sendSuccess(res, { message: 'সফলভাবে লগআউট হয়েছে।' });
});

const getMe = asyncHandler(async (req, res) => {
  return sendSuccess(res, {
    message: 'অ্যাডমিন প্রোফাইল পাওয়া গেছে।',
    data: { admin: req.admin },
  });
});

module.exports = { login, logout, getMe };
