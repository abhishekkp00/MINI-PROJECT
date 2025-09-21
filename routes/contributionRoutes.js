/**
 * Contribution Routes
 * Handles all contribution tracking API endpoints
 */

const express = require('express');
const router = express.Router();
const contributionController = require('../controllers/contributionController');
const { auth } = require('../middlewares/auth');
const { validateContribution } = require('../middlewares/validation');
const { checkProjectPermission } = require('../middlewares/authorization');
const { documentUpload } = require('../middlewares/upload');

// @route   GET /api/contributions
// @desc    Get contributions (with filtering by user, project, type)
// @access  Private
router.get('/', auth, contributionController.getAllContributions);

// @route   GET /api/contributions/:id
// @desc    Get contribution by ID
// @access  Private
router.get('/:id', auth, contributionController.getContributionById);

// @route   POST /api/contributions
// @desc    Create new contribution
// @access  Private
router.post('/', 
  auth, 
  documentUpload.array('files', 10),
  validateContribution, 
  contributionController.createContribution
);

// @route   PUT /api/contributions/:id
// @desc    Update contribution
// @access  Private (Contribution owner)
router.put('/:id', 
  auth, 
  documentUpload.array('files', 10),
  validateContribution, 
  contributionController.updateContribution
);

// @route   DELETE /api/contributions/:id
// @desc    Delete contribution
// @access  Private (Contribution owner/Project admin)
router.delete('/:id', 
  auth, 
  contributionController.deleteContribution
);

// @route   GET /api/contributions/project/:projectId
// @desc    Get all contributions for a project
// @access  Private (Project members)
router.get('/project/:projectId', 
  auth, 
  checkProjectPermission('view'), 
  contributionController.getProjectContributions
);

// @route   GET /api/contributions/user/:userId
// @desc    Get all contributions by a user
// @access  Private
router.get('/user/:userId', 
  auth, 
  contributionController.getUserContributions
);

// @route   PUT /api/contributions/:id/status
// @desc    Update contribution status
// @access  Private (Project collaborators)
router.put('/:id/status', 
  auth, 
  contributionController.updateContributionStatus
);

// @route   POST /api/contributions/:id/review
// @desc    Submit review for contribution
// @access  Private (Project collaborators)
router.post('/:id/review', 
  auth, 
  contributionController.submitReview
);

// @route   GET /api/contributions/stats/user/:userId
// @desc    Get contribution statistics for user
// @access  Private
router.get('/stats/user/:userId', 
  auth, 
  contributionController.getUserContributionStats
);

// @route   GET /api/contributions/stats/project/:projectId
// @desc    Get contribution statistics for project
// @access  Private (Project members)
router.get('/stats/project/:projectId', 
  auth, 
  checkProjectPermission('view'), 
  contributionController.getProjectContributionStats
);

module.exports = router;