#!/usr/bin/env node

/**
 * Database Reset Script
 * WARNING: This will delete all data and reseed the database
 */

import readline from 'readline';
import { connectDatabase, disconnectDatabase } from '../config/database.js';
import { User } from '../models/User.js';
import { Portfolio } from '../models/Portfolio.js';
import { createIndexes } from '../config/indexes.js';
import { seedDatabase } from '../seed.js';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function resetDatabase() {
  console.log('⚠️  PFMaker Database Reset');
  console.log('=========================\n');
  console.log('⚠️  WARNING: This will DELETE ALL DATA in your database!\n');

  try {
    // Confirm with user
    const answer = await question('Are you sure you want to continue? (yes/no): ');
    
    if (answer.toLowerCase() !== 'yes') {
      console.log('❌ Database reset cancelled');
      rl.close();
      return;
    }

    console.log('\n🔄 Starting database reset...\n');

    // Connect to database
    await connectDatabase();

    // Drop all collections
    console.log('🗑️  Dropping all collections...');
    await User.collection.drop().catch(() => console.log('   User collection does not exist'));
    await Portfolio.collection.drop().catch(() => console.log('   Portfolio collection does not exist'));
    console.log('✅ Collections dropped\n');

    // Recreate indexes
    console.log('🔧 Creating indexes...');
    await createIndexes();
    console.log('');

    // Seed database
    console.log('🌱 Seeding database...');
    await seedDatabase();
    console.log('');

    console.log('✅ Database reset completed successfully!\n');
    console.log('📝 Default credentials:');
    console.log('   Admin: admin / admin123');
    console.log('   Demo User: john.doe@example.com / password123\n');

  } catch (error) {
    console.error('❌ Database reset failed:', error);
    process.exit(1);
  } finally {
    rl.close();
    await disconnectDatabase();
  }
}

// Run reset
resetDatabase();

