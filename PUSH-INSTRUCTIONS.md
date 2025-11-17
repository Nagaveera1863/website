# How to Push to GitHub

## Current Status
✅ All files are committed locally
❌ Push failed due to authentication

## Error Message
```
remote: Permission to Nagaveera1863/website.git denied to nagaveerarb1863
```

## Solution Options

### Option 1: Use Personal Access Token (Recommended)

1. **Create a Personal Access Token:**
   - Go to: https://github.com/settings/tokens
   - Click "Generate new token" → "Generate new token (classic)"
   - Name: "Website Push Token"
   - Select scopes: `repo` (full control of private repositories)
   - Click "Generate token"
   - **Copy the token immediately** (you won't see it again)

2. **Push using the token:**
   ```bash
   cd C:\Work-dir\NVG-WEBSITE\website
   git push https://YOUR_TOKEN@github.com/Nagaveera1863/website.git main
   ```
   Replace `YOUR_TOKEN` with your actual token.

### Option 2: Update Git Credentials

1. **Clear stored credentials:**
   ```bash
   git credential-manager-core erase
   ```
   Or on Windows:
   ```bash
   cmdkey /list
   cmdkey /delete:git:https://github.com
   ```

2. **Push again (will prompt for credentials):**
   ```bash
   git push origin main
   ```
   When prompted:
   - Username: `Nagaveera1863`
   - Password: Use your Personal Access Token (not your GitHub password)

### Option 3: Use SSH (Alternative)

1. **Set up SSH key** (if not already done):
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```

2. **Add SSH key to GitHub:**
   - Copy public key: `cat ~/.ssh/id_ed25519.pub`
   - Add to: https://github.com/settings/keys

3. **Change remote to SSH:**
   ```bash
   git remote set-url origin git@github.com:Nagaveera1863/website.git
   git push origin main
   ```

### Option 4: Use GitHub Desktop

1. Open GitHub Desktop
2. File → Add Local Repository
3. Select: `C:\Work-dir\NVG-WEBSITE\website`
4. Click "Publish repository" or "Push origin"

## Quick Command (After Getting Token)

```bash
cd C:\Work-dir\NVG-WEBSITE\website
git push https://YOUR_TOKEN@github.com/Nagaveera1863/website.git main
```

## Verify After Push

```bash
git ls-remote origin
```

This should show your commits if the push was successful.

