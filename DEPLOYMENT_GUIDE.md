# GitHub Pages Deployment Guide

## 🚀 Deploy Your Portfolio to GitHub Pages

### Step 1: Create GitHub Repository

1. **Go to GitHub**: Visit [github.com](https://github.com) and sign in
2. **Create New Repository**:
   - Click the "+" icon → "New repository"
   - Repository name: `amit-kumar-portfolio` (or any name you prefer)
   - Description: "Professional Portfolio Website"
   - Make it **Public** (required for free GitHub Pages)
   - **Don't** initialize with README, .gitignore, or license
   - Click "Create repository"

### Step 2: Connect Local Repository to GitHub

Run these commands in your terminal (in the CursorAIDemo folder):

```bash
# Add your GitHub repository as remote origin
git remote add origin https://github.com/YOUR_USERNAME/amit-kumar-portfolio.git

# Commit your files
git add .
git commit -m "Initial commit: Portfolio website with modern design"

# Push to GitHub
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME`** with your actual GitHub username.

### Step 3: Enable GitHub Pages

1. **Go to your repository** on GitHub
2. **Click "Settings"** tab
3. **Scroll down to "Pages"** section (left sidebar)
4. **Source**: Select "Deploy from a branch"
5. **Branch**: Select "main" 
6. **Folder**: Select "/ (root)"
7. **Click "Save"**

### Step 4: Access Your Live Website

- **Your portfolio will be live at**: `https://YOUR_USERNAME.github.io/amit-kumar-portfolio`
- **Example**: If your username is `amitkumar123`, your site will be at `https://amitkumar123.github.io/amit-kumar-portfolio`

### Step 5: Custom Domain (Optional)

If you want a custom domain like `amitkumar.dev`:

1. **Buy a domain** from providers like Namecheap, GoDaddy, etc.
2. **In GitHub Pages settings**:
   - Add your custom domain in the "Custom domain" field
   - Enable "Enforce HTTPS"
3. **Configure DNS**:
   - Add CNAME record pointing to `YOUR_USERNAME.github.io`

## 📁 Files Structure for GitHub Pages

Your repository should contain:
```
amit-kumar-portfolio/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # JavaScript
├── profile.jpg         # Your profile image
├── CONTACT_FORM_SETUP.md
└── README.md
```

## 🔄 Updating Your Portfolio

To update your portfolio:

```bash
# Make changes to your files
# Then commit and push
git add .
git commit -m "Update portfolio content"
git push origin main
```

GitHub Pages will automatically rebuild and deploy your changes!

## ⚡ Quick Commands Summary

```bash
# Initial setup
git init
git add .
git commit -m "Initial commit: Portfolio website"
git remote add origin https://github.com/YOUR_USERNAME/amit-kumar-portfolio.git
git branch -M main
git push -u origin main

# Future updates
git add .
git commit -m "Update description"
git push origin main
```

## 🎯 Benefits of GitHub Pages

- ✅ **Free hosting** for static websites
- ✅ **Custom domain** support
- ✅ **HTTPS** enabled by default
- ✅ **Automatic deployment** on every push
- ✅ **Professional URL** for your portfolio
- ✅ **Version control** with Git

## 🚨 Important Notes

1. **Repository must be public** for free GitHub Pages
2. **index.html** must be in the root directory
3. **Wait 5-10 minutes** after enabling Pages for first deployment
4. **Check the Actions tab** if deployment fails

## 📞 Need Help?

If you encounter any issues:
1. Check GitHub Pages documentation
2. Verify your repository is public
3. Ensure index.html is in the root directory
4. Check the Actions tab for deployment logs

Your portfolio will look professional and load fast on GitHub Pages! 🎉
