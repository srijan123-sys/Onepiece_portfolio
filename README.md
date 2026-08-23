# Creation Pirates - Portfolio

A stunning 3D immersive portfolio website built with modern web technologies, featuring glassmorphism design, smooth animations, and interactive 3D effects.

## 🚀 Features

- **3D Cloud Background**: Powered by Vanta.js and Three.js
- **Buttery Smooth Scrolling**: Using Lenis for seamless navigation
- **GSAP Animations**: Professional scroll-triggered animations
- **Glassmorphism Design**: Modern glass-effect UI components
- **3D Tilt Effects**: Interactive card tilting with Vanilla Tilt
- **Fully Responsive**: Optimized for all screen sizes
- **Performance Optimized**: Minimal lag with GPU acceleration

## 🛠️ Technologies Used

- HTML5
- CSS3 (Custom Properties, Grid, Flexbox)
- JavaScript (ES6+)
- [Three.js](https://threejs.org/) - 3D Graphics
- [Vanta.js](https://www.vantajs.com/) - Animated Backgrounds
- [GSAP](https://greensock.com/gsap/) - Professional Animations
- [Lenis](https://github.com/studio-freight/lenis) - Smooth Scrolling
- [Vanilla Tilt](https://micku7zu.github.io/vanilla-tilt.js/) - 3D Tilt Effects

## 📂 Project Structure

```
portfolio/
├── index.html          # Main HTML file
├── style.css           # Styles and animations
├── script.js           # JavaScript functionality
└── README.md          # Project documentation
```

## 🎨 Design Features

### Color Scheme
- **Primary**: `#7c3aed` (Purple)
- **Secondary**: `#06b6d4` (Cyan)
- **Background**: `#050510` (Dark Blue-Black)
- **Text**: `#e8e8ef` (Light Gray)

### Sections
1. **Hero** - Eye-catching introduction with animated text
2. **About** - Personal introduction and profile image
3. **Experience/Journey** - Timeline of education and experience
4. **Projects** - Showcase of work with 3D card effects
5. **Skills** - Technical skills organized by category
6. **Contact** - Social links and contact information

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools required - pure HTML/CSS/JS

### Installation

1. Clone or download this repository
2. Open `index.html` in your web browser
3. That's it! No installation required.

### Local Development

For local development with live reload, you can use:

```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

## 📱 Responsive Design

The portfolio is fully responsive and tested on:
- Desktop (1920px+)
- Laptop (1366px - 1920px)
- Tablet (768px - 1366px)
- Mobile (320px - 768px)

## ⚡ Performance

Optimized for performance with:
- GPU-accelerated transforms
- Debounced scroll events
- Lazy-loaded animations
- Minimal backdrop-filter usage
- Optimized asset loading

## 🎯 Customization

### Update Personal Information

1. **Contact Links** (line 327-342 in `index.html`):
   - Update email, GitHub, LinkedIn, Twitter links

2. **Projects** (line 183-260 in `index.html`):
   - Add your project details
   - Replace placeholder gradients with real images

3. **Skills** (line 262-308 in `index.html`):
   - Update skill tags to match your expertise

4. **About Section** (line 103-135 in `index.html`):
   - Update bio and profile image

### Modify Colors

Edit CSS variables in `style.css` (line 7-30):

```css
:root {
  --accent: #7c3aed;        /* Change primary color */
  --accent-light: #a78bfa;  /* Change light accent */
  --bg: #050510;            /* Change background */
}
```

## 🐛 Known Issues

None currently. If you find any bugs, feel free to fix them!

## 📄 License

This project is open source and available for personal and commercial use.

## 👤 Author

**Srijan Pradhan**
- Website: Creation Pirates
- Email: srijan@creationpirates.com
- GitHub: [@srijanpradhan](https://github.com/srijanpradhan)
- LinkedIn: [srijanpradhan](https://linkedin.com/in/srijanpradhan)

## 🙏 Acknowledgments

- Vanta.js for amazing 3D backgrounds
- GSAP for professional animations
- Studio Freight for Lenis smooth scrolling
- Google Fonts for Inter and JetBrains Mono

---

**Built with 💜 by Srijan | Creation Pirates © 2026**
