// ==========================================
// CREATION PIRATES - 3D INTERACTIVE ENGINE
// ==========================================

document.addEventListener("DOMContentLoaded", () => {
  initSmoothScroll();
  init3DClouds();
  initGSAPAnimations();
  initTiltCards();
  initNav();
  initMobileMenu();
});

// ===== 1. SMOOTH SCROLL (SIMPLIFIED FOR PERFORMANCE) =====
function initSmoothScroll() {
  // Smooth scroll for anchor links only - removed Lenis to fix lag
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const offsetTop = target.offsetTop - 72;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
}

// ===== 2. VANTA.JS 3D CLOUDS =====
let vantaEffect;
function init3DClouds() {
  if (window.VANTA) {
    vantaEffect = VANTA.CLOUDS({
      el: "#vanta-bg",
      mouseControls: false,
      touchControls: false,
      gyroControls: false,
      minHeight: 200.00,
      minWidth: 200.00,
      backgroundColor: 0x050510,
      skyColor: 0x0a0a1a,
      cloudColor: 0x1f1f3a,
      cloudShadowColor: 0x050510,
      sunColor: 0x7c3aed,
      sunGlareColor: 0x222233,
      sunPosition: -1.0,
      speed: 0.8
    });
  }
}
// ===== 3. GSAP ANIMATIONS (OPTIMIZED) =====
function initGSAPAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // Hero Section Initial Load Animation
  const heroTl = gsap.timeline();
  
  heroTl.to(".hero-badge", { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.1 })
        .to(".hero-name", { y: 0, opacity: 1, duration: 1, ease: "power3.out" }, "-=0.4")
        .to(".reveal-text", { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" }, "-=0.6")
        .to(".hero-scroll-hint", { opacity: 1, duration: 1 }, "-=0.2");

  // Scroll Reveal for Sections - with reduced complexity for performance
  const revealElements = document.querySelectorAll('.gsap-reveal');
  
  revealElements.forEach((el) => {
    gsap.fromTo(el, 
      { opacity: 0, y: 30 },
      {
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          end: "bottom 15%",
          toggleActions: "play none none none",
          // Remove markers and reduce calculations
        },
        duration: 0.6,
        opacity: 1,
        y: 0,
        ease: "power2.out"
      }
    );
  });
  
  // Optimize ScrollTrigger refresh
  ScrollTrigger.config({
    limitCallbacks: true,
    syncInterval: 150
  });
}

// ===== 4. VANILLA TILT (OPTIMIZED) =====
function initTiltCards() {
  const tiltElements = document.querySelectorAll(".tilt-card");
  if (tiltElements.length > 0) {
    VanillaTilt.init(tiltElements, {
      max: 4,
      speed: 600,
      glare: false,
      scale: 1.01,
      perspective: 1000
    });
  }
}

// ===== 5. NAVIGATION SCROLL EFFECT =====
function initNav() {
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });
}

// ===== 6. MOBILE MENU =====
function initMobileMenu() {
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('mobileMenu');
  const links = menu.querySelectorAll('.mobile-link');

  if(toggle && menu) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      menu.classList.toggle('active');
      document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
    });

    links.forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        menu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }
}