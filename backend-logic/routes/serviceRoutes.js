const express = require('express');
const router = express.Router();
const { 
  createService, 
  getServices, 
  getServiceById 
} = require('../controllers/serviceController');

// Backend Member A's auth middlewares
const { protect, authorize } = require('../middleware/authMiddleware');

// @route   GET /api/services (Public - Students searching for PGs/Food)
// @route   POST /api/services (Private - Only Vendors can create a service)
router.route('/')
  .get(getServices)
  .post(protect, authorize('Vendor', 'Admin'), createService);

// @route   GET /api/services/:id (Public - View specific service details)
router.route('/:id')
  .get(getServiceById);

module.exports = router;