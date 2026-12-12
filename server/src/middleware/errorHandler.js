const env = require('../config/env');
const { sendError } = require('../utils/apiResponse');

function notFoundHandler(req, res) {
  return sendError(res, {
    statusCode: 404,
    message: `রুট পাওয়া যায়নি: ${req.originalUrl}`,
  });
}

function errorHandler(err, _req, res, _next) {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'সার্ভারে একটি অভ্যন্তরীণ ত্রুটি ঘটেছে।';

  if (err.code === 'LIMIT_FILE_SIZE') {
    statusCode = 400;
    message = 'প্রতিটি ছবির আকার সর্বোচ্চ ৩ মেগাবাইটের মধ্যে হতে হবে।';
  } else if (err.code === 'LIMIT_FILE_COUNT') {
    statusCode = 400;
    message = 'সর্বোচ্চ ৪টি ছবি আপলোড করা যাবে।';
  } else if (err.name === 'ValidationError') {
    statusCode = 400;
    const firstMsg = Object.values(err.errors || {})[0]?.message;
    message = firstMsg || 'ইনপুট ডেটা সঠিক নয়।';
  } else if (err.code === 11000) {
    statusCode = 409;
    message = 'এই তথ্যটি ইতিমধ্যে ডাটাবেসে বিদ্যমান রয়েছে।';
  } else if (err.name === 'CastError') {
    statusCode = 400;
    message = 'অবৈধ আইডি ফরম্যাট।';
  }

  if (statusCode === 500 && env.nodeEnv === 'production') {
    message = 'সার্ভারে সাময়িক সমস্যা হয়েছে। অনুগ্রহ করে পরে আবার চেষ্টা করুন।';
  }

  if (env.nodeEnv !== 'test') {
    console.error('[API Error]', err);
  }

  return sendError(res, { statusCode, message });
}

module.exports = { notFoundHandler, errorHandler };
