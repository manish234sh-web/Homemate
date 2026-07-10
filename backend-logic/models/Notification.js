const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // The user receiving the alert
      required: true
    },
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // The user who triggered the alert (optional)
      default: null
    },
    type: {
      type: String,
      required: true,
      enum: ['Order', 'Booking', 'Message', 'System', 'Review']
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    message: {
      type: String,
      required: true
    },
    isRead: {
      type: Boolean,
      default: false
    },
    // ID linking to the specific order, booking, or message
    relatedId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null 
    }
  },
  {
    timestamps: true
  }
);

// Index to quickly fetch a user's unread notifications
notificationSchema.index({ recipient: 1, isRead: 1 });

module.exports = mongoose.model('Notification', notificationSchema);