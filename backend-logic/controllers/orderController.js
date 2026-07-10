const Order = require('../models/Order');
const Product = require('../models/Product');

// @desc    Create a new order (Buy or Rent)
// @route   POST /api/orders
// @access  Private (Requires login)
exports.createOrder = async (req, res) => {
  try {
    const { productId, transactionType, rentalStartDate, rentalEndDate } = req.body;
    const buyerId = req.user.id;

    // 1. Check if the product exists and is available
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    if (product.status !== 'Available') {
      return res.status(400).json({ success: false, message: 'Product is no longer available' });
    }

    // 2. Prevent the seller from buying their own product
    if (product.seller.toString() === buyerId) {
      return res.status(400).json({ success: false, message: 'You cannot buy your own product' });
    }

    // 3. Create the order
    const order = new Order({
      buyer: buyerId,
      seller: product.seller,
      product: productId,
      transactionType,
      totalAmount: product.price,
      rentalStartDate: transactionType === 'Rent' ? rentalStartDate : null,
      rentalEndDate: transactionType === 'Rent' ? rentalEndDate : null
    });

    const savedOrder = await order.save();

    // 4. Update the product status so no one else can buy/rent it simultaneously
    product.status = transactionType === 'Rent' ? 'Rented' : 'Sold';
    await product.save();

    res.status(201).json({ success: true, data: savedOrder });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Get all orders for a user (either as buyer or seller)
// @route   GET /api/orders
// @access  Private
exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    // Find orders where the user is either the buyer OR the seller
    const orders = await Order.find({
      $or: [{ buyer: userId }, { seller: userId }]
    })
      .populate('product', 'title images price')
      .populate('buyer', 'name email')
      .populate('seller', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: orders.length,
      data: orders
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Update order status (e.g., Pending -> Accepted -> Completed)
// @route   PUT /api/orders/:id/status
// @access  Private (Only seller or admin)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const orderId = req.params.id;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }

    // Ensure only the seller of the product can update the order status
    if (order.seller.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Not authorized to update this order' });
    }

    order.status = status;
    const updatedOrder = await order.save();

    // If order is cancelled, make the product available again
    if (status === 'Cancelled') {
      await Product.findByIdAndUpdate(order.product, { status: 'Available' });
    }

    res.status(200).json({ success: true, data: updatedOrder });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};