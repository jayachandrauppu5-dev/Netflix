# PowerShell script to push code to GitHub
# Make sure Git is installed before running this script

Write-Host "Starting Git push process..." -ForegroundColor Green

# Navigate to project directory
Set-Location "C:\Users\jayac\OneDrive\Desktop\Netflix project 1"

# Initialize git if not already initialized
if (-not (Test-Path .git)) {
    Write-Host "Initializing Git repository..." -ForegroundColor Yellow
    git init
}

# Add remote (remove existing if present)
Write-Host "Setting up remote repository..." -ForegroundColor Yellow
git remote remove origin 2>$null
git remote add origin https://github.com/jayachandrauppu5-dev/Netflix.git

# Add all files
Write-Host "Adding files to staging..." -ForegroundColor Yellow
git add .

# Commit changes
Write-Host "Committing changes..." -ForegroundColor Yellow
git commit -m "Initial commit: Netflix-style movie web application" 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "No changes to commit or commit already exists." -ForegroundColor Yellow
}

# Set main branch
git branch -M main 2>$null

# Push to GitHub
Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
git push -u origin main

if ($LASTEXITCODE -eq 0) {
    Write-Host "Successfully pushed to GitHub!" -ForegroundColor Green
    Write-Host "Repository URL: https://github.com/jayachandrauppu5-dev/Netflix" -ForegroundColor Cyan
} else {
    Write-Host "Push failed. Please check:" -ForegroundColor Red
    Write-Host "1. Git is installed and in PATH" -ForegroundColor Red
    Write-Host "2. You are authenticated with GitHub" -ForegroundColor Red
    Write-Host "3. The repository exists on GitHub" -ForegroundColor Red
}
