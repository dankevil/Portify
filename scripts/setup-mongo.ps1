# MongoDB Setup Script for Windows
Write-Host "🚀 Setting up MongoDB for PFMaker..." -ForegroundColor Green

# Check if MongoDB is already installed
try {
    $mongoVersion = mongod --version 2>$null
    Write-Host "✅ MongoDB is already installed" -ForegroundColor Green
    Write-Host "Starting MongoDB..." -ForegroundColor Yellow

    # Start MongoDB service
    Start-Process -FilePath "mongod" -ArgumentList "--dbpath", "$env:TEMP\mongodb-data", "--logpath", "$env:TEMP\mongodb.log" -NoNewWindow

    Write-Host "✅ MongoDB started on localhost:27017" -ForegroundColor Green
    Write-Host "You can now run 'pnpm dev' to start the application" -ForegroundColor Cyan
    exit 0
} catch {
    Write-Host "❌ MongoDB not found locally" -ForegroundColor Red
}

# Option 1: Install MongoDB Community Edition
Write-Host "`n📦 Installing MongoDB Community Edition..." -ForegroundColor Yellow

try {
    # Download MongoDB installer
    $installerUrl = "https://fastdl.mongodb.org/windows/mongodb-windows-x86_64-7.0.2-signed.msi"
    $installerPath = "$env:TEMP\mongodb-installer.msi"

    Write-Host "Downloading MongoDB installer..." -ForegroundColor Yellow
    Invoke-WebRequest -Uri $installerUrl -OutFile $installerPath

    Write-Host "Installing MongoDB..." -ForegroundColor Yellow
    Start-Process -FilePath "msiexec.exe" -ArgumentList "/i", $installerPath, "/quiet", "/norestart" -Wait

    # Add MongoDB to PATH (requires restart or manual PATH update)
    Write-Host "✅ MongoDB installed successfully!" -ForegroundColor Green
    Write-Host "⚠️  Please restart your terminal and run this script again to start MongoDB" -ForegroundColor Yellow

} catch {
    Write-Host "❌ Failed to install MongoDB automatically" -ForegroundColor Red
    Write-Host "`n🔄 Alternative: Use MongoDB Atlas (Cloud)" -ForegroundColor Cyan
    Write-Host "1. Go to https://www.mongodb.com/cloud/atlas" -ForegroundColor White
    Write-Host "2. Create a free account" -ForegroundColor White
    Write-Host "3. Create a cluster" -ForegroundColor White
    Write-Host "4. Get your connection string" -ForegroundColor White
    Write-Host "5. Update server/.env with your connection string" -ForegroundColor White
    Write-Host "6. Run 'pnpm dev'" -ForegroundColor White
}

# Create data directory for MongoDB
$dataDir = "$env:TEMP\mongodb-data"
if (!(Test-Path $dataDir)) {
    New-Item -ItemType Directory -Path $dataDir -Force | Out-Null
}

Write-Host "`n📝 Next steps:" -ForegroundColor Cyan
Write-Host "1. Restart your terminal" -ForegroundColor White
Write-Host "2. Run this script again: .\scripts\setup-mongo.ps1" -ForegroundColor White
Write-Host "3. Then run: pnpm dev" -ForegroundColor White
