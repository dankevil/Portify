#!/usr/bin/env node

/**
 * Database Health Check Script
 * Checks database connection and displays current status
 */

import { connectDatabase, disconnectDatabase, getDatabaseStats, isConnected } from '../config/database.js';
import { User } from '../models/User.js';
import { Portfolio } from '../models/Portfolio.js';

async function checkDatabase() {
  console.log('🔍 PFMaker Database Health Check');
  console.log('=================================\n');

  try {
    // Connect to database
    console.log('📡 Checking MongoDB connection...');
    await connectDatabase();
    
    if (isConnected()) {
      console.log('✅ Database connection is healthy!\n');
    } else {
      console.log('❌ Database connection issue detected!\n');
      return;
    }

    // Get database statistics
    console.log('📊 Database Statistics:');
    const stats = await getDatabaseStats();
    console.log(`   Database: ${stats.database}`);
    console.log(`   Collections: ${stats.collections}`);
    console.log(`   Indexes: ${stats.indexes}`);
    console.log(`   Data Size: ${(stats.dataSize / 1024).toFixed(2)} KB`);
    console.log(`   Storage Size: ${(stats.storageSize / 1024).toFixed(2)} KB`);
    console.log('');

    // Count documents
    console.log('📈 Collection Statistics:');
    const userCount = await User.countDocuments();
    const adminCount = await User.countDocuments({ userRole: 'ADMIN' });
    const activeUserCount = await User.countDocuments({ status: 'active' });
    const portfolioCount = await Portfolio.countDocuments();
    const publishedPortfolios = await Portfolio.countDocuments({ status: 'published' });
    
    console.log(`   Users: ${userCount} (${activeUserCount} active, ${adminCount} admin)`);
    console.log(`   Portfolios: ${portfolioCount} (${publishedPortfolios} published)`);
    console.log('');

    // Check indexes
    console.log('🔧 Indexes Status:');
    const userIndexes = await User.collection.getIndexes();
    const portfolioIndexes = await Portfolio.collection.getIndexes();
    console.log(`   User indexes: ${Object.keys(userIndexes).length}`);
    console.log(`   Portfolio indexes: ${Object.keys(portfolioIndexes).length}`);
    console.log('');

    console.log('✅ Database health check completed!');
    console.log('');

  } catch (error) {
    console.error('❌ Database health check failed:', error.message);
    console.log('');
    console.log('💡 Troubleshooting tips:');
    console.log('   1. Make sure MongoDB is running');
    console.log('   2. Check your MONGODB_URI in server/.env');
    console.log('   3. For MongoDB Atlas, ensure your IP is whitelisted');
    console.log('   4. Run: pnpm setup-db for setup instructions');
    console.log('');
    process.exit(1);
  } finally {
    await disconnectDatabase();
  }
}

// Run health check
checkDatabase();

