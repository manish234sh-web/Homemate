const Review = require('../models/Review');
const Service = require('../models/Service');
const Product = require('../models/Product');

// @desc    Add a review for a Product or Service
// @route   POST /api/reviews
// @access  Private (Requires login)
exports.addReview = async (req, res) => {
  try {
    const { targetId, targetModel, rating, comment } = req.body;
    const userId = req.user.id;

    // 1. Verify the target item actually exists
    let target;
    if (targetModel === 'Service') {
      target = await Service.findById(targetId);
    } else if (targetModel === 'Product') {
      target = await Product.findById(targetId);
    } else {
      return res.status(400).json({ success: false, message: 'Invalid target model' });
    }

    if (!target) {
      return res.status(404).json({ success: false, message: `${targetModel} not found` });
    }

    // 2. Create the review
    const review = new Review({
      user: userId,
      targetId,
      targetModel,
      rating,
      comment
    });

    await review.save();

    // 3. If it is a Service, automatically recalculate the average rating
    if (targetModel === 'Service') {
      const allReviews = await Review.find({ targetId });
      const totalRatingScore = allReviews.reduce((acc, item) => item.rating + acc, 0);
      
      target.averageRating = totalRatingScore / allReviews.length;
      target.totalReviews = allReviews.length;
      await target.save();
    }

    res.status(201).json({ success: true, data: review });
  } catch (error) {
    // Handle the unique compound index error if they try to review twice simultaneously
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this item' });
    }
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Get all reviews for a specific Product or Service
// @route   GET /api/reviews/:targetId
// @access  Public
exports.getReviews = async (req, res) => {
  try {
    const { targetId } = req.params;

    const reviews = await Review.find({ targetId })
      .populate('user', 'name') // Pulls the student's name from Member A's User model
      .sort({ createdAt: -1 }); // Show newest reviews first

    res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};