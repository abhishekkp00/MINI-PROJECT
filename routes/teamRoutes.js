/**
 * Team Routes
 * Handles all team-related API endpoints
 */

const express = require('express');
const router = express.Router();
const teamController = require('../controllers/teamController');
const { auth } = require('../middlewares/auth');
const { validateTeam, validateTeamUpdate } = require('../middlewares/validation');
const { checkTeamPermission } = require('../middlewares/authorization');
const { imageUpload } = require('../middlewares/upload');

// @route   GET /api/teams
// @desc    Get all teams (with filtering and pagination)
// @access  Private
router.get('/', auth, teamController.getAllTeams);

// @route   GET /api/teams/:id
// @desc    Get team by ID
// @access  Private
router.get('/:id', 
  auth, 
  checkTeamPermission('view'), 
  teamController.getTeamById
);

// @route   POST /api/teams
// @desc    Create new team
// @access  Private
router.post('/', 
  auth, 
  imageUpload.single('teamImage'),
  validateTeam, 
  teamController.createTeam
);

// @route   PUT /api/teams/:id
// @desc    Update team
// @access  Private (Team Lead/Admin)
router.put('/:id', 
  auth, 
  checkTeamPermission('edit'),
  imageUpload.single('teamImage'),
  validateTeamUpdate, 
  teamController.updateTeam
);

// @route   DELETE /api/teams/:id
// @desc    Delete team
// @access  Private (Team Lead/Admin)
router.delete('/:id', 
  auth, 
  checkTeamPermission('delete'), 
  teamController.deleteTeam
);

// @route   POST /api/teams/:teamId/members/:userId
// @desc    Add member to team
// @access  Private (Team Lead/Admin)
router.post('/:teamId/members/:userId', 
  auth, 
  checkTeamPermission('manage'), 
  teamController.addTeamMember
);

// @route   DELETE /api/teams/:teamId/members/:userId
// @desc    Remove member from team
// @access  Private (Team Lead/Admin)
router.delete('/:teamId/members/:userId', 
  auth, 
  checkTeamPermission('manage'), 
  teamController.removeTeamMember
);

// @route   PUT /api/teams/:teamId/members/:userId
// @desc    Update member role in team
// @access  Private (Team Lead/Admin)
router.put('/:teamId/members/:userId', 
  auth, 
  checkTeamPermission('manage'), 
  teamController.updateMemberRole
);

// @route   GET /api/teams/:id/projects
// @desc    Get all projects for a team
// @access  Private (Team members)
router.get('/:id/projects', 
  auth, 
  checkTeamPermission('view'), 
  teamController.getTeamProjects
);

// @route   POST /api/teams/:teamId/join
// @desc    Join a public team
// @access  Private
router.post('/:teamId/join', auth, teamController.joinTeam);

// @route   POST /api/teams/:teamId/leave
// @desc    Leave a team
// @access  Private
router.post('/:teamId/leave', auth, teamController.leaveTeam);

module.exports = router;