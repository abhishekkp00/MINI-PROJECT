/**
 * Project Routes
 * Handles all project-related API endpoints
 */

const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const { auth } = require('../middlewares/auth');
const { validateProject, validateProjectUpdate } = require('../middlewares/validation');
const { checkProjectPermission } = require('../middlewares/authorization');
const { documentUpload } = require('../middlewares/upload');

// @route   GET /api/projects
// @desc    Get all projects (with filtering, pagination, and search)
// @access  Private
router.get('/', auth, projectController.getAllProjects);

// @route   GET /api/projects/:id
// @desc    Get project by ID
// @access  Private
router.get('/:id', 
  auth, 
  checkProjectPermission('view'), 
  projectController.getProjectById
);

// @route   POST /api/projects
// @desc    Create new project
// @access  Private
router.post('/', 
  auth, 
  documentUpload.array('documents', 5),
  validateProject, 
  projectController.createProject
);

// @route   PUT /api/projects/:id
// @desc    Update project
// @access  Private (Owner/Admin)
router.put('/:id', 
  auth, 
  checkProjectPermission('edit'),
  documentUpload.array('documents', 5),
  validateProjectUpdate, 
  projectController.updateProject
);

// @route   DELETE /api/projects/:id
// @desc    Delete project
// @access  Private (Owner/Admin)
router.delete('/:id', 
  auth, 
  checkProjectPermission('delete'), 
  projectController.deleteProject
);

// @route   POST /api/projects/:id/collaborators
// @desc    Add collaborator to project
// @access  Private (Owner/Admin)
router.post('/:id/collaborators', 
  auth, 
  checkProjectPermission('invite'), 
  projectController.addCollaborator
);

// @route   DELETE /api/projects/:id/collaborators/:userId
// @desc    Remove collaborator from project
// @access  Private (Owner/Admin)
router.delete('/:id/collaborators/:userId', 
  auth, 
  checkProjectPermission('manage'), 
  projectController.removeCollaborator
);

// @route   PUT /api/projects/:id/collaborators/:userId
// @desc    Update collaborator role/permissions
// @access  Private (Owner/Admin)
router.put('/:id/collaborators/:userId', 
  auth, 
  checkProjectPermission('manage'), 
  projectController.updateCollaborator
);

// @route   GET /api/projects/:id/stats
// @desc    Get project statistics
// @access  Private (Team members)
router.get('/:id/stats', 
  auth, 
  checkProjectPermission('view'), 
  projectController.getProjectStats
);

module.exports = router;