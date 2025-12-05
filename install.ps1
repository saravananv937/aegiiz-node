# Installation & Setup Script for PowerShell
# Run this script to set up the Login API project

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  LOGIN API - Installation Script      " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Check if Node.js is installed
Write-Host "[1/5] Checking Node.js installation..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "   ✓ Node.js is installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "   ✗ Node.js is not installed!" -ForegroundColor Red
    Write-Host "   Please install Node.js from: https://nodejs.org" -ForegroundColor Yellow
    exit
}

# Step 2: Check if npm is installed
Write-Host "`n[2/5] Checking npm installation..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "   ✓ npm is installed: v$npmVersion" -ForegroundColor Green
} catch {
    Write-Host "   ✗ npm is not installed!" -ForegroundColor Red
    exit
}

# Step 3: Install dependencies
Write-Host "`n[3/5] Installing dependencies..." -ForegroundColor Yellow
Write-Host "   This may take a few minutes..." -ForegroundColor Gray
try {
    npm install
    Write-Host "   ✓ Dependencies installed successfully" -ForegroundColor Green
} catch {
    Write-Host "   ✗ Failed to install dependencies" -ForegroundColor Red
    Write-Host "   Error: $($_.Exception.Message)" -ForegroundColor Red
    exit
}

# Step 4: Check if PostgreSQL is accessible
Write-Host "`n[4/5] Checking PostgreSQL connection..." -ForegroundColor Yellow
Write-Host "   Note: Make sure PostgreSQL is running" -ForegroundColor Gray

# Try to read .env file
if (Test-Path ".env") {
    Write-Host "   ✓ .env file found" -ForegroundColor Green
    Write-Host ""
    Write-Host "   ⚠️  IMPORTANT: Update the .env file with your database password!" -ForegroundColor Yellow
    Write-Host "   Current setting: DB_PASSWORD=xxxxxxx" -ForegroundColor Gray
    Write-Host "   Change 'xxxxxxx' to your actual PostgreSQL password" -ForegroundColor Gray
} else {
    Write-Host "   ✗ .env file not found!" -ForegroundColor Red
}

# Step 5: Display next steps
Write-Host "`n[5/5] Installation Complete!" -ForegroundColor Green
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  NEXT STEPS                            " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "1. Update database password in .env file:" -ForegroundColor Yellow
Write-Host "   DB_PASSWORD=your_actual_password" -ForegroundColor White
Write-Host ""
Write-Host "2. Create database table:" -ForegroundColor Yellow
Write-Host "   psql -h localhost -p 5432 -U postgres -d postgres -f database/schema.sql" -ForegroundColor White
Write-Host "   OR open pgAdmin and run database/schema.sql" -ForegroundColor Gray
Write-Host ""
Write-Host "3. Start the server:" -ForegroundColor Yellow
Write-Host "   npm start" -ForegroundColor White
Write-Host ""
Write-Host "4. Test the API:" -ForegroundColor Yellow
Write-Host "   curl.exe http://localhost:3000" -ForegroundColor White
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  DOCUMENTATION                         " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Setup Guide:        SETUP_GUIDE.md" -ForegroundColor Green
Write-Host "API Documentation:  API_SUMMARY.md" -ForegroundColor Green
Write-Host "cURL Commands:      POSTMAN_COLLECTION.md" -ForegroundColor Green
Write-Host "Testing Guide:      TESTING_GUIDE.md" -ForegroundColor Green
Write-Host "Quick Reference:    QUICK_REFERENCE.md" -ForegroundColor Green
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  DEFAULT CREDENTIALS                   " -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Admin:" -ForegroundColor Yellow
Write-Host "  Email:    admin@example.com" -ForegroundColor White
Write-Host "  Password: admin123" -ForegroundColor White
Write-Host ""
Write-Host "User:" -ForegroundColor Yellow
Write-Host "  Email:    user@example.com" -ForegroundColor White
Write-Host "  Password: user123" -ForegroundColor White
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Ready to start? Run: npm start" -ForegroundColor Green
Write-Host ""
