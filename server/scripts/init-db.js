#!/usr/bin/env node

/**
 * Database Initialization Script
 * This script initializes the database with proper structure, indexes, and seed data
 */

import { connectDatabase, disconnectDatabase, getDatabaseStats } from '../config/database.js';
import { createIndexes, listIndexes } from '../config/indexes.js';
import { seedDatabase } from '../seed.js';

async function initializeDatabase() {
  console.log('🚀 PFMaker Database Initialization');
  console.log('==================================\n');

  try {
    // Step 1: Connect to MongoDB
    console.log('📡 Step 1: Connecting to MongoDB...');
    await connectDatabase();
    console.log('');

    // Step 2: Create indexes
    console.log('📊 Step 2: Creating database indexes...');
    await createIndexes();
    console.log('');

    // Step 3: Seed database
    console.log('🌱 Step 3: Seeding database with initial data...');
    await seedDatabase();
    console.log('');

    // Step 4: Verify database setup
    console.log('✅ Step 4: Verifying database setup...');
    const stats = await getDatabaseStats();
    console.log('');
    console.log('📈 Database Statistics:');
    console.log(`   Database Name: ${stats.database}`);
    console.log(`   Collections: ${stats.collections}`);
    console.log(`   Indexes: ${stats.indexes}`);
    console.log(`   Data Size: ${(stats.dataSize / 1024).toFixed(2)} KB`);
    console.log(`   Storage Size: ${(stats.storageSize / 1024).toFixed(2)} KB`);
    console.log('');

    // Step 5: List all indexes
    console.log('📋 Step 5: Database Indexes:');
    await listIndexes();
    console.log('');

    console.log('✅ Database initialization completed successfully!');
    console.log('');
    console.log('🎉 You can now start the server with: pnpm dev');
    console.log('');
    console.log('📝 Default credentials:');
    console.log('   Admin: admin / admin123');
    console.log('   Demo User: john.doe@example.com / password123');
    console.log('');

  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    process.exit(1);
  } finally {
    await disconnectDatabase();
  }
}

// Run initialization
initializeDatabase();

