const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    title: { 
      type: String, 
      required: [true, 'Product title is required'], 
      trim: true 
    },
    description: { 
      type: String, 
      required: [true, 'Product description is required'] 
    },
    category: {
      type: String,
      required: true,
      enum: ['Books', 'Lab Equipment', 'Electronics', 'Notes', 'Stationery', 'Academic Essentials']
    },
    transactionType: {
      type: String,
      required: true,
      enum: ['Sell', 'Rent'] 
    },
    price: { 
      type: Number, 
      required: true,
      min: [0, 'Price cannot be negative']
    },
    rentalDuration: { 
      type: String, 
      default: null 
      // e.g., 'per day', 'per week', 'per semester'. Null if selling.
    }, 
    condition: {
      type: String,
      enum: ['New', 'Like New', 'Good', 'Fair', 'Poor'],
      default: 'Good'
    },
    images: [
      { 
        type: String // Will store Cloudinary secure URLs
      }
    ], 
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // References the User model created by Member A
      required: true
    },
    status: {
      type: String,
      enum: ['Available', 'Sold', 'Rented', 'Hidden'],
      default: 'Available'
    }
  }, 
  { 
    timestamps: true 
  }
);

module.exports = mongoose.model('Product', productSchema);