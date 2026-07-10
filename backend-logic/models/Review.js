const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // References the student leaving the review
      required: true
    },
    targetId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      refPath: 'targetModel' // Dynamically references either Product or Service
    },
    targetModel: {
      type: String,
      required: true,
      enum: ['Product', 'Service']
    },
    rating: {
      type: Number,
      required: true,
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5']
    },
    comment: {
      type: String,
      trim: true,
      maxLength: [500, 'Review comment cannot exceed 500 characters']
    }
  },
  {
    timestamps: true
  }
);

// Compound index to prevent a user from leaving multiple reviews on the same item
reviewSchema.index({ user: 1, targetId: 1 }, { unique: true });

module.exports = mongoose.model('Review', reviewSchema);