import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/pfmaker';
const MAX_POOL_SIZE = parseInt(process.env.MAX_POOL_SIZE) || 10;
const MIN_POOL_SIZE = parseInt(process.env.MIN_POOL_SIZE) || 5;

// MongoDB connection options
const options = {
  maxPoolSize: MAX_POOL_SIZE,
  minPoolSize: MIN_POOL_SIZE,
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
  family: 4, // Use IPv4, skip trying IPv6
  retryWrites: true,
  w: 'majority'
};

// Connection with retry logic
export async function connectDatabase(retries = 5) {
  let currentRetry = 0;

  while (currentRetry < retries) {
    try {
      console.log(`🔄 Attempting to connect to MongoDB... (Attempt ${currentRetry + 1}/${retries})`);
      
      await mongoose.connect(MONGODB_URI, options);
      
      console.log('✅ Connected to MongoDB successfully!');
      console.log(`📊 Database: ${mongoose.connection.name}`);
      console.log(`🌐 Host: ${mongoose.connection.host}`);
      
      // Set up connection event listeners
      setupConnectionListeners();
      
      return mongoose.connection;
    } catch (error) {
      currentRetry++;
      console.error(`❌ MongoDB connection error (Attempt ${currentRetry}/${retries}):`, error.message);
      
      if (currentRetry >= retries) {
        console.error('❌ Failed to connect to MongoDB after maximum retries');
        throw error;
      }
      
      // Wait before retrying (exponential backoff)
      const waitTime = Math.min(1000 * Math.pow(2, currentRetry), 10000);
      console.log(`⏳ Retrying in ${waitTime / 1000} seconds...`);
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
  }
}

// Setup connection event listeners
function setupConnectionListeners() {
  const db = mongoose.connection;

  db.on('connected', () => {
    console.log('✅ Mongoose connected to MongoDB');
  });

  db.on('error', (err) => {
    console.error('❌ Mongoose connection error:', err);
  });

  db.on('disconnected', () => {
    console.log('⚠️  Mongoose disconnected from MongoDB');
  });

  // Graceful shutdown
  process.on('SIGINT', async () => {
    await db.close();
    console.log('🛑 Mongoose connection closed due to application termination');
    process.exit(0);
  });
}

// Disconnect from database
export async function disconnectDatabase() {
  try {
    await mongoose.connection.close();
    console.log('✅ MongoDB connection closed');
  } catch (error) {
    console.error('❌ Error closing MongoDB connection:', error);
    throw error;
  }
}

// Check database connection health
export function isConnected() {
  return mongoose.connection.readyState === 1;
}

// Get database stats
export async function getDatabaseStats() {
  try {
    const stats = await mongoose.connection.db.stats();
    return {
      database: mongoose.connection.name,
      collections: stats.collections,
      dataSize: stats.dataSize,
      indexes: stats.indexes,
      storageSize: stats.storageSize,
      ok: stats.ok
    };
  } catch (error) {
    console.error('❌ Error getting database stats:', error);
    throw error;
  }
}

export default {
  connectDatabase,
  disconnectDatabase,
  isConnected,
  getDatabaseStats
};

