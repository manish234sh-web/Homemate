const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    student: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // References the student booking the service
      required: true
    },
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service', // References the specific Service (Food, Laundry, PG)
      required: true
    },
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // References the vendor providing the service
      required: true
    },
    bookingType: {
      type: String,
      required: true,
      enum: ['Food', 'Laundry', 'PG']
    },
    startDate: {
      type: Date,
      required: true
    },
    endDate: {
      type: Date,
      // For subscriptions like a 1-month PG lease or 15-day tiffin service. 
      // Can be null for a one-off laundry pickup.
      default: null
    },
    totalAmount: {
      type: Number,
      required: true,
      min: [0, 'Amount cannot be negative']
    },
    specialInstructions: {
      type: String,
      trim: true
      // e.g., "Less spicy please" or "Do not bleach shirts"
    },
    status: {
      type: String,
      enum: ['Pending', 'Confirmed', 'Active', 'Completed', 'Cancelled'],
      default: 'Pending'
    },
    paymentStatus: {
      type: String,
      enum: ['Pending', 'Paid', 'Failed', 'Refunded'],
      default: 'Pending'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Booking', bookingSchema);