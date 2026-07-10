const Booking = require('../models/Booking');
const Service = require('../models/Service');

// @desc    Create a new service booking (PG, Food, Laundry)
// @route   POST /api/bookings
// @access  Private (Requires login)
exports.createBooking = async (req, res) => {
  try {
    const { serviceId, startDate, endDate, totalAmount, specialInstructions } = req.body;
    const studentId = req.user.id;

    // 1. Verify the service exists and is active
    const service = await Service.findById(serviceId);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }
    if (service.status !== 'Active') {
      return res.status(400).json({ success: false, message: 'This service is currently unavailable for booking' });
    }

    // 2. Prevent vendor from booking their own service
    if (service.vendor.toString() === studentId) {
      return res.status(400).json({ success: false, message: 'You cannot book your own service' });
    }

    // 3. Create the booking
    const booking = new Booking({
      student: studentId,
      service: serviceId,
      vendor: service.vendor,
      bookingType: service.category,
      startDate,
      endDate,
      totalAmount,
      specialInstructions
    });

    const savedBooking = await booking.save();
    res.status(201).json({ success: true, data: savedBooking });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Get all bookings for a user (as a student OR as a vendor)
// @route   GET /api/bookings
// @access  Private
exports.getUserBookings = async (req, res) => {
  try {
    const userId = req.user.id;

    // Fetch bookings where the user is either the student who booked OR the vendor providing the service
    const bookings = await Booking.find({
      $or: [{ student: userId }, { vendor: userId }]
    })
      .populate('service', 'name category images location')
      .populate('student', 'name email phone')
      .populate('vendor', 'name email phone')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Update booking status (e.g., Pending -> Confirmed -> Active)
// @route   PUT /api/bookings/:id/status
// @access  Private (Only Vendor)
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const bookingId = req.params.id;

    const booking = await Booking.findById(bookingId);
    if (!booking) {
      return res.status(404).json({ success: false, message: 'Booking not found' });
    }

    // Ensure only the vendor providing the service can update the status
    if (booking.vendor.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this booking' });
    }

    booking.status = status;
    const updatedBooking = await booking.save();

    res.status(200).json({ success: true, data: updatedBooking });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};