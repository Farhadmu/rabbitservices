const mongoose = require('mongoose');

const taskItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    titleBn: { type: String, default: '', trim: true },
    description: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const pricingItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    nameBn: { type: String, default: '', trim: true },
    priceAmount: { type: Number, required: true, min: 0 },
    priceLabel: { type: String, default: '', trim: true },
    unit: { type: String, default: 'প্রতি সার্ভিস', trim: true },
    isDemoPrice: { type: Boolean, default: true },
  },
  { _id: false }
);

const faqItemSchema = new mongoose.Schema(
  {
    question: { type: String, required: true, trim: true },
    answer: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const serviceSchema = new mongoose.Schema(
  {
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ServiceCategory',
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    nameEn: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    descriptionBn: {
      type: String,
      default: '',
      trim: true,
    },
    tasks: {
      type: [taskItemSchema],
      default: [],
    },
    pricingItems: {
      type: [pricingItemSchema],
      default: [],
    },
    startingPrice: {
      type: Number,
      default: 0,
      min: 0,
    },
    isDemoPrice: {
      type: Boolean,
      default: true,
    },
    estimatedDuration: {
      type: String,
      default: '১–৩ ঘণ্টা (কাজের ধরন অনুযায়ী)',
      trim: true,
    },
    propertyTypes: {
      type: [String],
      enum: ['Residential', 'Commercial', 'New Construction'],
      default: ['Residential', 'Commercial'],
      index: true,
    },
    benefits: {
      type: [String],
      default: [],
    },
    faqs: {
      type: [faqItemSchema],
      default: [],
    },
    relatedServices: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
      },
    ],
    icon: {
      type: String,
      default: 'wrench',
    },
    illustrationType: {
      type: String,
      default: 'general',
    },
    skillTags: {
      type: [String],
      default: [],
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    isDraftContent: {
      type: Boolean,
      default: true,
    },
    displayOrder: {
      type: Number,
      default: 1,
    },
    activeStatus: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  { timestamps: true }
);

serviceSchema.index({ name: 'text', nameEn: 'text', description: 'text', descriptionBn: 'text' });

module.exports = mongoose.model('Service', serviceSchema);
