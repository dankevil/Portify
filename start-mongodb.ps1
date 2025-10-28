# Start MongoDB Service
# Right-click this file and select "Run with PowerShell (Admin)"

Write-Host "Starting MongoDB service..." -ForegroundColor Cyan

try {
    Start-Service -Name MongoDB
    Write-Host "✅ MongoDB started successfully!" -ForegroundColor Green
    Write-Host ""
    Write-Host "You can now run: pnpm dev" -ForegroundColor Yellow
    Write-Host ""
    Get-Service -Name MongoDB | Select-Object Status, Name, DisplayName
} catch {
    Write-Host "❌ Failed to start MongoDB" -ForegroundColor Red
    Write-Host "Error: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host ""
    Write-Host "Make sure you're running PowerShell as Administrator!" -ForegroundColor Yellow
    Write-Host "Right-click this file → 'Run with PowerShell (Admin)'" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "Press any key to exit..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")

