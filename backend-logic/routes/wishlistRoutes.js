const express = require('express');
const router = express.Router();
const { 
  getWishlist, 
  addToWishlist, 
  removeFromWishlist 
} = require('../controllers/wishlistController');

// Backend Member A's auth middleware
const { protect } = require('../middleware/authMiddleware');

// A user must be logged in to have and manage a wishlist
router.use(protect);

// @route   GET /api/wishlist (Private - Get the current user's saved items)
router.get('/', getWishlist);

// @route   POST /api/wishlist/add (Private - Add an item to the wishlist)
router.post('/add', addToWishlist);

// @route   PUT /api/wishlist/remove (Private - Remove an item from the wishlist)
router.put('/remove', removeFromWishlist);

module.exports = router;