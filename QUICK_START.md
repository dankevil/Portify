# 🚀 Quick Start Guide

## Start Everything in One Command

```bash
pnpm dev
```

That's it! This single command starts both frontend and backend with colored logs.

## What You'll See

```
frontend | VITE v5.x.x  ready in XXX ms
frontend | ➜  Local:   http://localhost:5173/
backend  | 🚀 Server running on http://localhost:5000
backend  | ✅ Connected to MongoDB
```

Logs are color-coded:
- 🔵 **Blue** = Frontend (Vite)
- 🟢 **Green** = Backend (Express)

## Prerequisites

1. **MongoDB** must be running:
   ```bash
   # Option 1: Docker
   docker run -d -p 27017:27017 mongo
   
   # Option 2: Local MongoDB
   mongod
   
   # Option 3: MongoDB Atlas (cloud)
   # Update server/.env with your connection string
   ```

2. **Install dependencies** (first time only):
   ```bash
   pnpm install
   ```

## Access the App

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000
- **Auth Page**: http://localhost:5173/auth

## Login Credentials

### Admin
- Admin ID: `admin`
- Password: `admin123`

### Demo User
- Email: `john.doe@example.com`
- Password: `password123`

## Individual Commands

If you want to run servers separately:

```bash
# Frontend only
pnpm dev:frontend

# Backend only  
pnpm dev:backend
```

## Troubleshooting

**Port 5000 or 5173 already in use?**
- Kill the process using the port
- Or change the port in `server/.env` and `vite.config.ts`

**MongoDB connection error?**
- Make sure MongoDB is running
- Check `server/.env` has correct `MONGODB_URI`
- Try restarting MongoDB service

**CORS errors?**
- Backend CORS is configured for localhost
- Make sure backend is running on port 5000

**Still having issues?**
- Check the full README.md for detailed setup instructions

