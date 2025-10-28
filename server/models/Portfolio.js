import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
    index: true
  },
  title: {
    type: String,
    required: [true, 'Portfolio title is required'],
    trim: true,
    minlength: [3, 'Title must be at least 3 characters long'],
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  template: {
    type: String,
    enum: {
      values: ['modern', 'minimal', 'creative', 'glassmorphism', 'gradient', 'neumorphism', 'antux'],
      message: '{VALUE} is not a valid template'
    },
    default: 'modern'
  },
  status: {
    type: String,
    enum: {
      values: ['draft', 'published', 'archived'],
      message: '{VALUE} is not a valid status'
    },
    default: 'draft',
    index: true
  },
  domain: {
    type: String,
    trim: true,
    lowercase: true,
    match: [/^[a-z0-9-]+$/, 'Domain can only contain lowercase letters, numbers, and hyphens']
  },
  views: {
    type: Number,
    default: 0,
    min: [0, 'Views cannot be negative']
  },
  likes: {
    type: Number,
    default: 0,
    min: [0, 'Likes cannot be negative']
  },
  content: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  seo: {
    title: {
      type: String,
      maxlength: [60, 'SEO title cannot exceed 60 characters']
    },
    description: {
      type: String,
      maxlength: [160, 'SEO description cannot exceed 160 characters']
    },
    keywords: [{
      type: String,
      trim: true
    }]
  },
  analytics: {
    totalViews: {
      type: Number,
      default: 0
    },
    uniqueVisitors: {
      type: Number,
      default: 0
    },
    lastViewedAt: {
      type: Date
    }
  },
  createdAt: {
    type: Date,
    default: Date.now,
    immutable: true
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  publishedAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Indexes for better query performance
portfolioSchema.index({ userId: 1, status: 1 });
portfolioSchema.index({ userId: 1, createdAt: -1 });
portfolioSchema.index({ status: 1, views: -1 });
portfolioSchema.index({ template: 1, status: 1 });
portfolioSchema.index({ domain: 1 }, { unique: true, sparse: true });

// Text index for search
portfolioSchema.index({ 
  title: 'text',
  'content.sections.heading': 'text',
  'content.sections.description': 'text'
});

// Middleware to update timestamps
portfolioSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  
  // Set publishedAt when status changes to published
  if (this.isModified('status') && this.status === 'published' && !this.publishedAt) {
    this.publishedAt = Date.now();
  }
  
  next();
});

// Instance methods
portfolioSchema.methods.incrementViews = async function() {
  this.views += 1;
  this.analytics.totalViews += 1;
  this.analytics.lastViewedAt = Date.now();
  return this.save();
};

portfolioSchema.methods.incrementLikes = async function() {
  this.likes += 1;
  return this.save();
};

// Static methods
portfolioSchema.statics.findPublished = function() {
  return this.find({ status: 'published' }).sort({ views: -1 });
};

portfolioSchema.statics.findByUserId = function(userId) {
  return this.find({ userId }).sort({ createdAt: -1 });
};

export const Portfolio = mongoose.model('Portfolio', portfolioSchema);

