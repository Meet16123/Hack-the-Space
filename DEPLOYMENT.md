# 🚀 Deployment Guide

## 📦 Push to GitHub

### Step 1: Create GitHub Repository

1. Go to [github.com](https://github.com) and sign in
2. Click **"New repository"** (or the **+** icon)
3. Name your repository (e.g., `earth-mining-analyzer`)
4. Choose **Public** or **Private**
5. **DO NOT** initialize with README, .gitignore, or license
6. Click **"Create repository"**

### Step 2: Push Your Code

Run these commands in your terminal:

```bash
# Navigate to your project
cd /Users/meetmangroliya/Documents/Bram-25

# Initialize git (if not done)
git init

# Rename branch to main
git branch -M main

# Add all files (respects .gitignore - excludes .md files and config.env.js)
git add .

# Commit
git commit -m "Initial commit: Earth Mining Analyzer"

# Add your GitHub repository (replace with your actual repo URL)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to GitHub
git push -u origin main
```

**Note:** Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub username and repository name.

### What Gets Pushed?

✅ **Will be pushed:**
- All code files (HTML, CSS, JS)
- `README.md` (main documentation)
- `vercel.json` (Vercel config)
- `.gitignore`

❌ **Will NOT be pushed:**
- `js/config.env.js` (your API key - gitignored)
- `ALTERNATIVE_APIS.md` (gitignored)
- `POSTMAN_API_TESTING.md` (gitignored)
- `README_PROSPECTOR.md` (gitignored)
- `.DS_Store` and other system files

---

## 🌐 Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy static sites. It's free and takes 2 minutes!

### Option 1: Deploy via Vercel Dashboard (Easiest)

1. **Push your code to GitHub** (see above)
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub
3. Click **"Add New Project"**
4. Import your GitHub repository
5. Vercel will auto-detect it's a static site
6. Click **"Deploy"**
7. Your app will be live in ~30 seconds! 🎉

**Your site URL will be:** `https://your-repo-name.vercel.app`

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm i -g vercel

# Deploy (run from project directory)
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? (select your account)
# - Link to existing project? No
# - Project name? (press Enter for default)
# - Directory? (press Enter for current directory)
```

### Environment Variables in Vercel

**Important:** Since this is a client-side app, you need to handle API keys differently:

**Option A: Use Vercel Environment Variables (Requires code changes)**
1. Go to Vercel project → Settings → Environment Variables
2. Add: `GEMINI_API_KEY` = `your-api-key`
3. You'd need to modify the code to read from environment variables (requires a build step)

**Option B: Keep using config.env.js (Current setup)**
- After deployment, you can manually add `js/config.env.js` via Vercel's file system
- Or use Vercel's environment variables with a small code modification

**Option C: Use a Backend Proxy (Most Secure)**
- Create a simple serverless function in Vercel to proxy API calls
- Keep API keys server-side only

---

## 📄 Deploy to GitHub Pages

### Step 1: Enable GitHub Pages

1. Push your code to GitHub (see above)
2. Go to your repository on GitHub
3. Click **Settings** tab
4. Scroll down to **Pages** section (left sidebar)
5. Under **Source**, select:
   - Branch: **`main`**
   - Folder: **`/ (root)`**
6. Click **Save**
7. Wait 1-2 minutes for deployment
8. Your site will be live at: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME`

### Step 2: Access Your Site

- GitHub will show you the URL in the Pages settings
- It usually takes 1-2 minutes to deploy
- You can check deployment status in the **Actions** tab

### Limitations of GitHub Pages

⚠️ **Note:** GitHub Pages serves static files only. For the Gemini API:
- Users will need to add their own API key in `js/config.env.js`
- Or you'll need a backend proxy (not possible with pure GitHub Pages)
- Consider Vercel for better API key handling

---

## 🔄 Future Updates

After making changes to your code:

```bash
# Add changes
git add .

# Commit
git commit -m "Your update message"

# Push to GitHub
git push
```

**Vercel:** Automatically redeploys when you push to GitHub (if connected)

**GitHub Pages:** Automatically redeploys when you push to the main branch

---

## 🔐 Security Notes

1. **Never commit API keys** - `js/config.env.js` is gitignored ✅
2. **For production:** Consider using a backend proxy to hide API keys
3. **For client-side apps:** Users can see API keys in browser DevTools
4. **Best practice:** Use serverless functions to proxy API calls

---

## 📝 Quick Reference

### GitHub Repository URL Format
```
https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
```

### Vercel Site URL Format
```
https://YOUR_REPO_NAME.vercel.app
```

### GitHub Pages URL Format
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME
```

---

## 🆘 Troubleshooting

### "Repository not found" error
- Check your GitHub repository URL
- Make sure the repository exists and you have access

### "Permission denied" error
- You may need to set up SSH keys or use HTTPS with a personal access token
- Or use GitHub Desktop app

### Vercel deployment fails
- Make sure `vercel.json` is in the root directory
- Check that `index.html` exists in the root

### GitHub Pages shows 404
- Make sure you selected the correct branch (usually `main`)
- Wait a few minutes for deployment to complete
- Check the Actions tab for deployment status

---

**Need help?** Check the [Vercel Docs](https://vercel.com/docs) or [GitHub Pages Docs](https://docs.github.com/en/pages)