const Service = require('../models/Service');

// @desc    Create a new service listing (PG, Food, Laundry)
// @route   POST /api/services
// @access  Private (Requires Vendor login)
exports.createService = async (req, res) => {
  try {
    const { name, description, category, pricingDetails, location, availability, images } = req.body;

    // We assume Backend Member A's auth middleware attaches the user ID to req.user.id
    const service = new Service({
      name,
      description,
      category,
      vendor: req.user.id,
      pricingDetails,
      location,
      availability,
      images
    });

    const savedService = await service.save();
    res.status(201).json({ success: true, data: savedService });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Get all active services (with search, filter, and pagination)
// @route   GET /api/services
// @access  Public
exports.getServices = async (req, res) => {
  try {
    const { category, city, area, page = 1, limit = 10 } = req.query;
    
    // Only fetch services that an Admin has approved
    let query = { status: 'Active' };

    if (category) query.category = category;
    if (city) query['location.city'] = { $regex: city, $options: 'i' };
    if (area) query['location.area'] = { $regex: area, $options: 'i' };

    // Pagination logic
    const startIndex = (page - 1) * limit;
    const total = await Service.countDocuments(query);

    const services = await Service.find(query)
      .populate('vendor', 'name email phone') // Fetch vendor contact details
      .sort({ averageRating: -1, createdAt: -1 }) // Sort by best rated, then newest
      .skip(startIndex)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      count: services.length,
      total,
      currentPage: Number(page),
      totalPages: Math.ceil(total / limit),
      data: services
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Get a single service by ID
// @route   GET /api/services/:id
// @access  Public
exports.getServiceById = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id)
      .populate('vendor', 'name email phone');
    
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found' });
    }

    res.status(200).json({ success: true, data: service });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};
