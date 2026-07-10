const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema(
  {
    buyer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // References the student buying/renting
      required: true
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // References the student selling/renting out
      required: true
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    transactionType: {
      type: String,
      required: true,
      enum: ['Buy', 'Rent']
    },
    totalAmount: {
      type: Number,
      required: true,
      min: [0, 'Amount cannot be negative']
    },
    rentalStartDate: {
      type: Date,
      // Only required if the transaction is a rental
      required: function() { 
        return this.transactionType === 'Rent'; 
      }
    },
    rentalEndDate: {
      type: Date,
      required: function() { 
        return this.transactionType === 'Rent'; 
      }
    },
    status: {
      type: String,
      enum: ['Pending', 'Accepted', 'Completed', 'Cancelled'],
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

module.exports = mongoose.model('Order', orderSchema);