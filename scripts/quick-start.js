#!/usr/bin/env node

console.log('⚡ MongoDB Atlas Setup (5 minutes)');
console.log('===================================');
console.log('');

console.log('📋 Step-by-step guide to get MongoDB running:');
console.log('');

console.log('1️⃣  Go to: https://cloud.mongodb.com');
console.log('   - Click "Sign up" (free account)');
console.log('   - Choose "Sign up with Google" for fastest setup');
console.log('');

console.log('2️⃣  Create a project:');
console.log('   - Click "New Project"');
console.log('   - Name it "pfmaker"');
console.log('   - Click "Next" → "Create Project"');
console.log('');

console.log('3️⃣  Build your cluster:');
console.log('   - Click "Build a Cluster"');
console.log('   - Choose "FREE" tier');
console.log('   - Choose any cloud provider (AWS, Google, Azure)');
console.log('   - Choose any region (default is fine)');
console.log('   - Click "Create Cluster"');
console.log('   - Wait 5-10 minutes for cluster to be ready');
console.log('');

console.log('4️⃣  Set up network access:');
console.log('   - Go to "Network Access" (left sidebar)');
console.log('   - Click "Add IP Address"');
console.log('   - Click "Allow Access from Anywhere"');
console.log('   - Click "Confirm"');
console.log('');

console.log('5️⃣  Create database user:');
console.log('   - Go to "Database Access" (left sidebar)');
console.log('   - Click "Add New Database User"');
console.log('   - Choose "Password" authentication');
console.log('   - Username: pfmaker');
console.log('   - Password: pfmaker123');
console.log('   - Built-in Role: "Read and write to any database"');
console.log('   - Click "Add User"');
console.log('');

console.log('6️⃣  Get connection string:');
console.log('   - Go to "Clusters" (left sidebar)');
console.log('   - Click "Connect" button on your cluster');
console.log('   - Click "Connect your application"');
console.log('   - Choose "Node.js" and version "3.6 or later"');
console.log('   - Copy the connection string');
console.log('');

console.log('7️⃣  Update server/.env:');
console.log('   - Open server/.env file');
console.log('   - Replace the MONGODB_URI line with your connection string');
console.log('   - Change <password> to: pfmaker123');
console.log('   - Change <database> to: pfmaker');
console.log('');

console.log('🎯 Example connection string in server/.env:');
console.log('   MONGODB_URI=mongodb+srv://pfmaker:pfmaker123@cluster0.xxxxx.mongodb.net/pfmaker?retryWrites=true&w=majority');
console.log('');

console.log('🚀 Finally, run:');
console.log('   pnpm dev');
console.log('');

console.log('Then visit: http://localhost:5173/auth');
console.log('');

console.log('🔑 Login credentials:');
console.log('   Admin: admin / admin123');
console.log('   User: john.doe@example.com / password123');
console.log('');

console.log('⏱️  Total time: ~5-10 minutes');
console.log('💰 Cost: FREE (MongoDB Atlas free tier)');
console.log('');
