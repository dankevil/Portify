import { User } from '../models/User.js';
import { Portfolio } from '../models/Portfolio.js';

/**
 * Create indexes for all models to optimize database queries
 */
export async function createIndexes() {
  try {
    console.log('🔧 Creating database indexes...');

    // User indexes
    await User.collection.createIndex({ email: 1 }, { unique: true });
    await User.collection.createIndex({ userRole: 1 });
    await User.collection.createIndex({ status: 1 });
    await User.collection.createIndex({ plan: 1 });
    await User.collection.createIndex({ createdAt: -1 });
    await User.collection.createIndex({ lastActive: -1 });
    
    // Compound indexes for user queries
    await User.collection.createIndex({ userRole: 1, status: 1 });
    await User.collection.createIndex({ plan: 1, status: 1 });

    console.log('✅ User indexes created');

    // Portfolio indexes
    await Portfolio.collection.createIndex({ userId: 1 });
    await Portfolio.collection.createIndex({ status: 1 });
    await Portfolio.collection.createIndex({ template: 1 });
    await Portfolio.collection.createIndex({ views: -1 });
    await Portfolio.collection.createIndex({ createdAt: -1 });
    await Portfolio.collection.createIndex({ updatedAt: -1 });
    
    // Compound indexes for portfolio queries
    await Portfolio.collection.createIndex({ userId: 1, status: 1 });
    await Portfolio.collection.createIndex({ userId: 1, createdAt: -1 });
    await Portfolio.collection.createIndex({ status: 1, views: -1 });
    await Portfolio.collection.createIndex({ template: 1, status: 1 });

    // Text index for portfolio search (if needed in future)
    await Portfolio.collection.createIndex({ 
      title: 'text', 
      'content.sections.heading': 'text',
      'content.sections.description': 'text'
    });

    console.log('✅ Portfolio indexes created');
    console.log('✅ All database indexes created successfully!');

    return true;
  } catch (error) {
    console.error('❌ Error creating indexes:', error);
    throw error;
  }
}

/**
 * List all indexes for debugging
 */
export async function listIndexes() {
  try {
    console.log('📋 Listing all database indexes...');
    
    const userIndexes = await User.collection.getIndexes();
    console.log('\n👤 User Collection Indexes:');
    console.log(JSON.stringify(userIndexes, null, 2));

    const portfolioIndexes = await Portfolio.collection.getIndexes();
    console.log('\n📁 Portfolio Collection Indexes:');
    console.log(JSON.stringify(portfolioIndexes, null, 2));

    return { userIndexes, portfolioIndexes };
  } catch (error) {
    console.error('❌ Error listing indexes:', error);
    throw error;
  }
}

/**
 * Drop all indexes (for testing/reset purposes)
 */
export async function dropIndexes() {
  try {
    console.log('🗑️  Dropping all custom indexes...');
    
    await User.collection.dropIndexes();
    await Portfolio.collection.dropIndexes();
    
    console.log('✅ All custom indexes dropped');
    return true;
  } catch (error) {
    console.error('❌ Error dropping indexes:', error);
    throw error;
  }
}

export default {
  createIndexes,
  listIndexes,
  dropIndexes
};

