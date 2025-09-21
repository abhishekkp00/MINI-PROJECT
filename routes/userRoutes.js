/**
 * User Routes
 * Handles all user-related API endpoints
 */

const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { auth } = require('../middlewares/auth');
const { validateUserUpdate, validatePasswordChange } = require('../middlewares/validation');
const { profileUpload } = require('../middlewares/upload');

// @route   GET /api/users
// @desc    Get all users (with pagination and filtering)
// @access  Private
router.get('/', auth, userController.getAllUsers);

// @route   GET /api/users/profile
// @desc    Get current user profile
// @access  Private
router.get('/profile', auth, userController.getUserProfile);

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private
router.get('/:id', auth, userController.getUserById);

// @route   PUT /api/users/profile
// @desc    Update current user profile
// @access  Private
router.put('/profile', 
  auth, 
  profileUpload.single('profilePicture'),
  validateUserUpdate, 
  userController.updateUserProfile
);

// @route   PUT /api/users/change-password
// @desc    Change user password
// @access  Private
router.put('/change-password', 
  auth, 
  validatePasswordChange, 
  userController.changePassword
);

// @route   DELETE /api/users/:id
// @desc    Delete user account (admin only)
// @access  Private/Admin
router.delete('/:id', auth, userController.deleteUser);

module.exports = router;