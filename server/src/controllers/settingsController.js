const WebsiteSettings = require('../models/WebsiteSettings');
const { DEFAULT_SETTINGS } = require('../utils/seedData');
const { sendSuccess, asyncHandler } = require('../utils/apiResponse');
const { logAudit } = require('../utils/audit');

const getSettings = asyncHandler(async (_req, res) => {
  let settings = await WebsiteSettings.findOne({ singletonKey: 'main' }).lean();
  if (!settings) {
    settings = await WebsiteSettings.create(DEFAULT_SETTINGS);
  }

  return sendSuccess(res, {
    message: 'ওয়েবসাইট সেটিংস।',
    data: settings,
  });
});

const updateSettings = asyncHandler(async (req, res) => {
  const allowedFields = [
    'companyName',
    'taglineBn',
    'taglineEn',
    'announcementText',
    'logoUrl',
    'phone',
    'whatsapp',
    'email',
    'officeAddress',
    'socialLinks',
    'businessHours',
    'serviceAreas',
    'warrantySettings',
  ];

  const updatePayload = {};
  for (const field of allowedFields) {
    if (req.body[field] !== undefined) {
      updatePayload[field] = req.body[field];
    }
  }

  // Enforce minimum 5 days warranty if warrantySettings provided without durationDays
  if (updatePayload.warrantySettings && !updatePayload.warrantySettings.durationDays) {
    updatePayload.warrantySettings.durationDays = 5;
  }

  const settings = await WebsiteSettings.findOneAndUpdate(
    { singletonKey: 'main' },
    { $set: updatePayload },
    { new: true, upsert: true, runValidators: true }
  );

  await logAudit({
    req,
    action: 'UPDATE_WEBSITE_SETTINGS',
    targetCollection: 'WebsiteSettings',
    targetId: settings._id,
    details: Object.keys(updatePayload),
  });

  return sendSuccess(res, {
    message: 'ওয়েবসাইট সেটিংস সফলভাবে আপডেট হয়েছে।',
    data: settings,
  });
});

module.exports = { getSettings, updateSettings };
