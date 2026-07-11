const express = require('express');
const router = express.Router();
const { 
  addReview, 
  getReviews 
} = require('../controllers/reviewController');

// Backend Member A's auth middleware
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/reviews (Private - Student leaves a review)
router.post('/', protect, addReview);

// @route   GET /api/reviews/:targetId (Public - Anyone can view reviews for an item)
router.get('/:targetId', getReviews);

module.exports = router;