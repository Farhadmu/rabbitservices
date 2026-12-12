const mongoose = require('mongoose');

const serviceAreaSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, trim: true },
    coords: {
      x: { type: Number, default: 50 },
      y: { type: Number, default: 50 },
    },
    active: { type: Boolean, default: true },
  },
  { _id: false }
);

const websiteSettingsSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'main',
      unique: true,
    },
    companyName: {
      type: String,
      default: 'Rabbit Service',
      trim: true,
    },
    taglineBn: {
      type: String,
      default: 'আপনার প্রয়োজনে, আমরা হাজির',
      trim: true,
    },
    taglineEn: {
      type: String,
      default: 'Complete Home & Property Solutions',
      trim: true,
    },
    announcementText: {
      type: String,
      default: 'Rabbit Service — মেরামত • রক্ষণাবেক্ষণ • নির্মাণ কারিগরি সেবা | ৫ দিনের ফ্রি সার্ভিস গ্যারান্টি',
      trim: true,
    },
    logoUrl: {
      type: String,
      default: '',
      trim: true,
    },
    phone: {
      type: String,
      default: '01712-345678 (Demo)',
      trim: true,
    },
    whatsapp: {
      type: String,
      default: '8801712345678',
      trim: true,
    },
    email: {
      type: String,
      default: 'info@rabbitservice.bd',
      trim: true,
    },
    officeAddress: {
      type: String,
      default: 'রামপুরা, ঢাকা–১২১৯ (ডেমো অফিস ঠিকানা)',
      trim: true,
    },
    socialLinks: {
      facebook: { type: String, default: 'https://facebook.com/rabbitservice.bd' },
      instagram: { type: String, default: 'https://instagram.com/rabbitservice.bd' },
    },
    businessHours: {
      type: String,
      default: 'প্রতিদিন সকাল ৮টা – রাত ১০টা',
      trim: true,
    },
    serviceAreas: {
      type: [serviceAreaSchema],
      default: [],
    },
    warrantySettings: {
      durationDays: { type: Number, default: 5, min: 1 },
      title: { type: String, default: '5-Day Free Service Guarantee' },
      titleBn: { type: String, default: '৫ দিনের ফ্রি সার্ভিস গ্যারান্টি' },
      summary: {
        type: String,
        default:
          'কাজ শেষ হওয়ার ৫ দিনের মধ্যে একই সমস্যার পুনরাবৃত্তি হলে Rabbit Service শর্ত সাপেক্ষে কোনো লেবার চার্জ ছাড়াই ফলো-আপ সার্ভিস দেবে।',
      },
      terms: {
        type: [String],
        default: [
          'এই গ্যারান্টি শুধুমাত্র টেকনিশিয়ানের লেবার চার্জের ক্ষেত্রে প্রযোজ্য।',
          'প্রয়োজনীয় যন্ত্রাংশ বা উপকরণের খরচ আলাদাভাবে প্রযোজ্য হবে।',
          'টেকনিশিয়ানের যাতায়াত (ট্রান্সপোর্টেশন) খরচ গ্রাহকের বহন করতে হবে।',
          'শুধুমাত্র মূল সার্ভিসে রিপোর্ট করা একই সমস্যার পুনরাবৃত্তির ক্ষেত্রেই গ্যারান্টি প্রযোজ্য।',
          'দুর্ঘটনা, অপব্যবহার বা বাহ্যিক কোনো ক্ষতির কারণে সৃষ্ট সমস্যা এই গ্যারান্টির আওতাভুক্ত নয়।',
        ],
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('WebsiteSettings', websiteSettingsSchema);
