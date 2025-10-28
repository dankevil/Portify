#!/bin/bash

# MongoDB Setup Script for macOS/Linux
echo "🚀 Setting up MongoDB for PFMaker..."

# Check if MongoDB is already installed
if command -v mongod &> /dev/null; then
    echo "✅ MongoDB is already installed"
    echo "Starting MongoDB..."

    # Create data directory
    mkdir -p /tmp/mongodb-data

    # Start MongoDB
    mongod --dbpath /tmp/mongodb-data --logpath /tmp/mongodb.log --fork

    echo "✅ MongoDB started on localhost:27017"
    echo "You can now run 'pnpm dev' to start the application"
    exit 0
else
    echo "❌ MongoDB not found locally"
fi

# macOS with Homebrew
if [[ "$OSTYPE" == "darwin"* ]]; then
    echo ""
    echo "🍺 Installing MongoDB with Homebrew..."

    if command -v brew &> /dev/null; then
        brew tap mongodb/brew
        brew install mongodb-community

        echo "Starting MongoDB service..."
        brew services start mongodb-community

        echo "✅ MongoDB installed and started!"
        echo "You can now run 'pnpm dev' to start the application"
    else
        echo "❌ Homebrew not found. Please install Homebrew first:"
        echo "   /bin/bash -c \"$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)\""
    fi

# Linux
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    echo ""
    echo "🐧 Installing MongoDB on Linux..."

    # Ubuntu/Debian
    if command -v apt &> /dev/null; then
        wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
        echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
        sudo apt-get update
        sudo apt-get install -y mongodb-org

        sudo systemctl start mongod
        sudo systemctl enable mongod

        echo "✅ MongoDB installed and started!"
        echo "You can now run 'pnpm dev' to start the application"

    else
        echo "❌ Unsupported Linux distribution"
        echo "Please install MongoDB manually for your distribution"
    fi
fi

# Alternative: Docker
if command -v docker &> /dev/null; then
    echo ""
    echo "🐳 Alternative: Starting MongoDB with Docker..."
    docker run -d --name pfmaker-mongo -p 27017:27017 mongo:latest
    echo "✅ MongoDB started with Docker on localhost:27017"
else
    echo ""
    echo "🔄 Alternative: Use MongoDB Atlas (Cloud)"
    echo "1. Go to https://www.mongodb.com/cloud/atlas"
    echo "2. Create a free account"
    echo "3. Create a cluster"
    echo "4. Get your connection string"
    echo "5. Update server/.env with your connection string"
    echo "6. Run 'pnpm dev'"
fi

echo ""
echo "📝 Next steps:"
echo "1. Run: pnpm dev"
echo "2. Visit: http://localhost:5173/auth"
echo "3. Login with admin/admin123"
