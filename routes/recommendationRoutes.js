/**
 * Recommendation Routes
 * Handles all recommendation-related API endpoints
 */

const express = require('express');
const router = express.Router();
const recommendationController = require('../controllers/recommendationController');
const { auth } = require('../middlewares/auth');
const { validateRecommendationPreferences } = require('../middlewares/validation');

// @route   GET /api/recommendations/teams/:projectId
// @desc    Get team member recommendations for a project
// @access  Private (Project owner/collaborators)
router.get('/teams/:projectId', 
  auth, 
  recommendationController.getTeamRecommendations
);

// @route   GET /api/recommendations/projects
// @desc    Get project recommendations for current user
// @access  Private
router.get('/projects', 
  auth, 
  recommendationController.getProjectRecommendations
);

// @route   GET /api/recommendations/skills
// @desc    Get skill-based recommendations
// @access  Private
router.get('/skills', 
  auth, 
  recommendationController.getSkillRecommendations
);

// @route   GET /api/recommendations/collaborations
// @desc    Get collaboration recommendations
// @access  Private
router.get('/collaborations', 
  auth, 
  recommendationController.getCollaborationRecommendations
);

// @route   PUT /api/recommendations/preferences
// @desc    Update recommendation preferences
// @access  Private
router.put('/preferences', 
  auth, 
  validateRecommendationPreferences, 
  recommendationController.updateRecommendationPreferences
);

// @route   GET /api/recommendations/trending
// @desc    Get trending projects and technologies
// @access  Private
router.get('/trending', 
  auth, 
  recommendationController.getTrendingRecommendations
);

// @route   POST /api/recommendations/feedback
// @desc    Provide feedback on recommendations
// @access  Private
router.post('/feedback', 
  auth, 
  recommendationController.submitRecommendationFeedback
);

module.exports = router;