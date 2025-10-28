# ⚡ Quick Start - Get Database Running in 2 Minutes

## The Fastest Way (MongoDB Atlas - No Installation Needed)

### Step 1: Get MongoDB Atlas (30 seconds)
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up with Google/GitHub (or email)
3. Click "Create Free Cluster"
4. Wait for cluster to be created (1-2 minutes)

### Step 2: Setup Access (30 seconds)
1. Click "Database Access" → "Add New Database User"
   - Username: `pfmaker`
   - Password: `pfmaker123` (or create your own)
   - Role: "Atlas Admin"
   
2. Click "Network Access" → "Add IP Address"
   - Click "Allow Access from Anywhere"
   - Confirm

### Step 3: Get Connection String (30 seconds)
1. Click "Database" → "Connect"
2. Choose "Connect your application"
3. Copy the connection string
4. It looks like:
   ```
   mongodb+srv://pfmaker:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 4: Update Your Project (30 seconds)
1. Open `server/.env`
2. Replace the MONGODB_URI line:
   ```
   MONGODB_URI=mongodb+srv://pfmaker:pfmaker123@cluster0.xxxxx.mongodb.net/pfmaker?retryWrites=true&w=majority
   ```
   (Replace with YOUR connection string and add `/pfmaker` before the `?`)

### Step 5: Start Your App (30 seconds)
```bash
# Initialize database
pnpm init-db

# Start the app
pnpm dev
```

### Step 6: Open Your App
- Open: http://localhost:5173
- Login: `admin` / `admin123`

**DONE! ✅**

---

## Alternative: Local MongoDB (If You Want)

### Windows:
```powershell
# Run PowerShell as Administrator
Start-Service MongoDB

# Initialize database
pnpm init-db

# Start app
pnpm dev
```

### Docker:
```bash
docker run -d --name pfmaker-mongodb -p 27017:27017 mongo
pnpm init-db
pnpm dev
```

---

## Verify It's Working

Run this command:
```bash
pnpm check-db
```

You should see:
```
✅ Database connection is healthy!
```

---

## Default Login Credentials

- **Admin**: admin / admin123
- **Demo User**: john.doe@example.com / password123

---

## That's It!

For more details, see:
- `DATABASE_SETUP_COMPLETE.md` - Full setup details
- `START_MONGODB.md` - All MongoDB options
- `DATABASE.md` - Complete database docs

