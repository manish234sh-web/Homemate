const express = require('express');
const router = express.Router();
const { 
  getNotifications, 
  markAsRead, 
  markAllAsRead 
} = require('../controllers/notificationController');

// Backend Member A's auth middleware
const { protect } = require('../middleware/authMiddleware');

// A user must be logged in to view or manage their notifications
router.use(protect);

// @route   GET /api/notifications (Private - Get latest notifications for the user)
router.get('/', getNotifications);

// @route   PUT /api/notifications/read-all (Private - Mark all as read)
// Note: This must be placed ABOVE the /:id route so Express doesn't treat 'read-all' as an ID
router.put('/read-all', markAllAsRead);

// @route   PUT /api/notifications/:id/read (Private - Mark a single notification as read)
router.put('/:id/read', markAsRead);

module.exports = router;