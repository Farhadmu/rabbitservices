const AuditLog = require('../models/AuditLog');

async function logAudit({ req, action, targetCollection, targetId = '', details = {} }) {
  try {
    await AuditLog.create({
      adminId: req.admin?._id || null,
      adminEmail: req.admin?.email || '',
      action,
      targetCollection,
      targetId: String(targetId || ''),
      details,
      ipAddress: req.ip || req.headers['x-forwarded-for'] || '',
    });
  } catch (err) {
    console.error('Audit log error:', err.message);
  }
}

module.exports = { logAudit };
