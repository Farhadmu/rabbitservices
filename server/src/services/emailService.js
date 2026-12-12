const nodemailer = require('nodemailer');
const env = require('../config/env');

let cachedTransporter = null;

function isSmtpConfigured() {
  return Boolean(env.smtpHost && env.smtpUser && env.smtpPass);
}

function getTransporter() {
  if (!isSmtpConfigured()) return null;
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: env.smtpHost,
      port: env.smtpPort,
      secure: env.smtpSecure,
      auth: {
        user: env.smtpUser,
        pass: env.smtpPass,
      },
    });
  }
  return cachedTransporter;
}

async function sendMailWithRetry({ to, subject, html, text }, retries = 2) {
  const transporter = getTransporter();
  if (!transporter) {
    console.info(`[Email skipped — SMTP not configured] Subject: ${subject} -> ${to}`);
    return { sent: false, reason: 'SMTP_NOT_CONFIGURED' };
  }

  let lastError = null;
  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const info = await transporter.sendMail({
        from: env.smtpFrom,
        to: to || env.notificationTo,
        subject,
        text,
        html,
      });
      return { sent: true, messageId: info.messageId };
    } catch (err) {
      lastError = err;
      console.error(`Email send attempt ${attempt + 1} failed:`, err.message);
      if (attempt < retries) {
        await new Promise((resolve) => setTimeout(resolve, 400 * (attempt + 1)));
      }
    }
  }
  return { sent: false, reason: lastError?.message || 'EMAIL_FAILED' };
}

async function notifyNewBooking(booking, serviceName, categoryName) {
  const to = env.notificationTo || 'info@rabbitservice.bd';
  const subject = `[Rabbit Service] নতুন বুকিং: ${booking.bookingId} (${serviceName})`;
  const html = `
    <div style="font-family: Arial, sans-serif; color: #15181E; max-width: 600px;">
      <h2 style="color: #FF5A1F;">নতুন সার্ভিস বুকিং পাওয়া গেছে</h2>
      <p><strong>বুকিং আইডি:</strong> ${booking.bookingId}</p>
      <p><strong>গ্রাহকের নাম:</strong> ${booking.customerName}</p>
      <p><strong>মোবাইল:</strong> ${booking.phone}</p>
      <p><strong>প্রপার্টি ধরন:</strong> ${booking.propertyType}</p>
      <p><strong>ক্যাটাগরি:</strong> ${categoryName}</p>
      <p><strong>সার্ভিস:</strong> ${serviceName}</p>
      <p><strong>এলাকা:</strong> ${booking.area}</p>
      <p><strong>পূর্ণ ঠিকানা:</strong> ${booking.fullAddress}</p>
      <p><strong>পছন্দের সময়:</strong> ${booking.preferredTime}</p>
      <p><strong>সমস্যার বিবরণ:</strong> ${booking.problemDescription}</p>
    </div>
  `;
  const text = `New Booking ${booking.bookingId} | ${booking.customerName} (${booking.phone}) | ${serviceName} | ${booking.area}`;
  return sendMailWithRetry({ to, subject, html, text });
}

async function notifyNewApplication(application) {
  const to = env.notificationTo || 'info@rabbitservice.bd';
  const subject = `[Rabbit Service] নতুন টেকনিশিয়ান আবেদন: ${application.name}`;
  const html = `
    <div style="font-family: Arial, sans-serif; color: #15181E;">
      <h2 style="color: #0F4C5C;">নতুন টেকনিশিয়ান আবেদন</h2>
      <p><strong>নাম:</strong> ${application.name}</p>
      <p><strong>মোবাইল:</strong> ${application.phone}</p>
      <p><strong>দক্ষতা:</strong> ${(application.skills || []).join(', ')}</p>
      <p><strong>অভিজ্ঞতা:</strong> ${application.experience}</p>
      <p><strong>পছন্দের এলাকা:</strong> ${application.preferredServiceArea}</p>
    </div>
  `;
  return sendMailWithRetry({
    to,
    subject,
    html,
    text: `Technician Application: ${application.name} (${application.phone})`,
  });
}

async function notifyNewReview(review) {
  const to = env.notificationTo || 'info@rabbitservice.bd';
  const subject = `[Rabbit Service] নতুন গ্রাহক মতামত (অনুমোদনের অপেক্ষায়): ${review.customerName}`;
  const html = `
    <div style="font-family: Arial, sans-serif; color: #15181E;">
      <h2 style="color: #FF5A1F;">নতুন গ্রাহক মতামত জমা হয়েছে</h2>
      <p><strong>গ্রাহক:</strong> ${review.customerName} (${review.area || 'ঢাকা'})</p>
      <p><strong>রেটিং:</strong> ${review.rating}/5</p>
      <p><strong>মন্তব্য:</strong> ${review.comment}</p>
      <p>অ্যাডমিন প্যানেল থেকে অনুমোদন করলে এটি পাবলিক ওয়েবসাইটে প্রদর্শিত হবে।</p>
    </div>
  `;
  return sendMailWithRetry({
    to,
    subject,
    html,
    text: `New Review from ${review.customerName}: ${review.rating}/5 - ${review.comment}`,
  });
}

module.exports = {
  sendMailWithRetry,
  notifyNewBooking,
  notifyNewApplication,
  notifyNewReview,
};
