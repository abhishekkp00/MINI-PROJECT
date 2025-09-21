/**
 * Chat Routes
 * Handles all chat/messaging API endpoints
 */

const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const { auth } = require('../middlewares/auth');
const { validateMessage } = require('../middlewares/validation');
const { checkChatPermission } = require('../middlewares/authorization');
const { chatUpload } = require('../middlewares/upload');

// @route   GET /api/chat/messages
// @desc    Get chat messages for project or team
// @access  Private
router.get('/messages', 
  auth, 
  checkChatPermission('view'), 
  chatController.getChatMessages
);

// @route   POST /api/chat/messages
// @desc    Send a new message
// @access  Private
router.post('/messages', 
  auth, 
  chatUpload.single('attachment'),
  validateMessage, 
  checkChatPermission('send'), 
  chatController.sendMessage
);

// @route   PUT /api/chat/messages/:messageId
// @desc    Update/edit a message
// @access  Private (Message owner)
router.put('/messages/:messageId', 
  auth, 
  validateMessage, 
  checkChatPermission('edit'), 
  chatController.updateMessage
);

// @route   DELETE /api/chat/messages/:messageId
// @desc    Delete a message
// @access  Private (Message owner/Admin)
router.delete('/messages/:messageId', 
  auth, 
  checkChatPermission('delete'), 
  chatController.deleteMessage
);

// @route   PUT /api/chat/messages/:messageId/read
// @desc    Mark message as read
// @access  Private
router.put('/messages/:messageId/read', 
  auth, 
  chatController.markMessageAsRead
);

// @route   GET /api/chat/unread-count
// @desc    Get unread message count for user
// @access  Private
router.get('/unread-count', auth, chatController.getUnreadCount);

// @route   POST /api/chat/messages/:messageId/react
// @desc    React to a message
// @access  Private
router.post('/messages/:messageId/react', 
  auth, 
  checkChatPermission('react'), 
  chatController.reactToMessage
);

// @route   DELETE /api/chat/messages/:messageId/react
// @desc    Remove reaction from message
// @access  Private
router.delete('/messages/:messageId/react', 
  auth, 
  checkChatPermission('react'), 
  chatController.removeReaction
);

// @route   GET /api/chat/search
// @desc    Search messages
// @access  Private
router.get('/search', 
  auth, 
  checkChatPermission('view'), 
  chatController.searchMessages
);

module.exports = router;