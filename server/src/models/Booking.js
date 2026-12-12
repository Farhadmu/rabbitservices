const mongoose = require('mongoose');

const statusHistorySchema = new mongoose.Schema(
  {
    status: {
      type: String,
      enum: [
        'Booking Received',
        'Technician Assigned',
        'Technician on the Way',
        'Service Completed',
        'Cancelled',
      ],
      required: true,
    },
    changedAt: {
      type: Date,
      default: Date.now,
    },
    note: {
      type: String,
      default: '',
    },
  },
  { _id: false }
);

const bookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      match: [/^01[3-9]\d{8}$/, 'সঠিক ১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর দিন (01XXXXXXXXX)'],
      index: true,
    },
    propertyType: {
      type: String,
      enum: ['Residential', 'Commercial', 'New Construction'],
      required: true,
      index: true,
    },
    serviceCategory: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ServiceCategory',
      required: true,
      index: true,
    },
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: true,
      index: true,
    },
    technician: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Technician',
      default: null,
      index: true,
    },
    area: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    fullAddress: {
      type: String,
      required: true,
      trim: true,
    },
    preferredTime: {
      type: String,
      enum: ['এখনই', 'আজ পরে', 'আগামীকাল'],
      required: true,
      default: 'এখনই',
    },
    problemDescription: {
      type: String,
      required: true,
      trim: true,
    },
    uploadedImages: {
      type: [String],
      default: [],
    },
    estimatedPrice: {
      type: Number,
      default: 0,
      min: 0,
    },
    finalPrice: {
      type: Number,
      default: null,
      min: 0,
    },
    status: {
      type: String,
      enum: [
        'Booking Received',
        'Technician Assigned',
        'Technician on the Way',
        'Service Completed',
        'Cancelled',
      ],
      default: 'Booking Received',
      index: true,
    },
    statusHistory: {
      type: [statusHistorySchema],
      default: [{ status: 'Booking Received', note: 'বুকিং গ্রহণ করা হয়েছে' }],
    },
    adminNotes: {
      type: String,
      default: '',
      trim: true,
    },
    completedAt: {
      type: Date,
      default: null,
    },
    warrantyStart: {
      type: Date,
      default: null,
    },
    warrantyEnd: {
      type: Date,
      default: null,
    },
    warrantyDays: {
      type: Number,
      default: 5,
    },
    idempotencyKey: {
      type: String,
      default: null,
      index: true,
    },
  },
  { timestamps: true }
);

bookingSchema.index({ createdAt: -1 });
bookingSchema.index({ bookingId: 1, phone: 1 });

module.exports = mongoose.model('Booking', bookingSchema);
