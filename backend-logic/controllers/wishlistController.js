const Wishlist = require('../models/Wishlist');

// @desc    Get the current user's wishlist
// @route   GET /api/wishlist
// @access  Private (Requires login)
exports.getWishlist = async (req, res) => {
  try {
    const userId = req.user.id;

    // Fetch wishlist and populate the details of the saved products and services
    let wishlist = await Wishlist.findOne({ user: userId })
      .populate('products', 'title price images category transactionType')
      .populate('services', 'name category location averageRating images pricingDetails');

    // If the user has never interacted with the wishlist, return an empty structure
    if (!wishlist) {
      wishlist = { user: userId, products: [], services: [] };
    }

    res.status(200).json({ success: true, data: wishlist });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Add an item to the wishlist
// @route   POST /api/wishlist/add
// @access  Private
exports.addToWishlist = async (req, res) => {
  try {
    const { itemId, itemType } = req.body; // itemType must be 'Product' or 'Service'
    const userId = req.user.id;
    
    let updateQuery = {};
    if (itemType === 'Product') {
      updateQuery = { $addToSet: { products: itemId } };
    } else if (itemType === 'Service') {
      updateQuery = { $addToSet: { services: itemId } };
    } else {
      return res.status(400).json({ success: false, message: 'Invalid item type. Must be Product or Service.' });
    }

    // Find the user's wishlist and update it. If it doesn't exist, create it.
    const wishlist = await Wishlist.findOneAndUpdate(
      { user: userId },
      updateQuery,
      { new: true, upsert: true }
    );

    res.status(200).json({ success: true, data: wishlist });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Remove an item from the wishlist
// @route   PUT /api/wishlist/remove
// @access  Private
exports.removeFromWishlist = async (req, res) => {
  try {
    const { itemId, itemType } = req.body;
    const userId = req.user.id;
    
    let updateQuery = {};
    if (itemType === 'Product') {
      updateQuery = { $pull: { products: itemId } };
    } else if (itemType === 'Service') {
      updateQuery = { $pull: { services: itemId } };
    } else {
      return res.status(400).json({ success: false, message: 'Invalid item type. Must be Product or Service.' });
    }

    const wishlist = await Wishlist.findOneAndUpdate(
      { user: userId },
      updateQuery,
      { new: true }
    );

    if (!wishlist) {
       return res.status(404).json({ success: false, message: 'Wishlist not found' });
    }

    res.status(200).json({ success: true, data: wishlist });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};