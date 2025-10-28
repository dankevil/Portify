# Check MongoDB Connection
Write-Host "Checking MongoDB connection..." -ForegroundColor Cyan
Write-Host ""

# Check service status
Write-Host "1. MongoDB Service Status:" -ForegroundColor Yellow
$service = Get-Service -Name MongoDB -ErrorAction SilentlyContinue
if ($service) {
    $service | Select-Object Status, Name, DisplayName | Format-Table
    
    if ($service.Status -eq "Running") {
        Write-Host "   ✅ MongoDB service is running" -ForegroundColor Green
    } else {
        Write-Host "   ❌ MongoDB service is NOT running" -ForegroundColor Red
        Write-Host "   Run: start-mongodb.ps1 (as Administrator)" -ForegroundColor Yellow
    }
} else {
    Write-Host "   ⚠️  MongoDB service not found" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "2. MongoDB Process:" -ForegroundColor Yellow
$mongoProcess = Get-Process -Name mongod -ErrorAction SilentlyContinue
if ($mongoProcess) {
    Write-Host "   ✅ MongoDB process is running (PID: $($mongoProcess.Id))" -ForegroundColor Green
} else {
    Write-Host "   ❌ MongoDB process not found" -ForegroundColor Red
}

Write-Host ""
Write-Host "3. Port 27017 (MongoDB default):" -ForegroundColor Yellow
$port = netstat -ano | findstr :27017
if ($port) {
    Write-Host "   ✅ Something is listening on port 27017" -ForegroundColor Green
    Write-Host "   $port"
} else {
    Write-Host "   ❌ Nothing listening on port 27017" -ForegroundColor Red
}

Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

