# PFMaker - Database Documentation

## Overview
PFMaker uses MongoDB as its primary database with Mongoose ODM for data modeling and validation.

## Database Configuration

### Connection String
The application supports both local MongoDB and MongoDB Atlas (cloud):

**Local MongoDB:**
```
MONGODB_URI=mongodb://localhost:27017/pfmaker
```

**MongoDB Atlas (Cloud):**
```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/pfmaker?retryWrites=true&w=majority
```

### Configuration Options
- **Max Pool Size:** 10 connections
- **Min Pool Size:** 5 connections
- **Server Selection Timeout:** 5 seconds
- **Socket Timeout:** 45 seconds
- **Retry Writes:** Enabled

## Database Schema

### Collections

#### 1. Users Collection (`users`)

**Purpose:** Store user account information and authentication data

**Schema:**
```javascript
{
  _id: ObjectId,
  email: String (unique, required, validated),
  password: String (hashed, required, min 6 chars),
  userName: String (required, 2-50 chars),
  userRole: String (enum: 'USER', 'ADMIN', default: 'USER'),
  status: String (enum: 'active', 'inactive', 'suspended', default: 'active'),
  plan: String (enum: 'free', 'pro', 'enterprise', default: 'free'),
  profilePicture: String,
  bio: String (max 500 chars),
  createdAt: Date (auto),
  updatedAt: Date (auto),
  lastActive: Date (auto)
}
```

**Indexes:**
- `{ email: 1 }` - Unique index for email lookup
- `{ userRole: 1, status: 1 }` - Compound index for admin queries
- `{ createdAt: -1 }` - Index for sorting by registration date

**Features:**
- Email validation with regex
- Password hashing with bcrypt
- Automatic lastActive timestamp update
- Password excluded from JSON responses
- Instance method: `toPublicJSON()`

#### 2. Portfolios Collection (`portfolios`)

**Purpose:** Store portfolio data, templates, and content

**Schema:**
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: 'User', required, indexed),
  title: String (required, 3-100 chars),
  template: String (enum: 'modern', 'minimal', 'creative', default: 'modern'),
  status: String (enum: 'draft', 'published', 'archived', default: 'draft'),
  domain: String (unique, sparse, lowercase, alphanumeric + hyphens),
  views: Number (default: 0, min: 0),
  likes: Number (default: 0, min: 0),
  content: Mixed (flexible portfolio content),
  seo: {
    title: String (max 60 chars),
    description: String (max 160 chars),
    keywords: [String]
  },
  analytics: {
    totalViews: Number,
    uniqueVisitors: Number,
    lastViewedAt: Date
  },
  createdAt: Date (auto, immutable),
  updatedAt: Date (auto),
  publishedAt: Date (set when published)
}
```

**Indexes:**
- `{ userId: 1, status: 1 }` - User's portfolios by status
- `{ userId: 1, createdAt: -1 }` - User's portfolios sorted by date
- `{ status: 1, views: -1 }` - Popular published portfolios
- `{ template: 1, status: 1 }` - Portfolios by template
- `{ domain: 1 }` - Unique sparse index for custom domains
- **Text Index:** `{ title: 'text', 'content.sections.heading': 'text', 'content.sections.description': 'text' }` - Full-text search

**Instance Methods:**
- `incrementViews()` - Increment view counter and analytics
- `incrementLikes()` - Increment like counter

**Static Methods:**
- `findPublished()` - Find all published portfolios sorted by views
- `findByUserId(userId)` - Find all portfolios for a user

## Database Scripts

### 1. Initialize Database
Creates indexes and seeds initial data:
```bash
pnpm init-db
```

**What it does:**
- Connects to MongoDB with retry logic
- Creates all database indexes
- Seeds admin user and demo data
- Displays database statistics

### 2. Check Database Health
Verifies database connection and displays status:
```bash
pnpm check-db
```

**What it does:**
- Tests MongoDB connection
- Shows database statistics
- Displays collection counts
- Lists all indexes

### 3. Reset Database
⚠️ **WARNING:** Deletes all data and reseeds:
```bash
pnpm reset-db
```

**What it does:**
- Prompts for confirmation
- Drops all collections
- Recreates indexes
- Reseeds with initial data

## Seeded Data

### Admin User
- **Email:** admin@portify.ai
- **Admin ID:** admin
- **Password:** admin123
- **Role:** ADMIN
- **Plan:** enterprise

### Demo Users

#### User 1
- **Email:** john.doe@example.com
- **Password:** password123
- **Name:** John Doe
- **Plan:** pro

#### User 2
- **Email:** jane.smith@example.com
- **Password:** password123
- **Name:** Jane Smith
- **Plan:** free

#### User 3
- **Email:** mike.wilson@example.com
- **Password:** password123
- **Name:** Mike Wilson
- **Plan:** pro

### Sample Portfolios
- 3 sample portfolios with different templates
- Various status levels (published, draft)
- Sample content and view counts

## Connection Management

### Retry Logic
The database connection includes automatic retry logic:
- Maximum 5 retry attempts
- Exponential backoff (1s, 2s, 4s, 8s, 10s)
- Graceful error handling

### Event Listeners
- `connected` - Logs successful connection
- `error` - Logs connection errors
- `disconnected` - Logs disconnection
- `SIGINT` - Graceful shutdown handler

### Health Checks
Use the `isConnected()` function to check connection status:
```javascript
import { isConnected } from './config/database.js';

if (isConnected()) {
  console.log('Database is connected');
}
```

## Performance Optimization

### Indexes
All critical queries are covered by indexes:
- Email lookups (unique)
- User role and status queries
- Portfolio user lookups
- Published portfolio searches
- Full-text search on portfolio content

### Connection Pooling
- Min pool size: 5 connections
- Max pool size: 10 connections
- Optimized for typical workload

### Query Optimization
- Use projection to limit returned fields
- Leverage indexes for sorting
- Use lean() for read-only queries
- Implement pagination for large datasets

## Best Practices

### 1. Always Use Indexes
```javascript
// Good - uses index
User.findOne({ email: 'user@example.com' });

// Good - uses compound index
User.find({ userRole: 'ADMIN', status: 'active' });
```

### 2. Validate Data
Use Mongoose validation for data integrity:
```javascript
// Validation is automatic with schema
const user = new User({
  email: 'invalid-email' // Will fail validation
});
```

### 3. Handle Errors
```javascript
try {
  await user.save();
} catch (error) {
  if (error.code === 11000) {
    console.error('Duplicate key error');
  }
}
```

### 4. Use Transactions for Multi-Document Operations
```javascript
const session = await mongoose.startSession();
session.startTransaction();
try {
  await User.updateOne({ _id: userId }, update, { session });
  await Portfolio.updateMany({ userId }, update, { session });
  await session.commitTransaction();
} catch (error) {
  await session.abortTransaction();
  throw error;
} finally {
  session.endSession();
}
```

## Troubleshooting

### Connection Issues

**Problem:** Cannot connect to MongoDB
**Solutions:**
1. Check if MongoDB is running: `mongod`
2. Verify MONGODB_URI in `.env`
3. For Atlas, check IP whitelist
4. Check firewall settings

**Problem:** Slow queries
**Solutions:**
1. Run `pnpm check-db` to verify indexes
2. Use `explain()` to analyze queries
3. Consider adding more indexes
4. Implement caching for frequent queries

**Problem:** Duplicate key errors
**Solutions:**
1. Check unique indexes
2. Handle errors gracefully
3. Validate data before insertion

## Monitoring

### Database Statistics
Get real-time stats:
```javascript
import { getDatabaseStats } from './config/database.js';
const stats = await getDatabaseStats();
```

### Collection Metrics
Monitor collection sizes and document counts through the check-db script.

## Security

### Password Security
- Passwords hashed with bcrypt (10 rounds)
- Never stored in plain text
- Automatically excluded from JSON responses

### Connection Security
- Use MongoDB Atlas for production
- Enable authentication
- Use SSL/TLS connections
- Implement IP whitelisting

### Data Validation
- Schema validation at database level
- Input sanitization
- Email validation
- Domain name validation

## Migration Guide

### Adding New Fields
1. Update schema in model file
2. Add default values for existing documents
3. Create migration script if needed
4. Update API endpoints

### Adding New Collections
1. Create model in `server/models/`
2. Add indexes in `server/config/indexes.js`
3. Update seed script if needed
4. Add API routes

## API Integration

All database operations are exposed through REST API endpoints documented in the main README.md.

## Backup & Recovery

### Manual Backup
```bash
mongodump --uri="mongodb://localhost:27017/pfmaker" --out=./backup
```

### Restore
```bash
mongorestore --uri="mongodb://localhost:27017/pfmaker" ./backup/pfmaker
```

### Automated Backups
For production, use MongoDB Atlas automated backups or implement a cron job with mongodump.

---

**Last Updated:** 2024
**Database Version:** MongoDB 6.0+
**Mongoose Version:** 8.0+

