# Push Code to GitHub

Follow these steps to push your code to GitHub:

## Prerequisites
- Git must be installed on your system
- You need to be authenticated with GitHub (via GitHub Desktop, Git Credential Manager, or SSH keys)

## Steps to Push:

### 1. Initialize Git Repository (if not already initialized)
```bash
cd "C:\Users\jayac\OneDrive\Desktop\Netflix project 1"
git init
```

### 2. Add Remote Repository
```bash
git remote add origin https://github.com/jayachandrauppu5-dev/Netflix.git
```

### 3. Add All Files
```bash
git add .
```

### 4. Commit Changes
```bash
git commit -m "Initial commit: Netflix-style movie web application"
```

### 5. Push to GitHub
```bash
git branch -M main
git push -u origin main
```

## Alternative: Using GitHub Desktop

1. Open GitHub Desktop
2. Click "File" > "Add Local Repository"
3. Select the project folder: `C:\Users\jayac\OneDrive\Desktop\Netflix project 1`
4. Click "Publish repository" and select your GitHub account
5. Repository name: `Netflix`
6. Click "Publish Repository"

## If You Need to Install Git

Download Git from: https://git-scm.com/download/win

After installation, restart your terminal and run the commands above.
