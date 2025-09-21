/**
 * Team Model
 * Database schema for team entities
 */

const mongoose = require('mongoose');

const teamSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Team name is required'],
    trim: true,
    maxlength: [100, 'Team name cannot exceed 100 characters']
  },
  description: {
    type: String,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  teamLead: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'Team lead is required']
  },
  members: [{
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true
    },
    role: {
      type: String,
      enum: ['Member', 'Admin', 'Lead'],
      default: 'Member'
    },
    joinedAt: {
      type: Date,
      default: Date.now
    }
  }],
  projects: [{
    type: mongoose.Schema.ObjectId,
    ref: 'Project'
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  teamImage: {
    type: String,
    default: null
  },
  maxMembers: {
    type: Number,
    default: 10,
    min: [2, 'Team must have at least 2 members'],
    max: [50, 'Team cannot exceed 50 members']
  },
  tags: [{
    type: String,
    trim: true
  }],
  visibility: {
    type: String,
    enum: ['Public', 'Private', 'Invite-Only'],
    default: 'Public'
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for member count
teamSchema.virtual('memberCount').get(function() {
  return this.members.length;
});

// Virtual for project count
teamSchema.virtual('projectCount').get(function() {
  return this.projects.length;
});

// Ensure team lead is also in members array
teamSchema.pre('save', function(next) {
  const teamLeadInMembers = this.members.some(member => 
    member.user.toString() === this.teamLead.toString()
  );
  
  if (!teamLeadInMembers) {
    this.members.push({
      user: this.teamLead,
      role: 'Lead',
      joinedAt: new Date()
    });
  }
  next();
});

// Index for better query performance
teamSchema.index({ teamLead: 1 });
teamSchema.index({ 'members.user': 1 });
teamSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Team', teamSchema);