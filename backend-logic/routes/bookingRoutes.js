const express = require('express');
const router = express.Router();
const { 
  createBooking, 
  getUserBookings, 
  updateBookingStatus 
} = require('../controllers/bookingController');

// Backend Member A's auth middleware
const { protect } = require('../middleware/authMiddleware');

// All booking routes require the user to be securely logged in
router.use(protect); 

// @route   GET /api/bookings (Private - Get active/past bookings for student or vendor)
// @route   POST /api/bookings (Private - Create a new service reservation)
router.route('/')
  .get(getUserBookings)
  .post(createBooking);

// @route   PUT /api/bookings/:id/status (Private - Vendor updates booking status)
router.route('/:id/status')
  .put(updateBookingStatus);

module.exports = router;