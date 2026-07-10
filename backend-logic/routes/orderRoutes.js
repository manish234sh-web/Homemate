const express = require('express');
const router = express.Router();
const { 
  createOrder, 
  getUserOrders, 
  updateOrderStatus 
} = require('../controllers/orderController');

// Backend Member A's auth middleware
const { protect } = require('../middleware/authMiddleware');

// All order routes require the user to be logged in
router.use(protect); 

// @route   GET /api/orders (Private - Get user's buy/sell history)
// @route   POST /api/orders (Private - Create a new buy/rent transaction)
router.route('/')
  .get(getUserOrders)
  .post(createOrder);

// @route   PUT /api/orders/:id/status (Private - Seller updates order status)
router.route('/:id/status')
  .put(updateOrderStatus);

module.exports = router;