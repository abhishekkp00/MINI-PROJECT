/**
 * Contribution Model
 * Database schema for tracking user contributions to projects
 */

const mongoose = require('mongoose');

const contributionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'User is required for contribution']
  },
  project: {
    type: mongoose.Schema.ObjectId,
    ref: 'Project',
    required: [true, 'Project is required for contribution']
  },
  contributionType: {
    type: String,
    enum: ['Code', 'Documentation', 'Design', 'Testing', 'Review', 'Bug Fix', 'Feature', 'Research', 'Other'],
    required: [true, 'Contribution type is required']
  },
  title: {
    type: String,
    required: [true, 'Contribution title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  files: [{
    fileName: String,
    filePath: String,
    changes: {
      linesAdded: { type: Number, default: 0 },
      linesDeleted: { type: Number, default: 0 },
      linesModified: { type: Number, default: 0 }
    }
  }],
  commitHash: {
    type: String,
    trim: true
  },
  pullRequestUrl: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['Draft', 'Submitted', 'Under Review', 'Approved', 'Rejected', 'Merged'],
    default: 'Draft'
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Medium'
  },
  effort: {
    type: String,
    enum: ['Trivial', 'Minor', 'Major', 'Epic'],
    default: 'Minor'
  },
  estimatedHours: {
    type: Number,
    min: 0,
    default: 0
  },
  actualHours: {
    type: Number,
    min: 0,
    default: 0
  },
  reviewers: [{
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected', 'Changes Requested'],
      default: 'Pending'
    },
    comments: String,
    reviewedAt: Date
  }],
  tags: [{
    type: String,
    trim: true
  }],
  isActive: {
    type: Boolean,
    default: true
  },
  submittedAt: {
    type: Date,
    default: null
  },
  completedAt: {
    type: Date,
    default: null
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for total lines changed
contributionSchema.virtual('totalLinesChanged').get(function() {
  return this.files.reduce((total, file) => {
    return total + file.changes.linesAdded + file.changes.linesDeleted + file.changes.linesModified;
  }, 0);
});

// Virtual for review status
contributionSchema.virtual('reviewStatus').get(function() {
  if (this.reviewers.length === 0) return 'No Reviewers';
  
  const approvedCount = this.reviewers.filter(r => r.status === 'Approved').length;
  const rejectedCount = this.reviewers.filter(r => r.status === 'Rejected').length;
  const changesRequestedCount = this.reviewers.filter(r => r.status === 'Changes Requested').length;
  
  if (rejectedCount > 0) return 'Rejected';
  if (changesRequestedCount > 0) return 'Changes Requested';
  if (approvedCount === this.reviewers.length) return 'Approved';
  return 'Under Review';
});

// Virtual for time efficiency
contributionSchema.virtual('timeEfficiency').get(function() {
  if (this.estimatedHours === 0) return null;
  return ((this.estimatedHours - this.actualHours) / this.estimatedHours * 100).toFixed(2);
});

// Update status based on review results
contributionSchema.pre('save', function(next) {
  if (this.isModified('reviewers')) {
    const reviewStatus = this.reviewStatus;
    if (reviewStatus === 'Approved' && this.status === 'Under Review') {
      this.status = 'Approved';
    } else if (reviewStatus === 'Rejected' && this.status === 'Under Review') {
      this.status = 'Rejected';
    }
  }
  next();
});

// Set submitted date when status changes to submitted
contributionSchema.pre('save', function(next) {
  if (this.isModified('status') && this.status === 'Submitted' && !this.submittedAt) {
    this.submittedAt = new Date();
  }
  if (this.isModified('status') && (this.status === 'Merged' || this.status === 'Approved') && !this.completedAt) {
    this.completedAt = new Date();
  }
  next();
});

// Indexes for better query performance
contributionSchema.index({ user: 1, project: 1 });
contributionSchema.index({ project: 1, status: 1 });
contributionSchema.index({ user: 1, contributionType: 1 });
contributionSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Contribution', contributionSchema);