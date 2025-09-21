/**
 * Routes Index
 * Central routing configuration that combines all route modules
 */

const express = require('express');
const router = express.Router();

// Import all route modules
const authRoutes = require('./authRoutes');
const userRoutes = require('./userRoutes');
const projectRoutes = require('./projectRoutes');
const teamRoutes = require('./teamRoutes');
const chatRoutes = require('./chatRoutes');
const recommendationRoutes = require('./recommendationRoutes');
const contributionRoutes = require('./contributionRoutes');

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// API Documentation endpoint
router.get('/', (req, res) => {
  res.status(200).json({
    message: 'Collaborative Project Management API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      users: '/api/users',
      projects: '/api/projects',
      teams: '/api/teams',
      chat: '/api/chat',
      recommendations: '/api/recommendations',
      contributions: '/api/contributions'
    },
    documentation: '/api/docs' // If you add API documentation later
  });
});

// Mount route modules
router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/projects', projectRoutes);
router.use('/teams', teamRoutes);
router.use('/chat', chatRoutes);
router.use('/recommendations', recommendationRoutes);
router.use('/contributions', contributionRoutes);

// 404 handler for unknown API routes
router.use('*', (req, res) => {
  res.status(404).json({
    error: 'API endpoint not found',
    message: `Route ${req.originalUrl} does not exist`,
    availableEndpoints: {
      auth: '/api/auth',
      users: '/api/users',
      projects: '/api/projects',
      teams: '/api/teams',
      chat: '/api/chat',
      recommendations: '/api/recommendations',
      contributions: '/api/contributions'
    }
  });
});

module.exports = router;