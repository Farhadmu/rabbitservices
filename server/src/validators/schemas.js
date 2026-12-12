const { z } = require('zod');

const bdPhoneRegex = /^01[3-9]\d{8}$/;

const bdPhoneSchema = z
  .string({ required_error: 'মোবাইল নম্বর আবশ্যক।' })
  .trim()
  .regex(bdPhoneRegex, 'সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন (যেমন: 01712345678, যা 01 দিয়ে শুরু হবে)।');

const loginSchema = z.object({
  email: z.string({ required_error: 'ইমেইল আবশ্যক।' }).email('সঠিক ইমেইল দিন।').toLowerCase().trim(),
  password: z.string({ required_error: 'পাসওয়ার্ড আবশ্যক।' }).min(6, 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে।'),
});

const createBookingSchema = z.object({
  customerName: z.string({ required_error: 'আপনার নাম লিখুন।' }).trim().min(2, 'নাম কমপক্ষে ২ অক্ষরের হতে হবে।').max(120),
  phone: bdPhoneSchema,
  propertyType: z.enum(['Residential', 'Commercial', 'New Construction'], {
    errorMap: () => ({ message: 'প্রপার্টির ধরন নির্বাচন করুন।' }),
  }),
  serviceCategory: z.string({ required_error: 'সার্ভিস ক্যাটাগরি নির্বাচন করুন।' }).min(1),
  service: z.string({ required_error: 'নির্দিষ্ট সার্ভিস নির্বাচন করুন।' }).min(1),
  area: z.string({ required_error: 'সেবা এলাকা নির্বাচন করুন।' }).trim().min(2, 'সেবা এলাকা দিন।'),
  fullAddress: z.string({ required_error: 'পূর্ণ ঠিকানা লিখুন।' }).trim().min(5, 'পূর্ণ ঠিকানা কমপক্ষে ৫ অক্ষরের হতে হবে।').max(400),
  preferredTime: z.enum(['এখনই', 'আজ পরে', 'আগামীকাল'], {
    errorMap: () => ({ message: 'পছন্দের সময় নির্বাচন করুন।' }),
  }),
  problemDescription: z
    .string({ required_error: 'সমস্যার বিবরণ লিখুন।' })
    .trim()
    .min(5, 'সমস্যার বিবরণ কমপক্ষে ৫ অক্ষরের হতে হবে।')
    .max(2000),
  estimatedPrice: z.coerce.number().min(0).optional(),
  idempotencyKey: z.string().max(120).optional(),
});

const trackBookingSchema = z.object({
  bookingId: z
    .string({ required_error: 'বুকিং আইডি দিন।' })
    .trim()
    .toUpperCase()
    .min(4, 'সঠিক বুকিং আইডি দিন (যেমন: RS-B-1024)।'),
  phone: bdPhoneSchema,
});

const updateBookingStatusSchema = z.object({
  status: z.enum([
    'Booking Received',
    'Technician Assigned',
    'Technician on the Way',
    'Service Completed',
    'Cancelled',
  ]),
  adminNotes: z.string().max(1500).optional(),
  finalPrice: z.coerce.number().min(0).nullable().optional(),
  note: z.string().max(500).optional(),
});

const assignTechnicianSchema = z.object({
  technicianId: z.string({ required_error: 'টেকনিশিয়ান নির্বাচন করুন।' }).min(1),
  adminNotes: z.string().max(1500).optional(),
});

const createApplicationSchema = z.object({
  name: z.string({ required_error: 'নাম লিখুন।' }).trim().min(2, 'নাম কমপক্ষে ২ অক্ষরের হতে হবে।').max(120),
  phone: bdPhoneSchema,
  skills: z.union([
    z.array(z.string().trim().min(1)).min(1, 'কমপক্ষে একটি দক্ষতা উল্লেখ করুন।'),
    z.string().trim().min(2, 'দক্ষতা উল্লেখ করুন।'),
  ]),
  experience: z.string({ required_error: 'অভিজ্ঞতা লিখুন।' }).trim().min(1, 'অভিজ্ঞতা উল্লেখ করুন।').max(120),
  preferredServiceArea: z.string({ required_error: 'পছন্দের এলাকা লিখুন।' }).trim().min(2, 'পছন্দের এলাকা লিখুন।').max(200),
});

const updateApplicationSchema = z.object({
  status: z.enum(['Pending', 'Approved', 'Rejected']),
  adminNotes: z.string().max(1000).optional(),
});

const createReviewSchema = z.object({
  customerName: z.string({ required_error: 'আপনার নাম লিখুন।' }).trim().min(2, 'নাম কমপক্ষে ২ অক্ষরের হতে হবে।').max(120),
  area: z.string().trim().max(100).optional(),
  service: z.string().optional().nullable(),
  serviceName: z.string().trim().max(150).optional(),
  bookingId: z.string().trim().max(40).optional(),
  rating: z.coerce.number().int().min(1, 'রেটিং ১ থেকে ৫ এর মধ্যে হতে হবে।').max(5),
  comment: z.string({ required_error: 'আপনার মতামত লিখুন।' }).trim().min(6, 'মতামত কমপক্ষে ৬ অক্ষরের হতে হবে।').max(1000),
});

const reviewApprovalSchema = z.object({
  approvalStatus: z.enum(['Pending', 'Approved', 'Rejected']),
});

const categorySchema = z.object({
  name: z.string().trim().min(2),
  nameEn: z.string().trim().min(2),
  slug: z.string().trim().min(2).toLowerCase(),
  categoryNumber: z.string().trim().optional(),
  description: z.string().trim().min(2),
  descriptionBn: z.string().trim().optional(),
  icon: z.string().trim().optional(),
  displayOrder: z.coerce.number().int().min(0).optional(),
  propertyTypes: z.array(z.enum(['Residential', 'Commercial', 'New Construction'])).optional(),
  activeStatus: z.boolean().optional(),
});

const serviceSchema = z.object({
  category: z.string().min(1),
  name: z.string().trim().min(2),
  nameEn: z.string().trim().min(2),
  slug: z.string().trim().min(2).toLowerCase(),
  description: z.string().trim().min(5),
  descriptionBn: z.string().trim().optional(),
  tasks: z
    .array(
      z.object({
        title: z.string().trim().min(1),
        titleBn: z.string().trim().optional(),
        description: z.string().trim().optional(),
      })
    )
    .optional(),
  pricingItems: z
    .array(
      z.object({
        name: z.string().trim().min(1),
        nameBn: z.string().trim().optional(),
        priceAmount: z.coerce.number().min(0),
        priceLabel: z.string().trim().optional(),
        unit: z.string().trim().optional(),
        isDemoPrice: z.boolean().optional(),
      })
    )
    .optional(),
  startingPrice: z.coerce.number().min(0).optional(),
  isDemoPrice: z.boolean().optional(),
  estimatedDuration: z.string().trim().optional(),
  propertyTypes: z.array(z.enum(['Residential', 'Commercial', 'New Construction'])).optional(),
  benefits: z.array(z.string().trim()).optional(),
  faqs: z
    .array(
      z.object({
        question: z.string().trim().min(1),
        answer: z.string().trim().min(1),
      })
    )
    .optional(),
  relatedServices: z.array(z.string()).optional(),
  icon: z.string().trim().optional(),
  illustrationType: z.string().trim().optional(),
  skillTags: z.array(z.string().trim()).optional(),
  featured: z.boolean().optional(),
  isDraftContent: z.boolean().optional(),
  displayOrder: z.coerce.number().int().min(0).optional(),
  activeStatus: z.boolean().optional(),
});

const technicianSchema = z.object({
  name: z.string().trim().min(2),
  technicianId: z.string().trim().toUpperCase().min(3),
  phone: bdPhoneSchema,
  skills: z.array(z.string().trim().min(1)).min(1),
  serviceCategories: z.array(z.string()).optional(),
  experience: z.string().trim().min(1),
  experienceYears: z.coerce.number().min(0).optional(),
  serviceAreas: z.array(z.string().trim().min(1)).min(1),
  joiningDate: z.string().or(z.date()).optional(),
  availabilityStatus: z.enum(['Active', 'Busy', 'On Leave']).optional(),
  verificationStatus: z.enum(['Demo Profile', 'Pending Verification', 'Office Verified']).optional(),
  verificationNote: z.string().trim().optional(),
  isSampleProfile: z.boolean().optional(),
  profileImage: z.string().trim().optional(),
  completedJobs: z.coerce.number().int().min(0).optional(),
  bio: z.string().trim().optional(),
});

module.exports = {
  bdPhoneRegex,
  loginSchema,
  createBookingSchema,
  trackBookingSchema,
  updateBookingStatusSchema,
  assignTechnicianSchema,
  createApplicationSchema,
  updateApplicationSchema,
  createReviewSchema,
  reviewApprovalSchema,
  categorySchema,
  serviceSchema,
  technicianSchema,
};
