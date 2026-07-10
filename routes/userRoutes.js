const express = require('express');
const router = express.Router();

const {
  getUserProfile,
  updateUserProfile,
  changePassword,
  deactivateAccount,
} = require('../controllers/userController');

const { protect } = require('../middleware/authMiddleware');
const { changePasswordValidation } = require('../validators/authValidator');

// All routes below require login
router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);
router.put('/change-password', protect, changePasswordValidation, changePassword);
router.put('/deactivate', protect, deactivateAccount);

module.exports = router;