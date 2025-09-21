/**
 * Models Index
 * Central export point for all database models
 */

const User = require('./User');
const Team = require('./Team');
const Project = require('./Project');
const Chat = require('./Chat');
const Contribution = require('./Contribution');

module.exports = {
  User,
  Team,
  Project,
  Chat,
  Contribution
};