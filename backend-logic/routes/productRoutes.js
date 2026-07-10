const express = require('express');
const router = express.Router();
const { 
  createProduct, 
  getProducts, 
  getProductById 
} = require('../controllers/productController');

// Note: Backend Member A is responsible for building the actual authentication logic.
// We are importing their 'protect' middleware here to secure our business routes.
// (You may need to adjust this path later when merging with Member A's code).
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/products (Public - Anyone can view listings)
// @route   POST /api/products (Private - Must be logged in to create a listing)
router.route('/')
  .get(getProducts)
  .post(protect, createProduct);

// @route   GET /api/products/:id (Public - Anyone can view a specific item's details)
router.route('/:id')
  .get(getProductById);

module.exports = router;