# Quick Push Guide

## Problem
Git is using wrong credentials (nagaveerarb1863 instead of Nagaveera1863)

## Quick Fix Steps

### Step 1: Clear Old Credentials
Run in PowerShell (as Administrator):
```powershell
cmdkey /delete:git:https://github.com
```

### Step 2: Get Personal Access Token
1. Go to: https://github.com/settings/tokens/new
2. Name: "Website Push"
3. Check: `repo` (Full control of private repositories)
4. Click "Generate token"
5. **Copy the token** (starts with `ghp_...`)

### Step 3: Push with Token
```powershell
cd C:\Work-dir\NVG-WEBSITE\website
git push https://YOUR_TOKEN_HERE@github.com/Nagaveera1863/website.git main
```

Replace `YOUR_TOKEN_HERE` with your actual token.

### Alternative: Use GitHub CLI
```powershell
# Install GitHub CLI if not installed
winget install GitHub.cli

# Login
gh auth login

# Push
git push origin main
```

## Files Ready to Push
✅ All files committed locally
✅ Repository: `C:\Work-dir\NVG-WEBSITE\website`
✅ Remote: `https://github.com/Nagaveera1863/website.git`
✅ Branch: `main`
✅ Commit: "Initial commit: Add all project files..."

## What's Included
- real-estate-platform (Next.js platform)
- RealEstate-Builder-Portal (Builder websites)
- ycraintree-vercel-deployment
- _global-backend
- _global-defaults
- _global-templates
- wireframes
- prompts

