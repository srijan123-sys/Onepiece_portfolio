# Portfolio Customization Guide

## 🎯 Quick Customization Checklist

### 1. Personal Information (High Priority)

#### Update Contact Information
**File:** `index.html` (lines 327-342)

Current placeholders:
- Email: `srijan@creationpirates.com`
- GitHub: `https://github.com/srijanpradhan`
- LinkedIn: `https://linkedin.com/in/srijanpradhan`
- Twitter: `https://twitter.com/srijanpradhan`

Replace with your actual links!

#### Update About Section
**File:** `index.html` (lines 103-135)

- Replace the profile image gradient placeholder with your photo
- Update the bio text to match your story
- Add your actual stats (years of experience, projects completed, etc.)

### 2. Projects Section (High Priority)

#### Add Real Project Images
**File:** `index.html` (lines 191-260)

Currently using emoji placeholders (🎨, 🚀, ⚡). Replace with:
```html
<div class="project-img">
  <img src="path/to/your/project-image.jpg" alt="Project Name" style="width: 100%; height: 220px; object-fit: cover; border-radius: 12px;">
</div>
```

#### Update Project Details
For each project, update:
- Project title
- Description
- Tags (technologies used)
- Live demo link
- GitHub repository link

### 3. Skills Section

**File:** `index.html` (lines 262-308)

Update the skill tags in each category to match your actual skills:
- Languages & Frameworks
- Tools & Platforms
- Design & Creative

### 4. Experience/Timeline

**File:** `index.html` (lines 137-181)

Add your actual:
- Work experience
- Education details
- Achievements
- Timeline events

### 5. Color Scheme (Optional)

**File:** `style.css` (lines 7-30)

Change the color variables to match your brand:
```css
:root {
  --accent: #7c3aed;        /* Primary purple - change this */
  --accent-light: #a78bfa;  /* Light purple */
  --accent2: #06b6d4;       /* Cyan accent */
  --bg: #050510;            /* Dark background */
}
```

### 6. Performance Tips

#### Add Favicon
Create a `favicon.ico` and add to `<head>`:
```html
<link rel="icon" type="image/x-icon" href="/favicon.ico">
```

#### Optimize Images
- Use WebP format for better compression
- Resize images to appropriate dimensions (max 1920px width)
- Compress images using tools like TinyPNG

#### Add Meta Tags for SEO
Already included, but update:
```html
<meta name="description" content="Your custom description">
<meta property="og:title" content="Your Name - Portfolio">
<meta property="og:description" content="Your description">
<meta property="og:image" content="URL to your preview image">
```

### 7. Testing Checklist

✅ Test on different browsers:
- Chrome
- Firefox
- Safari
- Edge

✅ Test on different devices:
- Desktop (1920px+)
- Laptop (1366px)
- Tablet (768px)
- Mobile (375px, 414px)

✅ Test all links work:
- Navigation links
- Contact links
- Project links
- Social media links

✅ Performance check:
- Page loads in under 3 seconds
- Smooth scrolling works
- Animations are smooth (no lag)
- 3D effects work properly

## 🚀 Deployment Options

### 1. GitHub Pages (Free & Easy)
```bash
# Push to GitHub
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/yourusername/portfolio.git
git push -u origin main

# Enable GitHub Pages in repository settings
```

### 2. Netlify (Free & Fast)
- Drag and drop your portfolio folder to netlify.com
- Automatic deployment and custom domain support

### 3. Vercel (Free & Optimized)
- Connect your GitHub repository
- Automatic deployments on push

### 4. Traditional Hosting
- Upload files via FTP to your web host
- Works with any hosting provider

## 🎨 Advanced Customizations

### Add More Projects
Copy the project card structure and modify:
```html
<div class="glass-card project-card tilt-card gsap-reveal">
  <!-- Project content -->
</div>
```

### Change Animation Speed
**File:** `script.js`

Adjust duration values in GSAP animations:
```javascript
duration: 0.8,  // Increase for slower, decrease for faster
```

### Modify 3D Cloud Settings
**File:** `script.js` (lines 42-61)

Adjust Vanta.js parameters:
```javascript
speed: 0.8,           // Cloud movement speed
sunColor: 0x7c3aed,   // Change cloud color tint
```

## 📱 Mobile Optimization

Already responsive, but you can fine-tune:
- Font sizes in media queries
- Spacing and padding
- Button sizes for touch targets

## 🐛 Common Issues & Fixes

### Issue: Animations not working
**Fix:** Check browser console for errors, ensure all CDN links are loading

### Issue: Slow performance on mobile
**Fix:** Reduce backdrop-filter blur values in CSS

### Issue: 3D background not showing
**Fix:** Ensure Three.js and Vanta.js scripts are loaded before your script.js

### Issue: Links not working
**Fix:** Replace `#` with actual URLs in all anchor tags

## 📞 Need Help?

If you encounter any issues:
1. Check the browser console for errors
2. Verify all links to external libraries are working
3. Test in different browsers
4. Clear browser cache and reload

---

**Remember:** Replace ALL placeholder content with your actual information before deploying!

Good luck with your portfolio! 🚀
