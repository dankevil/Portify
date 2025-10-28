#!/usr/bin/env node

console.log('🚀 PFMaker Database Setup');
console.log('=========================');
console.log('');

console.log('📋 This script will help you set up MongoDB for PFMaker');
console.log('');

console.log('🔧 Choose your MongoDB setup option:');
console.log('');
console.log('1. 🌐 MongoDB Atlas (Cloud - RECOMMENDED for Windows)');
console.log('   - Free tier available');
console.log('   - No local installation needed');
console.log('   - Works on all platforms');
console.log('');
console.log('2. 💻 Local MongoDB Installation');
console.log('   - Download from: https://www.mongodb.com/try/download/community');
console.log('   - Install and start MongoDB locally');
console.log('');
console.log('3. 🐳 Docker (if you have Docker installed)');
console.log('   - Run: docker run -d -p 27017:27017 mongo');
console.log('');

console.log('📝 Next steps:');
console.log('');
console.log('1. Choose option 1 (MongoDB Atlas) for easiest setup');
console.log('2. Update server/.env with your connection string');
console.log('3. Run: pnpm dev');
console.log('');

console.log('🔑 Default login credentials:');
console.log('   Admin ID: admin');
console.log('   Password: admin123');
console.log('');
console.log('   Demo User: john.doe@example.com');
console.log('   Password: password123');
console.log('');

console.log('📖 For detailed instructions, see: README.md');
console.log('🚀 Quick start guide: QUICK_START.md');
