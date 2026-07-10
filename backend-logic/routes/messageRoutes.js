const express = require('express');
const router = express.Router();
const { 
  sendMessage, 
  getConversation 
} = require('../controllers/messageController');

// Backend Member A's auth middleware
const { protect } = require('../middleware/authMiddleware');

// A user must be logged in to send or view messages
router.use(protect);

// @route   POST /api/messages (Private - Send a new message)
router.post('/', sendMessage);

// @route   GET /api/messages/:otherUserId (Private - Get chat history with a specific user)
router.get('/:otherUserId', getConversation);

module.exports = router;