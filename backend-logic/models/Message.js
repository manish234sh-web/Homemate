const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // The user sending the message
      required: true
    },
    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // The user receiving the message
      required: true
    },
    content: {
      type: String,
      required: [true, 'Message content cannot be empty'],
      trim: true
    },
    isRead: {
      type: Boolean,
      default: false
    },
    // Optional: Attach a message to a specific product or service for context
    relatedItem: {
      itemType: {
        type: String,
        enum: ['Product', 'Service', 'None'],
        default: 'None'
      },
      itemId: {
        type: mongoose.Schema.Types.ObjectId,
        refPath: 'relatedItem.itemType',
        default: null
      }
    }
  },
  {
    timestamps: true
  }
);

// Indexing for faster retrieval of conversation histories
messageSchema.index({ sender: 1, receiver: 1 });

module.exports = mongoose.model('Message', messageSchema);