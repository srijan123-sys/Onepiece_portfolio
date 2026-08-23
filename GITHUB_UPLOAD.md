# Push to GitHub - Instructions

## Scrolling Issue - FIXED ✅

I've fixed the scrolling lag by:
1. **Removed Lenis library** - This was causing the lag and middle mouse button issues
2. **Using native browser scrolling** - Now works with middle mouse button
3. **Optimized GSAP animations** - Reduced complexity for smoother performance
4. **Added scroll overflow** - Proper overflow handling in CSS

The scrolling should now be:
- ✅ Smooth and responsive
- ✅ Works with middle mouse button
- ✅ No lag or stuttering
- ✅ Natural scroll behavior

## Upload to GitHub Repository

Your code is ready and committed locally. To push to your GitHub repo "srijan123-sys/portfolio", follow these steps:

### Option 1: Using Git Commands (Recommended)

```bash
# Navigate to your portfolio folder
cd "C:\Users\Srijan Pradhan\portfolio"

# Check if the repository exists on GitHub
# If not, create it at: https://github.com/new

# Push to GitHub (you'll need to authenticate)
git push -u origin main
```

### Option 2: Using GitHub Desktop

1. Open GitHub Desktop
2. File → Add Local Repository
3. Choose: `C:\Users\Srijan Pradhan\portfolio`
4. Click "Publish repository"
5. Repository name: `portfolio` or `srijan123-sys`
6. Click "Publish Repository"

### Option 3: Manual Upload

1. Go to https://github.com/srijan123-sys
2. Create new repository named "portfolio"
3. Don't initialize with README
4. Run these commands:

```bash
cd "C:\Users\Srijan Pradhan\portfolio"
git remote remove origin
git remote add origin https://github.com/srijan123-sys/portfolio.git
git push -u origin main
```

### If Repository Doesn't Exist

Create it first:
1. Go to https://github.com/new
2. Repository name: `portfolio`
3. Leave it empty (don't add README, .gitignore, or license)
4. Click "Create repository"
5. Then run the push command above

## Enable GitHub Pages

After pushing, enable GitHub Pages:

1. Go to your repository settings
2. Click "Pages" in sidebar
3. Source: Deploy from branch
4. Branch: `main` / folder: `/ (root)`
5. Click Save

Your site will be live at: `https://srijan123-sys.github.io/portfolio/`

## Test the Scrolling Fix

Open `index.html` in your browser and test:
- ✅ Mouse wheel scrolling
- ✅ Middle mouse button drag scrolling
- ✅ Arrow keys
- ✅ Page Up/Down
- ✅ Clicking navigation links

Everything should work smoothly now!

---

**Files Ready for GitHub:**
- index.html (19.7 KB)
- style.css (15.7 KB)
- script.js (4.0 KB)
- README.md
- CUSTOMIZATION.md
- QUICKSTART.md
- .gitignore

**Status:** ✅ All fixed and ready to deploy!
