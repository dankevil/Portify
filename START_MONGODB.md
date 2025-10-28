# 🚀 Starting MongoDB for PFMaker

Your database setup is complete! Now you just need to start MongoDB.

## Option 1: MongoDB Atlas (Cloud - RECOMMENDED for Windows) ⭐

**Best for:** Windows users, quick setup, no local installation

### Steps:
1. **Sign up for MongoDB Atlas** (FREE):
   - Visit: https://www.mongodb.com/cloud/atlas/register
   - Create a free account (no credit card required)

2. **Create a Free Cluster**:
   - Click "Build a Database"
   - Choose "FREE" tier (M0)
   - Select a region close to you
   - Click "Create Cluster"

3. **Setup Database Access**:
   - Go to "Database Access" in left menu
   - Click "Add New Database User"
   - Create username & password (save these!)
   - Set "Database User Privileges" to "Atlas Admin"

4. **Setup Network Access**:
   - Go to "Network Access" in left menu
   - Click "Add IP Address"
   - Click "Allow Access from Anywhere" (for development)
   - Click "Confirm"

5. **Get Connection String**:
   - Go to "Database" in left menu
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string (looks like):
     ```
     mongodb+srv://username:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
     ```

6. **Update Your .env File**:
   Open `server/.env` and replace the MONGODB_URI:
   ```
   MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/pfmaker?retryWrites=true&w=majority
   ```
   
   ⚠️ **Important**: 
   - Replace `YOUR_USERNAME` with your database username
   - Replace `YOUR_PASSWORD` with your database password
   - Replace `cluster0.xxxxx` with your actual cluster address
   - Keep `/pfmaker` at the end (this is your database name)

7. **Initialize Database**:
   ```bash
   pnpm init-db
   ```

8. **Start Your App**:
   ```bash
   pnpm dev
   ```

✅ **Done!** Your app is now connected to MongoDB Atlas!

---

## Option 2: Local MongoDB Installation

**Best for:** Users who prefer local development

### For Windows:

#### Method A: Using Installer (Easiest)

1. **Download MongoDB**:
   - Visit: https://www.mongodb.com/try/download/community
   - Version: 7.0 or later
   - Package: MSI installer

2. **Install MongoDB**:
   - Run the downloaded installer
   - Choose "Complete" installation
   - Check "Install MongoDB as a Service"
   - Check "Install MongoDB Compass" (optional GUI tool)

3. **Start MongoDB**:
   MongoDB should start automatically as a Windows service.
   
   To verify it's running:
   ```powershell
   # Check service status
   Get-Service -Name MongoDB
   ```

   If not running, start it:
   ```powershell
   # Start MongoDB service
   Start-Service -Name MongoDB
   ```

4. **Initialize Database**:
   ```bash
   pnpm init-db
   ```

5. **Start Your App**:
   ```bash
   pnpm dev
   ```

#### Method B: Using Chocolatey (Windows Package Manager)

If you have Chocolatey installed:
```powershell
# Install MongoDB
choco install mongodb

# Start MongoDB service
net start MongoDB
```

#### Method C: Manual Installation

1. **Download ZIP** from MongoDB website
2. **Extract** to `C:\Program Files\MongoDB\`
3. **Create Data Directory**:
   ```powershell
   mkdir C:\data\db
   ```
4. **Start MongoDB**:
   ```powershell
   cd "C:\Program Files\MongoDB\Server\7.0\bin"
   .\mongod.exe --dbpath="C:\data\db"
   ```
   Keep this terminal open while using the app.

---

## Option 3: Using Docker 🐳

**Best for:** Users with Docker installed

```bash
# Pull and run MongoDB
docker run -d \
  --name pfmaker-mongodb \
  -p 27017:27017 \
  -v pfmaker-data:/data/db \
  mongo:latest

# Check if running
docker ps

# Initialize database
pnpm init-db

# Start your app
pnpm dev
```

To stop MongoDB:
```bash
docker stop pfmaker-mongodb
```

To start again:
```bash
docker start pfmaker-mongodb
```

---

## Verify MongoDB is Running

Run this command to check database connection:
```bash
pnpm check-db
```

You should see:
```
✅ Database connection is healthy!
```

If it fails, see troubleshooting below.

---

## Troubleshooting

### "Connection Refused" Error

**Cause:** MongoDB is not running

**Solutions:**
1. **For MongoDB Atlas**: Check your connection string in `.env`
2. **For Local MongoDB**: Start the MongoDB service
3. **For Docker**: Make sure container is running: `docker ps`

### "Authentication Failed" Error

**Cause:** Wrong credentials

**Solutions:**
- Check username and password in your connection string
- For Atlas: Verify credentials in MongoDB Atlas dashboard
- For Local: Default installation has no authentication (use `mongodb://localhost:27017/pfmaker`)

### "Network Error" / "IP Not Whitelisted" (Atlas)

**Cause:** Your IP is not allowed to connect

**Solutions:**
1. Go to MongoDB Atlas dashboard
2. Click "Network Access"
3. Add your current IP or allow all IPs (0.0.0.0/0)

### Port 27017 Already in Use

**Cause:** Another MongoDB instance is running

**Solutions:**
```powershell
# Find what's using port 27017
netstat -ano | findstr :27017

# Stop the process using the PID from above
taskkill /PID <PID> /F
```

---

## Quick Start Commands Reference

```bash
# Check if MongoDB is connected
pnpm check-db

# Initialize database (first time setup)
pnpm init-db

# Reset database (WARNING: Deletes all data!)
pnpm reset-db

# Start both frontend and backend
pnpm dev

# Start backend only
cd server
pnpm dev

# Start frontend only
pnpm dev:frontend
```

---

## Default Login Credentials

Once MongoDB is running and initialized:

### Admin Access:
- **Admin ID**: `admin`
- **Password**: `admin123`

### Demo User:
- **Email**: `john.doe@example.com`
- **Password**: `password123`

---

## Next Steps

1. ✅ Choose MongoDB option (Atlas, Local, or Docker)
2. ✅ Start MongoDB
3. ✅ Run `pnpm init-db` to initialize database
4. ✅ Run `pnpm dev` to start the application
5. ✅ Open http://localhost:5173 in your browser
6. ✅ Login with default credentials

---

## Need Help?

- **MongoDB Atlas Docs**: https://docs.atlas.mongodb.com/
- **MongoDB Installation**: https://docs.mongodb.com/manual/installation/
- **Docker MongoDB**: https://hub.docker.com/_/mongo

For more details, see `server/DATABASE.md`

