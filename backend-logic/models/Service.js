const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Service name is required'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Service description is required']
    },
    category: {
      type: String,
      required: true,
      enum: ['Food', 'Laundry', 'PG']
    },
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // References the vendor User account
      required: true
    },
    pricingDetails: {
      type: String, 
      required: true
      // e.g., "Starting at ₹50/meal" or "₹5000/month"
    },
    location: {
      address: { type: String, required: true },
      area: { type: String, required: true },
      city: { type: String, required: true, default: 'Kanpur' },
      pincode: { type: String }
    },
    availability: {
      days: [{ type: String }], // e.g., ['Monday', 'Tuesday', 'Wednesday']
      hours: { type: String }   // e.g., "09:00 AM - 09:00 PM"
    },
    images: [
      {
        type: String // Cloudinary secure URLs
      }
    ],
    averageRating: {
      type: Number,
      default: 0,
      min: [0, 'Rating must be at least 0'],
      max: [5, 'Rating cannot exceed 5']
    },
    totalReviews: {
      type: Number,
      default: 0
    },
    status: {
      type: String,
      enum: ['Active', 'Inactive', 'Pending Approval'],
      default: 'Pending Approval'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Service', serviceSchema);