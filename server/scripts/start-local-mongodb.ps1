# PowerShell script to start local MongoDB on Windows

Write-Host "Checking MongoDB status..." -ForegroundColor Cyan
Write-Host ""

# Check if MongoDB service exists
$mongoService = Get-Service -Name MongoDB -ErrorAction SilentlyContinue

if ($mongoService) {
    Write-Host "MongoDB service found!" -ForegroundColor Green
    
    if ($mongoService.Status -eq 'Running') {
        Write-Host "MongoDB is already running!" -ForegroundColor Green
    } else {
        Write-Host "Starting MongoDB service..." -ForegroundColor Yellow
        try {
            Start-Service -Name MongoDB
            Write-Host "MongoDB service started successfully!" -ForegroundColor Green
        } catch {
            Write-Host "Failed to start MongoDB service." -ForegroundColor Red
            Write-Host "Try running PowerShell as Administrator" -ForegroundColor Yellow
            exit 1
        }
    }
    
    Write-Host ""
    Write-Host "Service Status:" -ForegroundColor Cyan
    Get-Service -Name MongoDB | Format-List Name, Status, StartType
    
} else {
    Write-Host "MongoDB service not found!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Available options:" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "1. MongoDB Atlas (Cloud - RECOMMENDED)" -ForegroundColor Cyan
    Write-Host "   - Free tier available"
    Write-Host "   - No local installation needed"
    Write-Host "   - Setup guide: START_MONGODB.md"
    Write-Host ""
    Write-Host "2. Install MongoDB locally:" -ForegroundColor Cyan
    Write-Host "   - Download: https://www.mongodb.com/try/download/community"
    Write-Host "   - Or with Chocolatey: choco install mongodb"
    Write-Host ""
    Write-Host "3. Use Docker:" -ForegroundColor Cyan
    Write-Host "   docker run -d --name pfmaker-mongodb -p 27017:27017 mongo"
    Write-Host ""
    Write-Host "See START_MONGODB.md for detailed instructions"
    exit 1
}

Write-Host ""
Write-Host "Next steps:" -ForegroundColor Cyan
Write-Host "   1. Run: pnpm init-db (to initialize database)"
Write-Host "   2. Run: pnpm dev (to start the application)"
Write-Host ""
