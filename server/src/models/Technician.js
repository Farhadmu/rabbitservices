const mongoose = require('mongoose');

const technicianSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    technicianId: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      select: false,
    },
    skills: {
      type: [String],
      required: true,
      default: [],
      index: true,
    },
    serviceCategories: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'ServiceCategory',
      },
    ],
    experience: {
      type: String,
      required: true,
      trim: true,
    },
    experienceYears: {
      type: Number,
      default: 1,
      min: 0,
    },
    serviceAreas: {
      type: [String],
      required: true,
      default: [],
      index: true,
    },
    joiningDate: {
      type: Date,
      default: Date.now,
    },
    availabilityStatus: {
      type: String,
      enum: ['Active', 'Busy', 'On Leave'],
      default: 'Active',
      index: true,
    },
    verificationStatus: {
      type: String,
      enum: ['Demo Profile', 'Pending Verification', 'Office Verified'],
      default: 'Demo Profile',
    },
    verificationNote: {
      type: String,
      default: 'ডেমোনস্ট্রেশন নমুনা প্রোফাইল — বাস্তব যাচাইকরণ অফিসিয়াল রেকর্ডের মাধ্যমে সম্পন্ন হয়।',
      trim: true,
    },
    isSampleProfile: {
      type: Boolean,
      default: true,
    },
    profileImage: {
      type: String,
      default: '',
    },
    completedJobs: {
      type: Number,
      default: 0,
      min: 0,
    },
    bio: {
      type: String,
      default: '',
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Technician', technicianSchema);
