const mongoose = require('mongoose');

const wishlistSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // References the student who owns this wishlist
      required: true,
      unique: true // Ensures only one wishlist document exists per user
    },
    products: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product' // Array of saved marketplace items
      }
    ],
    services: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service' // Array of saved core services (PGs, Food, etc.)
      }
    ]
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Wishlist', wishlistSchema);