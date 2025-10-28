import bcrypt from 'bcryptjs';
import { User } from './models/User.js';
import { Portfolio } from './models/Portfolio.js';

export async function seedDatabase() {
  try {
    // Check if admin exists
    const adminExists = await User.findOne({ userRole: 'ADMIN' });
    
    if (!adminExists) {
      console.log('🌱 Seeding database...');
      
      // Create admin user
      const adminPassword = await bcrypt.hash('admin123', 10);
      const admin = new User({
        email: 'admin@portify.ai',
        password: adminPassword,
        userName: 'Admin',
        userRole: 'ADMIN',
        status: 'active',
        plan: 'enterprise'
      });
      await admin.save();
      console.log('✅ Admin user created');

      // Create sample users
      const sampleUsers = [
        {
          email: 'john.doe@example.com',
          password: await bcrypt.hash('password123', 10),
          userName: 'John Doe',
          userRole: 'USER',
          status: 'active',
          plan: 'pro'
        },
        {
          email: 'jane.smith@example.com',
          password: await bcrypt.hash('password123', 10),
          userName: 'Jane Smith',
          userRole: 'USER',
          status: 'active',
          plan: 'free'
        },
        {
          email: 'mike.wilson@example.com',
          password: await bcrypt.hash('password123', 10),
          userName: 'Mike Wilson',
          userRole: 'USER',
          status: 'active',
          plan: 'pro'
        }
      ];

      const createdUsers = await User.insertMany(sampleUsers);
      console.log('✅ Sample users created');

      // Create sample portfolios
      const samplePortfolios = [
        {
          userId: createdUsers[0]._id,
          title: 'Software Developer Portfolio',
          template: 'modern',
          status: 'published',
          views: 152,
          content: {
            sections: [
              {
                type: 'hero',
                heading: 'John Doe',
                subheading: 'Full Stack Developer',
                description: 'Passionate about building amazing web applications'
              }
            ]
          }
        },
        {
          userId: createdUsers[1]._id,
          title: 'Designer Portfolio',
          template: 'creative',
          status: 'published',
          views: 89,
          content: {
            sections: [
              {
                type: 'hero',
                heading: 'Jane Smith',
                subheading: 'UI/UX Designer',
                description: 'Creating beautiful digital experiences'
              }
            ]
          }
        },
        {
          userId: createdUsers[2]._id,
          title: 'Data Scientist Portfolio',
          template: 'minimal',
          status: 'draft',
          views: 0,
          content: {
            sections: [
              {
                type: 'hero',
                heading: 'Mike Wilson',
                subheading: 'Data Scientist',
                description: 'Turning data into insights'
              }
            ]
          }
        }
      ];

      await Portfolio.insertMany(samplePortfolios);
      console.log('✅ Sample portfolios created');
      
      console.log('🌱 Database seeding completed!');
    } else {
      console.log('ℹ️  Database already seeded');
    }
  } catch (error) {
    console.error('❌ Seeding error:', error);
  }
}

