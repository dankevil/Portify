import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import multer from 'multer';
import { body, validationResult } from 'express-validator';
import rateLimit from 'express-rate-limit';
import { User } from './models/User.js';
import { Portfolio } from './models/Portfolio.js';
import { connectDatabase } from './config/database.js';
import { createIndexes } from './config/indexes.js';
import { seedDatabase } from './seed.js';
import passport from 'passport';
import session from 'express-session';
import Stripe from 'stripe';

dotenv.config();

import './config/passport.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Debug environment variables
console.log('🔍 Environment Variables Check:');
console.log('GOOGLE_CLIENT_ID:', process.env.GOOGLE_CLIENT_ID ? '✅ SET' : '❌ NOT SET');
console.log('GOOGLE_CLIENT_SECRET:', process.env.GOOGLE_CLIENT_SECRET ? '✅ SET' : '❌ NOT SET');
console.log('STRIPE_SECRET_KEY:', process.env.STRIPE_SECRET_KEY ? '✅ SET' : '❌ NOT SET');

// Initialize Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16',
});

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'pfmaker-secret-key-change-in-production-2024';
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    // Generate unique filename with timestamp
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const extension = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + extension);
  }
});

// File filter function
const fileFilter = (req, file, cb) => {
  // Accept images and documents
  const allowedTypes = [
    'image/jpeg',
    'image/jpg',
    'image/png',
    'image/gif',
    'image/webp',
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain'
  ];

  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`File type ${file.mimetype} not allowed`), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
    files: 10 // Maximum 10 files at once
  }
});

// Middleware
app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}));

// Webhook endpoint needs raw body, so we exclude it from JSON parsing
app.use('/api/webhook/stripe', express.raw({ type: 'application/json' }));

// All other routes use JSON parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use('/uploads', express.static(uploadsDir));

// Sessions
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-session-key',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: process.env.NODE_ENV === 'production' }
}));

// Passport middleware
app.use(passport.initialize());
app.use(passport.session());

// Rate limiting
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 auth requests per windowMs
  message: {
    error: 'Too many authentication attempts, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // Limit each IP to 100 requests per windowMs
  message: {
    error: 'Too many requests, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

const uploadLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 20, // Limit each IP to 20 uploads per hour
  message: {
    error: 'Upload limit exceeded, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// MongoDB Connection with enhanced setup
async function initializeServer() {
  try {
    // Connect to MongoDB with retry logic
    await connectDatabase();
    
    // Create database indexes
    await createIndexes();
    
    // Seed database on first run
    await seedDatabase();
    
    console.log('✅ Server initialization completed');
  } catch (error) {
    console.error('❌ Server initialization failed:', error);
    process.exit(1);
  }
}

// Initialize database
initializeServer();

// Validation middleware
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      error: 'Validation failed',
      details: errors.array()
    });
  }
  next();
};

// Auth Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Auth Routes
if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  console.log('🔐 Google OAuth routes are being registered...');

  app.get('/api/auth/google',
    passport.authenticate('google', { scope: ['profile', 'email'] })
  );

  app.get('/api/auth/google/callback',
    passport.authenticate('google', { failureRedirect: `${CORS_ORIGIN}/auth` }),
    (req, res) => {
      // Successful authentication
      const user = req.user;
      const token = jwt.sign(
        { userId: user._id, email: user.email, userRole: user.userRole },
        JWT_SECRET,
        { expiresIn: '7d' }
      );

      // Redirect to frontend with token
      res.redirect(`${CORS_ORIGIN}/auth?token=${token}`);
    }
  );

  console.log('✅ Google OAuth routes registered successfully');
} else {
  console.log('⚠️  Google OAuth routes NOT registered - credentials missing');
}

app.post('/api/auth/signup', authLimiter, [
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  body('userName').trim().isLength({ min: 2, max: 50 }).withMessage('Username must be between 2 and 50 characters'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { email, password, userName } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = new User({
      email,
      password: hashedPassword,
      userName,
      userRole: 'USER'
    });

    await user.save();

    // Generate token
    const token = jwt.sign(
      { userId: user._id, email: user.email, userRole: user.userRole },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User created successfully',
      user: {
        projectId: user._id,
        userId: user._id,
        email: user.email,
        userName: user.userName,
        userRole: user.userRole,
        createdTime: user.createdAt,
        accessToken: token
      }
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/auth/login', authLimiter, [
  body('email').isEmail().normalizeEmail().withMessage('Please provide a valid email'),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate token
    const token = jwt.sign(
      { userId: user._id, email: user.email, userRole: user.userRole },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      user: {
        projectId: user._id,
        userId: user._id,
        email: user.email,
        userName: user.userName,
        userRole: user.userRole,
        createdTime: user.createdAt,
        accessToken: token
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/auth/admin-login', authLimiter, async (req, res) => {
  try {
    const { adminId, password } = req.body;

    // Admin credentials
    const ADMIN_ID = process.env.ADMIN_ID || 'admin';
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123';

    if (adminId !== ADMIN_ID || password !== ADMIN_PASSWORD) {
      return res.status(401).json({ error: 'Invalid admin credentials' });
    }

    // Find or create admin user
    let adminUser = await User.findOne({ userRole: 'ADMIN' });
    
    if (!adminUser) {
      const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);
      adminUser = new User({
        email: 'admin@portify.ai',
        password: hashedPassword,
        userName: 'Admin',
        userRole: 'ADMIN'
      });
      await adminUser.save();
    }

    // Generate token
    const token = jwt.sign(
      { userId: adminUser._id, email: adminUser.email, userRole: adminUser.userRole },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Admin login successful',
      user: {
        projectId: adminUser._id,
        userId: adminUser._id,
        email: adminUser.email,
        userName: adminUser.userName,
        userRole: adminUser.userRole,
        createdTime: adminUser.createdAt,
        accessToken: token
      }
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/auth/me', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      projectId: user._id,
      userId: user._id,
      email: user.email,
      userName: user.userName,
      userRole: user.userRole,
      createdTime: user.createdAt,
      accessToken: req.headers['authorization'].split(' ')[1]
    });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Apply general API rate limiting
app.use('/api/', apiLimiter);

// Portfolio Routes
app.get('/api/portfolios', authenticateToken, async (req, res) => {
  try {
    const portfolios = await Portfolio.find({ userId: req.user.userId });
    res.json(portfolios);
  } catch (error) {
    console.error('Get portfolios error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/portfolios', authenticateToken, async (req, res) => {
  try {
    const portfolio = new Portfolio({
      ...req.body,
      userId: req.user.userId
    });
    await portfolio.save();
    res.status(201).json(portfolio);
  } catch (error) {
    console.error('Create portfolio error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/portfolios/:id', authenticateToken, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.userId },
      req.body,
      { new: true }
    );
    if (!portfolio) {
      return res.status(404).json({ error: 'Portfolio not found' });
    }
    res.json(portfolio);
  } catch (error) {
    console.error('Update portfolio error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.delete('/api/portfolios/:id', authenticateToken, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.userId
    });
    if (!portfolio) {
      return res.status(404).json({ error: 'Portfolio not found' });
    }
    res.json({ message: 'Portfolio deleted successfully' });
  } catch (error) {
    console.error('Delete portfolio error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Admin Routes
app.get('/api/admin/users', authenticateToken, async (req, res) => {
  try {
    if (req.user.userRole !== 'ADMIN') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    const users = await User.find().select('-password');
    res.json(users);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/admin/portfolios', authenticateToken, async (req, res) => {
  try {
    if (req.user.userRole !== 'ADMIN') {
      return res.status(403).json({ error: 'Admin access required' });
    }
    const portfolios = await Portfolio.find().populate('userId', 'userName email');
    res.json(portfolios);
  } catch (error) {
    console.error('Get admin portfolios error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.get('/api/admin/analytics', authenticateToken, async (req, res) => {
  try {
    if (req.user.userRole !== 'ADMIN') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ status: 'active' });
    const totalPortfolios = await Portfolio.countDocuments();
    const publishedPortfolios = await Portfolio.countDocuments({ status: 'published' });

    const portfolios = await Portfolio.find();
    const totalViews = portfolios.reduce((sum, p) => sum + (p.views || 0), 0);

    res.json({
      totalUsers,
      activeUsers,
      totalPortfolios,
      publishedPortfolios,
      totalViews,
      monthlyViews: totalViews,
      conversionRate: 12.4,
      revenueThisMonth: 8750
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update user status (admin only)
app.put('/api/admin/users/:userId/status', authenticateToken, async (req, res) => {
  try {
    if (req.user.userRole !== 'ADMIN') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const { userId } = req.params;
    const { status } = req.body;

    if (!['active', 'inactive', 'suspended'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const user = await User.findByIdAndUpdate(userId, { status }, { new: true });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ message: 'User status updated successfully', user });
  } catch (error) {
    console.error('Update user status error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update portfolio status (admin only)
app.put('/api/admin/portfolios/:portfolioId/status', authenticateToken, async (req, res) => {
  try {
    if (req.user.userRole !== 'ADMIN') {
      return res.status(403).json({ error: 'Admin access required' });
    }

    const { portfolioId } = req.params;
    const { status } = req.body;

    if (!['draft', 'published', 'archived'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const portfolio = await Portfolio.findByIdAndUpdate(portfolioId, { status }, { new: true });
    if (!portfolio) {
      return res.status(404).json({ error: 'Portfolio not found' });
    }

    res.json({ message: 'Portfolio status updated successfully', portfolio });
  } catch (error) {
    console.error('Update portfolio status error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// File Upload Endpoint (for images and documents)
app.post('/api/upload', uploadLimiter, authenticateToken, upload.array('files', 10), async (req, res) => {
  try {
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({ error: 'No files uploaded' });
    }

    // Process uploaded files
    const uploadedFiles = req.files.map(file => ({
      filename: file.filename,
      originalName: file.originalname,
      mimetype: file.mimetype,
      size: file.size,
      url: `/uploads/${file.filename}`,
      path: file.path
    }));

    console.log(`✅ Uploaded ${uploadedFiles.length} files for user ${req.user.userId}`);

    res.json({
      message: 'Files uploaded successfully',
      files: uploadedFiles
    });
  } catch (error) {
    console.error('Upload error:', error);

    // Handle multer errors
    if (error instanceof multer.MulterError) {
      if (error.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json({ error: 'File too large. Maximum size is 10MB.' });
      }
      if (error.code === 'LIMIT_FILE_COUNT') {
        return res.status(400).json({ error: 'Too many files. Maximum 10 files allowed.' });
      }
    }

    res.status(500).json({ error: 'Upload failed' });
  }
});

// User Profile Routes
app.get('/api/user/profile', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      userId: user._id,
      email: user.email,
      userName: user.userName,
      userRole: user.userRole,
      status: user.status,
      plan: user.plan,
      profilePicture: user.profilePicture,
      bio: user.bio,
      createdAt: user.createdAt,
      lastActive: user.lastActive
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.put('/api/user/profile', authenticateToken, [
  body('userName').optional().trim().isLength({ min: 2, max: 50 }).withMessage('Username must be between 2 and 50 characters'),
  body('bio').optional().trim().isLength({ max: 500 }).withMessage('Bio cannot exceed 500 characters'),
  body('profilePicture').optional().trim(),
  handleValidationErrors
], async (req, res) => {
  try {
    const { userName, bio, profilePicture } = req.body;

    // Check if username is taken by another user
    if (userName) {
      const existingUser = await User.findOne({ userName, _id: { $ne: req.user.userId } });
      if (existingUser) {
        return res.status(400).json({ error: 'Username already taken' });
      }
    }

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { userName, bio, profilePicture },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      message: 'Profile updated successfully',
      user: {
        userId: user._id,
        email: user.email,
        userName: user.userName,
        userRole: user.userRole,
        status: user.status,
        plan: user.plan,
        profilePicture: user.profilePicture,
        bio: user.bio,
        createdAt: user.createdAt,
        lastActive: user.lastActive
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Change password route
app.put('/api/user/change-password', authenticateToken, [
  body('currentPassword').notEmpty().withMessage('Current password is required'),
  body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters long'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Verify current password
    const isValidPassword = await bcrypt.compare(currentPassword, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ error: 'Current password is incorrect' });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    user.password = hashedPassword;
    await user.save();

    res.json({ message: 'Password changed successfully' });
  } catch (error) {
    console.error('Change password error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Delete account route
app.delete('/api/user/account', authenticateToken, [
  body('confirmText').equals('DELETE').withMessage('Please type DELETE to confirm'),
  handleValidationErrors
], async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Delete all user's portfolios
    await Portfolio.deleteMany({ userId: req.user.userId });

    // Delete user account
    await User.findByIdAndDelete(req.user.userId);

    res.json({ message: 'Account deleted successfully' });
  } catch (error) {
    console.error('Delete account error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Domain Routes
app.put('/api/portfolios/:id/domain', authenticateToken, [
  body('domain').optional().trim().toLowerCase().matches(/^[a-z0-9-]*$/).withMessage('Domain can only contain lowercase letters, numbers, and hyphens'),
  handleValidationErrors
], async (req, res) => {
  try {
    const { domain } = req.body;

    // Check if domain is already taken
    if (domain) {
      const existingPortfolio = await Portfolio.findOne({ domain, _id: { $ne: req.params.id } });
      if (existingPortfolio) {
        return res.status(400).json({ error: 'Domain already taken' });
      }
    }

    const portfolio = await Portfolio.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.userId },
      { domain: domain || null },
      { new: true }
    );

    if (!portfolio) {
      return res.status(404).json({ error: 'Portfolio not found' });
    }

    res.json({
      message: 'Domain updated successfully',
      portfolio: {
        _id: portfolio._id,
        title: portfolio.title,
        domain: portfolio.domain,
        status: portfolio.status
      }
    });
  } catch (error) {
    console.error('Update domain error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Check domain availability
app.get('/api/domain/check/:domain', authenticateToken, async (req, res) => {
  try {
    const { domain } = req.params;

    // Validate domain format
    if (!/^[a-z0-9-]+$/.test(domain)) {
      return res.json({ available: false, reason: 'Invalid domain format' });
    }

    // Check if domain is taken
    const existingPortfolio = await Portfolio.findOne({ domain });
    const available = !existingPortfolio;

    res.json({
      available,
      reason: available ? null : 'Domain already taken'
    });
  } catch (error) {
    console.error('Check domain error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Analytics Routes
app.get('/api/analytics/overview', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.userId;

    // Get user's portfolios
    const portfolios = await Portfolio.find({ userId });

    // Calculate analytics
    const totalPortfolios = portfolios.length;
    const publishedPortfolios = portfolios.filter(p => p.status === 'published').length;
    const totalViews = portfolios.reduce((sum, p) => sum + (p.views || 0), 0);
    const totalLikes = portfolios.reduce((sum, p) => sum + (p.likes || 0), 0);

    // Get views in last 30 days (simplified - in production you'd want more detailed tracking)
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const recentViews = portfolios.reduce((sum, p) => {
      if (p.analytics?.lastViewedAt && p.analytics.lastViewedAt > thirtyDaysAgo) {
        return sum + (p.analytics.totalViews || 0);
      }
      return sum;
    }, 0);

    // Calculate growth (simplified - compare to previous period)
    const fifteenDaysAgo = new Date(Date.now() - 15 * 24 * 60 * 60 * 1000);
    const olderViews = portfolios.reduce((sum, p) => {
      if (p.analytics?.lastViewedAt && p.analytics.lastViewedAt <= fifteenDaysAgo) {
        return sum + (p.analytics.totalViews || 0);
      }
      return sum;
    }, 0);

    const viewGrowth = olderViews > 0 ? ((recentViews - olderViews) / olderViews) * 100 : 0;

    res.json({
      totalViews,
      monthlyViews: recentViews,
      totalLikes,
      totalPortfolios,
      publishedPortfolios,
      viewGrowth: Math.round(viewGrowth * 100) / 100,
      avgSessionTime: 134, // Mock data - would need session tracking
      conversionRate: publishedPortfolios > 0 ? Math.round((totalLikes / publishedPortfolios) * 100) / 100 : 0
    });
  } catch (error) {
    console.error('Get analytics error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get single portfolio with full content (authenticated)
app.get('/api/portfolios/:id', authenticateToken, async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({
      _id: req.params.id,
      userId: req.user.userId
    });

    if (!portfolio) {
      return res.status(404).json({ error: 'Portfolio not found' });
    }

    res.json(portfolio);
  } catch (error) {
    console.error('Get portfolio error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get public portfolio by username/domain (no authentication required)
app.get('/api/portfolios/public/:identifier', async (req, res) => {
  try {
    const { identifier } = req.params;

    // Try to find portfolio by domain first, then by username
    let portfolio = await Portfolio.findOne({
      status: 'published',
      domain: identifier
    }).populate('userId', 'userName email');

    if (!portfolio) {
      // If not found by domain, try to find by username
      const user = await User.findOne({ userName: identifier });
      if (user) {
        portfolio = await Portfolio.findOne({
          status: 'published',
          userId: user._id
        }).populate('userId', 'userName email');
      }
    }

    if (!portfolio) {
      return res.status(404).json({ error: 'Portfolio not found' });
    }

    // Increment view count
    await portfolio.incrementViews();

    res.json({
      id: portfolio._id,
      title: portfolio.title,
      template: portfolio.template,
      content: portfolio.content,
      seo: portfolio.seo,
      views: portfolio.views,
      likes: portfolio.likes,
      createdAt: portfolio.createdAt,
      updatedAt: portfolio.updatedAt,
      publishedAt: portfolio.publishedAt,
      user: {
        userName: portfolio.userId.userName,
        email: portfolio.userId.email
      }
    });
  } catch (error) {
    console.error('Get public portfolio error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Get public portfolio by ID (no authentication required)
app.get('/api/portfolios/public/id/:portfolioId', async (req, res) => {
  try {
    const { portfolioId } = req.params;

    const portfolio = await Portfolio.findOne({
      _id: portfolioId,
      status: 'published'
    }).populate('userId', 'userName email');

    if (!portfolio) {
      return res.status(404).json({ error: 'Portfolio not found' });
    }

    // Increment view count
    await portfolio.incrementViews();

    res.json({
      id: portfolio._id,
      title: portfolio.title,
      template: portfolio.template,
      content: portfolio.content,
      seo: portfolio.seo,
      views: portfolio.views,
      likes: portfolio.likes,
      createdAt: portfolio.createdAt,
      updatedAt: portfolio.updatedAt,
      publishedAt: portfolio.publishedAt,
      user: {
        userName: portfolio.userId.userName,
        email: portfolio.userId.email
      }
    });
  } catch (error) {
    console.error('Get public portfolio by ID error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Logout endpoint
app.post('/api/auth/logout', authenticateToken, (req, res) => {
  // For JWT, logout is handled client-side by removing the token
  // We could implement token blacklisting here if needed
  res.json({ message: 'Logged out successfully' });
});

// Subscription Routes
app.post('/api/subscription/create-checkout-session', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    // Create or retrieve Stripe customer
    let customer;
    if (user.stripeCustomerId) {
      customer = await stripe.customers.retrieve(user.stripeCustomerId);
    } else {
      customer = await stripe.customers.create({
        email: user.email,
        name: user.userName,
        metadata: {
          userId: user._id.toString()
        }
      });
      // Update user with Stripe customer ID
      user.stripeCustomerId = customer.id;
      await user.save();
    }

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      customer: customer.id,
      payment_method_types: ['card'],
      line_items: [
        {
          price: process.env.STRIPE_PRICE_ID,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${CORS_ORIGIN}/dashboard?success=true&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${CORS_ORIGIN}/dashboard?canceled=true`,
      metadata: {
        userId: user._id.toString()
      }
    });

    res.json({ url: session.url });
  } catch (error) {
    console.error('Create checkout session error:', error);
    res.status(500).json({ error: 'Failed to create checkout session' });
  }
});

app.post('/api/subscription/cancel', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (!user.subscriptionId) {
      return res.status(400).json({ error: 'No active subscription found' });
    }

    // Cancel the subscription at period end
    const subscription = await stripe.subscriptions.update(user.subscriptionId, {
      cancel_at_period_end: true
    });

    // Update user subscription status
    user.subscriptionStatus = 'canceled';
    user.subscriptionEndDate = new Date(subscription.current_period_end * 1000);
    await user.save();

    res.json({ message: 'Subscription cancelled successfully', endDate: user.subscriptionEndDate });
  } catch (error) {
    console.error('Cancel subscription error:', error);
    res.status(500).json({ error: 'Failed to cancel subscription' });
  }
});

app.get('/api/subscription/status', authenticateToken, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      plan: user.plan,
      subscriptionStatus: user.subscriptionStatus,
      subscriptionEndDate: user.subscriptionEndDate,
      stripeCustomerId: user.stripeCustomerId
    });
  } catch (error) {
    console.error('Get subscription status error:', error);
    res.status(500).json({ error: 'Failed to get subscription status' });
  }
});

// Stripe Webhook
app.post('/api/webhook/stripe', async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.log(`Webhook signature verification failed.`, err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object;
        const userId = session.metadata?.userId;

        if (userId) {
          const user = await User.findById(userId);
          if (user) {
            user.plan = 'pro';
            user.subscriptionStatus = 'active';
            await user.save();
          }
        }
        break;

      case 'invoice.payment_succeeded':
        // Handle successful payment
        const invoice = event.data.object;
        const customerId = invoice.customer;

        const user = await User.findOne({ stripeCustomerId: customerId });
        if (user) {
          user.subscriptionStatus = 'active';
          user.plan = 'pro';
          await user.save();
        }
        break;

      case 'invoice.payment_failed':
        // Handle failed payment
        const failedInvoice = event.data.object;
        const failedCustomerId = failedInvoice.customer;

        const failedUser = await User.findOne({ stripeCustomerId: failedCustomerId });
        if (failedUser) {
          failedUser.subscriptionStatus = 'past_due';
          await failedUser.save();
        }
        break;

      case 'customer.subscription.deleted':
        // Handle subscription cancellation
        const canceledSubscription = event.data.object;
        const canceledCustomerId = canceledSubscription.customer;

        const canceledUser = await User.findOne({ stripeCustomerId: canceledCustomerId });
        if (canceledUser) {
          canceledUser.plan = 'free';
          canceledUser.subscriptionStatus = null;
          canceledUser.subscriptionId = null;
          canceledUser.subscriptionEndDate = null;
          await canceledUser.save();
        }
        break;

      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    res.json({ received: true });
  } catch (error) {
    console.error('Webhook processing error:', error);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Server is running',
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);

  // Handle specific error types
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: 'Validation Error',
      message: err.message,
      details: err.errors
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      error: 'Invalid ID format',
      message: 'The provided ID is not valid'
    });
  }

  if (err.code === 11000) {
    return res.status(409).json({
      error: 'Duplicate Entry',
      message: 'This entry already exists'
    });
  }

  // Default error response
  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.stack : undefined
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.originalUrl} not found`
  });
});

// Start server
app.listen(PORT, () => {
  console.log('');
  console.log('='.repeat(50));
  console.log(`🚀 PFMaker Server is running!`);
  console.log('='.repeat(50));
  console.log(`📡 API Server: http://localhost:${PORT}`);
  console.log(`🌐 Frontend: ${CORS_ORIGIN}`);
  console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log('='.repeat(50));
  console.log('');
      console.log('📝 Available endpoints:');
      console.log('   GET  /api/health');
      console.log('   POST /api/auth/signup');
      console.log('   POST /api/auth/login');
      console.log('   POST /api/auth/admin-login');
      console.log('   GET  /api/auth/me');
      console.log('   POST /api/auth/logout');
      console.log('   GET  /api/user/profile');
      console.log('   PUT  /api/user/profile');
      console.log('   PUT  /api/user/change-password');
      console.log('   DELETE /api/user/account');
      console.log('   GET  /api/portfolios');
      console.log('   POST /api/portfolios');
      console.log('   PUT  /api/portfolios/:id');
      console.log('   DELETE /api/portfolios/:id');
      console.log('   GET  /api/portfolios/:id');
      console.log('   PUT  /api/portfolios/:id/domain');
      console.log('   GET  /api/portfolios/public/:identifier');
      console.log('   GET  /api/domain/check/:domain');
      console.log('   GET  /api/analytics/overview');
      console.log('   POST /api/upload');
      console.log('   POST /api/subscription/create-checkout-session');
      console.log('   POST /api/subscription/cancel');
      console.log('   GET  /api/subscription/status');
      console.log('   POST /api/webhook/stripe');
      console.log('');
});

