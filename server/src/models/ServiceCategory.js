const mongoose = require('mongoose');

const serviceCategorySchema = new mongoose.Schema(
  {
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
    categoryNumber: {
      type: String,
      default: '01',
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
    icon: {
      type: String,
      default: 'wrench',
    },
    displayOrder: {
      type: Number,
      default: 1,
      index: true,
    },
    propertyTypes: {
      type: [String],
      enum: ['Residential', 'Commercial', 'New Construction'],
      default: ['Residential', 'Commercial', 'New Construction'],
    },
    activeStatus: {
      type: Boolean,
      default: true,
      index: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ServiceCategory', serviceCategorySchema);
