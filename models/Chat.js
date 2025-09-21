/**
 * Chat Model
 * Database schema for chat/messaging entities
 */

const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
  content: {
    type: String,
    required: [true, 'Message content is required'],
    trim: true,
    maxlength: [1000, 'Message cannot exceed 1000 characters']
  },
  sender: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: [true, 'Message sender is required']
  },
  project: {
    type: mongoose.Schema.ObjectId,
    ref: 'Project',
    default: null
  },
  team: {
    type: mongoose.Schema.ObjectId,
    ref: 'Team',
    default: null
  },
  messageType: {
    type: String,
    enum: ['text', 'file', 'image', 'system', 'notification'],
    default: 'text'
  },
  attachment: {
    fileName: String,
    fileUrl: String,
    fileSize: Number,
    mimeType: String
  },
  replyTo: {
    type: mongoose.Schema.ObjectId,
    ref: 'Chat',
    default: null
  },
  reactions: [{
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    emoji: {
      type: String,
      enum: ['👍', '👎', '❤️', '😂', '😢', '😡', '👀']
    },
    reactedAt: {
      type: Date,
      default: Date.now
    }
  }],
  readBy: [{
    user: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    readAt: {
      type: Date,
      default: Date.now
    }
  }],
  isEdited: {
    type: Boolean,
    default: false
  },
  editedAt: {
    type: Date,
    default: null
  },
  isDeleted: {
    type: Boolean,
    default: false
  },
  deletedAt: {
    type: Date,
    default: null
  },
  deletedBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    default: null
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Virtual for reply count
chatSchema.virtual('replyCount', {
  ref: 'Chat',
  localField: '_id',
  foreignField: 'replyTo',
  count: true
});

// Virtual for reaction count
chatSchema.virtual('reactionCount').get(function() {
  return this.reactions.length;
});

// Ensure either project or team is specified
chatSchema.pre('save', function(next) {
  if (!this.project && !this.team) {
    next(new Error('Message must belong to either a project or team'));
  }
  if (this.project && this.team) {
    next(new Error('Message cannot belong to both project and team'));
  }
  next();
});

// Mark as edited when content is modified
chatSchema.pre('save', function(next) {
  if (this.isModified('content') && !this.isNew) {
    this.isEdited = true;
    this.editedAt = new Date();
  }
  next();
});

// Indexes for better query performance
chatSchema.index({ project: 1, createdAt: -1 });
chatSchema.index({ team: 1, createdAt: -1 });
chatSchema.index({ sender: 1 });
chatSchema.index({ replyTo: 1 });

module.exports = mongoose.model('Chat', chatSchema);