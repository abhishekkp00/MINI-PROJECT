/**
 * Project Model
 * Database schema for project entities
 */

const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Project title is required'],
    trim: true,
    maxlength: [200, 'Project title cannot exceed 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Project description is required'],
    maxlength: [2000, 'Description cannot exceed 2000 characters']
  },
  owner: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'Project owner is required']
  },
  team: {
    type: mongoose.Schema.ObjectId,
    ref: 'Team',
    default: null
  },
  collaborators: [{
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true
    },
    role: {
      type: String,
      enum: ['Viewer', 'Contributor', 'Maintainer', 'Admin'],
      default: 'Contributor'
    },
    permissions: {
      canEdit: { type: Boolean, default: true },
      canDelete: { type: Boolean, default: false },
      canInvite: { type: Boolean, default: false },
      canManage: { type: Boolean, default: false }
    },
    joinedAt: {
      type: Date,
      default: Date.now
    }
  }],
  status: {
    type: String,
    enum: ['Planning', 'In Progress', 'Review', 'Completed', 'On Hold', 'Cancelled'],
    default: 'Planning'
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Medium'
  },
  category: {
    type: String,
    required: [true, 'Project category is required'],
    enum: ['Web Development', 'Mobile App', 'Data Science', 'AI/ML', 'DevOps', 'Design', 'Research', 'Other']
  },
  technologies: [{
    type: String,
    trim: true
  }],
  tags: [{
    type: String,
    trim: true
  }],
  timeline: {
    startDate: {
      type: Date,
      required: [true, 'Start date is required']
    },
    endDate: {
      type: Date,
      required: [true, 'End date is required']
    },
    milestones: [{
      title: String,
      description: String,
      dueDate: Date,
      completed: { type: Boolean, default: false },
      completedAt: Date
    }]
  },
  repository: {
    url: String,
    platform: {
      type: String,
      enum: ['GitHub', 'GitLab', 'Bitbucket', 'Other']
    },
    isPrivate: { type: Boolean, default: false }
  },
  documents: [{
    name: String,
    url: String,
    type: String,
    uploadedBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  visibility: {
    type: String,
    enum: ['Public', 'Private', 'Team'],
    default: 'Private'
  },
  progress: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for collaborator count
projectSchema.virtual('collaboratorCount').get(function() {
  return this.collaborators.length;
});

// Virtual for remaining days
projectSchema.virtual('remainingDays').get(function() {
  const today = new Date();
  const endDate = new Date(this.timeline.endDate);
  const diffTime = endDate - today;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Virtual for project duration
projectSchema.virtual('duration').get(function() {
  const start = new Date(this.timeline.startDate);
  const end = new Date(this.timeline.endDate);
  const diffTime = end - start;
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Ensure owner is also in collaborators array
projectSchema.pre('save', function(next) {
  const ownerInCollaborators = this.collaborators.some(collab => 
    collab.user.toString() === this.owner.toString()
  );
  
  if (!ownerInCollaborators) {
    this.collaborators.push({
      user: this.owner,
      role: 'Admin',
      permissions: {
        canEdit: true,
        canDelete: true,
        canInvite: true,
        canManage: true
      },
      joinedAt: new Date()
    });
  }
  next();
});

// Validate end date is after start date
projectSchema.pre('save', function(next) {
  if (this.timeline.endDate <= this.timeline.startDate) {
    next(new Error('End date must be after start date'));
  }
  next();
});

// Indexes for better query performance
projectSchema.index({ owner: 1 });
projectSchema.index({ team: 1 });
projectSchema.index({ 'collaborators.user': 1 });
projectSchema.index({ status: 1 });
projectSchema.index({ category: 1 });
projectSchema.index({ title: 'text', description: 'text' });

module.exports = mongoose.model('Project', projectSchema);