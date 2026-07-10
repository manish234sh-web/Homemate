const Message = require('../models/Message');

// @desc    Send a new message
// @route   POST /api/messages
// @access  Private (Requires login)
exports.sendMessage = async (req, res) => {
  try {
    const { receiverId, content, relatedItem } = req.body;
    const senderId = req.user.id; // From Backend Member A's auth middleware

    const message = new Message({
      sender: senderId,
      receiver: receiverId,
      content,
      // relatedItem is optional. If passed, it links the chat to a specific Product or Service
      relatedItem: relatedItem || undefined 
    });

    const savedMessage = await message.save();
    
    // Note: Emitting this message via Socket.io for real-time delivery 
    // will be handled in a separate socket service file later.
    
    res.status(201).json({ success: true, data: savedMessage });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};

// @desc    Get conversation history between current user and another specific user
// @route   GET /api/messages/:otherUserId
// @access  Private
exports.getConversation = async (req, res) => {
  try {
    const userId = req.user.id;
    const { otherUserId } = req.params;

    // Fetch all messages where these two users are the sender and receiver
    const messages = await Message.find({
      $or: [
        { sender: userId, receiver: otherUserId },
        { sender: otherUserId, receiver: userId }
      ]
    }).sort({ createdAt: 1 }); // Sort by oldest first (standard chat UI flow)

    // Automatically mark incoming unread messages as read since the user just opened the chat
    await Message.updateMany(
      { sender: otherUserId, receiver: userId, isRead: false },
      { $set: { isRead: true } }
    );

    res.status(200).json({
      success: true,
      count: messages.length,
      data: messages
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server Error', error: error.message });
  }
};