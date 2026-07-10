const Product = require('../models/Product');

// @desc    Create a new product listing (Sell or Rent)
// @route   POST /api/products
// @access  Private (Requires login)
exports.createProduct = async (req, res) => {
  try {
    // req.user.id will be provided by Backend Member A's auth middleware
    const { title, description, category, transactionType, price, rentalDuration, condition, images } = req.body;

    const product = new Product({
      title,
      description,
      category,
      transactionType,
      price,
      rentalDuration: transactionType === 'Rent' ? rentalDuration : null,
      condition,
      images,
      seller: req.user.id 
    });

    const savedProduct = await product.save();
    res.status(201).json({ success: true, data: savedProduct });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Get all products (with search, filter, and pagination)
// @route   GET /api/products
// @access  Public
exports.getProducts = async (req, res) => {
  try {
    const { keyword, category, transactionType, minPrice, maxPrice, page = 1, limit = 10 } = req.query;
    
    // Build query object
    let query = { status: 'Available' };

    if (keyword) {
      query.title = { $regex: keyword, $options: 'i' }; // Case-insensitive search
    }
    if (category) query.category = category;
    if (transactionType) query.transactionType = transactionType;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Pagination logic
    const startIndex = (page - 1) * limit;
    const total = await Product.countDocuments(query);

    const products = await Product.find(query)
      .populate('seller', 'name email') // Gets the seller's basic info
      .sort({ createdAt: -1 }) // Newest first
      .skip(startIndex)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      count: products.length,
      total,
      currentPage: Number(page),
      totalPages: Math.ceil(total / limit),
      data: products
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Get a single product by ID
// @route   GET /api/products/:id
// @access  Public
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('seller', 'name email phone');
    
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};