document.addEventListener('DOMContentLoaded', () => {
    // Initialize all components
    initSmoothScroll();
    initTypewriter();
    initScrollReveal();
    initNav();
    initMobileMenu();
    initParallaxWaves();
    initGoldParticles();
    initBountyCardTilt();
    initKonamiCode();
    initScrollSpy();
    initContactForm();
    initPaymentGateway();
    initCrewLogin();
    initSuggestionBox();
});

/**
 * 1. Smooth Scrolling for anchor links
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]:not(.select-tier-btn)');
    const navHeight = 72;

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

/**
 * 2. Typewriter Effect
 */
async function initTypewriter() {
    const typewriterEl = document.querySelector('#typewriter');
    if (!typewriterEl) return;

    const phrases = [
        'Building High-Converting Web Apps 🌐',
        'Designing Premium Brand Identities 🎨',
        'Automating Operations with AI Workflows ⚙️',
        'Sailing the Grand Line of Code ⚓'
    ];

    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    let isRunning = true;
    while (isRunning) {
        for (const phrase of phrases) {
            // Type characters
            for (let i = 0; i <= phrase.length; i++) {
                typewriterEl.textContent = phrase.slice(0, i);
                await sleep(60);
            }
            
            // Pause at the end of the phrase
            await sleep(2000);
            
            // Delete characters
            for (let i = phrase.length; i >= 0; i--) {
                typewriterEl.textContent = phrase.slice(0, i);
                await sleep(30);
            }
            
            // Pause before next phrase
            await sleep(500);
        }
    }
}

/**
 * 3. Scroll Reveal via IntersectionObserver
 */
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px'
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const delay = el.getAttribute('data-delay') || 0;
                el.style.transitionDelay = `${delay}ms`;
                el.classList.add('visible');
                obs.unobserve(el);
            }
        });
    }, observerOptions);

    const elementsToReveal = document.querySelectorAll('.gsap-reveal, .reveal-text, .hero-badge, .hero-name');
    elementsToReveal.forEach(el => observer.observe(el));

    // Hero scroll hint fade in after 2.5s
    const scrollHint = document.querySelector('.hero-scroll-hint');
    if (scrollHint) {
        setTimeout(() => {
            scrollHint.style.opacity = '1';
            scrollHint.style.visibility = 'visible';
        }, 2500);
    }
}

/**
 * 4. Navigation Background on Scroll
 */
function initNav() {
    const nav = document.querySelector('#nav');
    if (!nav) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                if (window.scrollY > 50) {
                    nav.classList.add('scrolled');
                } else {
                    nav.classList.remove('scrolled');
                }
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

/**
 * 5. Mobile Menu Toggle
 */
function initMobileMenu() {
    const navToggle = document.querySelector('#navToggle');
    const mobileMenu = document.querySelector('#mobileMenu');
    
    if (!navToggle || !mobileMenu) return;

    const toggleMenu = () => {
        navToggle.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    };

    navToggle.addEventListener('click', toggleMenu);

    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/**
 * 6. Parallax Waves Effect
 */
function initParallaxWaves() {
    const waves = document.querySelectorAll('.wave');
    const oceanBg = document.querySelector('#oceanBg');
    if (waves.length === 0 && !oceanBg) return;

    let ticking = false;
    let mouseX = 0;

    window.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 768) return; // Only apply on screens > 768px wide

        mouseX = e.clientX;

        if (!ticking) {
            window.requestAnimationFrame(() => {
                const percentage = (mouseX / window.innerWidth) - 0.5; // -0.5 to 0.5

                waves.forEach((wave, index) => {
                    let multiplier;
                    if (index === 0) multiplier = 10;
                    else if (index === 1) multiplier = -15;
                    else multiplier = 8;
                    
                    const offsetX = percentage * multiplier;
                    wave.style.transform = `translateX(${offsetX}px)`;
                });
                
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

/**
 * 7. Gold Particles Animation
 */
function initGoldParticles() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const container = document.querySelector('#goldParticles');
    if (!container) return;

    const particleCount = 15;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        // Randomize properties
        const left = Math.random() * 90 + 5; // 5% to 95%
        const delay = Math.random() * 12; // 0s to 12s
        const duration = Math.random() * 10 + 8; // 8s to 18s
        const size = Math.random() * 3 + 2; // 2px to 5px
        
        particle.style.left = `${left}%`;
        particle.style.animationDelay = `${delay}s`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.opacity = '0';
        
        container.appendChild(particle);
    }
}

/**
 * 8. Bounty Card 3D Tilt Effect
 */
function initBountyCardTilt() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const cards = document.querySelectorAll('.bounty-card');
    if (cards.length === 0) return;

    cards.forEach(card => {
        let isHovering = false;
        
        card.addEventListener('mouseenter', () => {
            if (window.innerWidth <= 768) return;
            isHovering = true;
            card.style.transition = 'none';
        });

        card.addEventListener('mousemove', (e) => {
            if (window.innerWidth <= 768 || !isHovering) return;

            window.requestAnimationFrame(() => {
                const rect = card.getBoundingClientRect();
                // Calculate position relative to card center
                const x = e.clientX - rect.left - (rect.width / 2);
                const y = e.clientY - rect.top - (rect.height / 2);
                
                // Max ±5 degrees
                const rotateY = (x / (rect.width / 2)) * 5;
                const rotateX = -(y / (rect.height / 2)) * 5;
                
                card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });
        });

        card.addEventListener('mouseleave', () => {
            if (window.innerWidth <= 768) return;
            isHovering = false;
            card.style.transition = 'transform 0.5s ease-out';
            card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg)';
        });
    });
}

/**
 * 9. Konami Code (Gear 5 Activation)
 */
function initKonamiCode() {
    const sequence = [
        'arrowup', 'arrowup', 'arrowdown', 'arrowdown', 
        'arrowleft', 'arrowright', 'arrowleft', 'arrowright', 
        'b', 'a'
    ];
    let position = 0;

    window.addEventListener('keydown', (e) => {
        const key = e.key.toLowerCase();
        if (key === sequence[position]) {
            position++;
            if (position === sequence.length) {
                activateGear5();
                position = 0;
            }
        } else {
            position = key === sequence[0] ? 1 : 0;
        }
    });

    function activateGear5() {
        const isGear5 = document.body.classList.toggle('gear5-mode');
        showToast(isGear5 ? 'GEAR 5 ACTIVATED! ☀️' : 'GEAR 5 DEACTIVATED!');
    }

    function showToast(message) {
        // Create style block for keyframes if not exists
        if (!document.querySelector('#toast-styles')) {
            const style = document.createElement('style');
            style.id = 'toast-styles';
            style.textContent = `
                @keyframes fadeInOut {
                    0% { opacity: 0; transform: translate(-50%, -40%); }
                    15% { opacity: 1; transform: translate(-50%, -50%); }
                    85% { opacity: 1; transform: translate(-50%, -50%); }
                    100% { opacity: 0; transform: translate(-50%, -60%); }
                }
            `;
            document.head.appendChild(style);
        }

        const toast = document.createElement('div');
        toast.textContent = message;
        
        // Apply inline styles
        Object.assign(toast.style, {
            position: 'fixed',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontFamily: '"Pirata One", cursive, sans-serif',
            fontSize: '2rem',
            color: 'white',
            background: 'rgba(0,0,0,0.8)',
            padding: '1rem 2rem',
            borderRadius: '12px',
            zIndex: '9999',
            animation: 'fadeInOut 2s ease-in-out forwards',
            pointerEvents: 'none'
        });

        document.body.appendChild(toast);

        // Auto remove
        setTimeout(() => {
            if (document.body.contains(toast)) {
                toast.remove();
            }
        }, 2000);
    }
}

/**
 * 10. Scroll Spy for Navigation Links
 */
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    const navHeight = 72;

    if (sections.length === 0 || navLinks.length === 0) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrollPos = window.scrollY + navHeight + 50; // offset slightly to trigger well

                sections.forEach(section => {
                    const top = section.offsetTop;
                    const height = section.offsetHeight;
                    const id = section.getAttribute('id');

                    if (scrollPos >= top && scrollPos < top + height) {
                        navLinks.forEach(link => {
                            link.classList.remove('active');
                            if (link.getAttribute('href') === `#${id}`) {
                                link.classList.add('active');
                            }
                        });
                    }
                });
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
}

/**
 * 11. Interactive Contact Form with Package Selection
 */
function initContactForm() {
    const contactForm = document.querySelector('#contactForm');
    const selectVoyage = document.querySelector('#voyage');
    const selectButtons = document.querySelectorAll('.select-tier-btn');
    
    if (!contactForm) return;

    // Pre-fill selection based on package click
    selectButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tier = btn.getAttribute('data-tier');
            if (selectVoyage && tier) {
                selectVoyage.value = tier;
                // Trigger change event to ensure float labels trigger correctly
                selectVoyage.dispatchEvent(new Event('change'));
            }
        });
    });

    // Form validation and submit handling
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        const inputs = contactForm.querySelectorAll('input[required], select[required], textarea[required]');
        let firstErrorElement = null;

        inputs.forEach(input => {
            // Find error sibling
            const formGroup = input.closest('.form-group');
            const errorSpan = formGroup ? formGroup.querySelector('.form-error') : null;
            
            if (errorSpan) {
                if (!input.value.trim()) {
                    const labelText = formGroup.querySelector('label') ? formGroup.querySelector('label').textContent : 'field';
                    errorSpan.textContent = `Please enter your ${labelText.toLowerCase()}`;
                    errorSpan.classList.add('visible');
                    isValid = false;
                    if (!firstErrorElement) firstErrorElement = input;
                } else if (input.type === 'email' && !validateEmail(input.value)) {
                    errorSpan.textContent = 'Please enter a valid email address';
                    errorSpan.classList.add('visible');
                    isValid = false;
                    if (!firstErrorElement) firstErrorElement = input;
                } else {
                    errorSpan.textContent = '';
                    errorSpan.classList.remove('visible');
                }
            }
        });

        if (isValid) {
            // Success Transmission Visual Feedback
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Transmitting quest…';
            
            // Simulate API request
            setTimeout(() => {
                showTransmissionToast('Quest received! Pirate crew will contact you via Den Den Mushi 🐌');
                contactForm.reset();
                // Reset select element validation state
                if (selectVoyage) selectVoyage.dispatchEvent(new Event('change'));
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
            }, 1800);
        } else if (firstErrorElement) {
            firstErrorElement.focus();
        }
    });

    // Clean errors on input
    contactForm.querySelectorAll('input, select, textarea').forEach(input => {
        input.addEventListener('input', () => {
            const formGroup = input.closest('.form-group');
            const errorSpan = formGroup ? formGroup.querySelector('.form-error') : null;
            if (errorSpan && errorSpan.classList.contains('visible')) {
                errorSpan.textContent = '';
                errorSpan.classList.remove('visible');
            }
        });
        
        // Dropdowns change event
        input.addEventListener('change', () => {
            const formGroup = input.closest('.form-group');
            const errorSpan = formGroup ? formGroup.querySelector('.form-error') : null;
            if (errorSpan && errorSpan.classList.contains('visible')) {
                errorSpan.textContent = '';
                errorSpan.classList.remove('visible');
            }
        });
    });
}

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

function showTransmissionToast(message) {
    const toast = document.createElement('div');
    toast.textContent = message;
    
    // Style block already injected by initKonamiCode so we can reuse animation
    Object.assign(toast.style, {
        position: 'fixed',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        fontFamily: '"Pirata One", cursive, sans-serif',
        fontSize: '1.5rem',
        color: 'white',
        background: 'rgba(0,0,0,0.85)',
        border: '2px solid var(--gold)',
        padding: '1.5rem 2.5rem',
        borderRadius: '12px',
        zIndex: '9999',
        boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
        animation: 'fadeInOut 4s ease-in-out forwards',
        pointerEvents: 'none'
    });

    document.body.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 4000);
}

/**
 * 12. Interactive Payment Gateway (Bounty Escrow)
 */
function initPaymentGateway() {
    const modal = document.querySelector('#paymentModal');
    const selectButtons = document.querySelectorAll('.select-tier-btn');
    const closeBtn = document.querySelector('#payModalClose');
    const successCloseBtn = document.querySelector('#paymentSuccessClose');
    const successScreen = document.querySelector('#paymentSuccessScreen');
    const tabButtons = document.querySelectorAll('.pay-tab');
    const forms = document.querySelectorAll('.pay-form');
    
    if (!modal) return;
    
    // Open Modal and Populate Data
    selectButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const tier = btn.getAttribute('data-tier');
            let cost = "3,500";
            let berries = "350,000,000";
            
            if (tier === "East Blue") {
                cost = "1,200";
                berries = "120,000,000";
            } else if (tier === "Grand Line") {
                cost = "3,500";
                berries = "350,000,000";
            } else if (tier === "Pirate King") {
                cost = "6,000";
                berries = "600,000,000";
            }
            
            document.querySelector('#summaryVoyage').textContent = `${tier} Voyage`;
            document.querySelector('#summaryCost').textContent = cost;
            document.querySelector('#berryPrice').textContent = berries;
            
            // Reset success screen
            successScreen.classList.remove('visible');
            
            // Show modal
            modal.classList.add('active');
            modal.setAttribute('aria-hidden', 'false');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // Tab switching
    tabButtons.forEach(tab => {
        tab.addEventListener('click', () => {
            tabButtons.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            const targetTab = tab.getAttribute('data-tab');
            forms.forEach(form => {
                if (form.getAttribute('data-method') === targetTab) {
                    form.classList.add('active');
                } else {
                    form.classList.remove('active');
                }
            });
        });
    });
    
    // Submit handler for payment forms
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalHtml = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Escrowing Berries…';
            
            // Simulate processing
            setTimeout(() => {
                const randomId = 'TX-STRWH-' + Math.floor(10000 + Math.random() * 90000);
                document.querySelector('#paymentTxId').textContent = randomId;
                
                successScreen.classList.add('visible');
                form.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalHtml;
            }, 2000);
        });
    });
    
    // Close modal handlers
    const closeModal = () => {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };
    
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (successCloseBtn) successCloseBtn.addEventListener('click', closeModal);
    modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
}

/**
 * 13. Mock Crew Login
 */
function initCrewLogin() {
    const loginBtn = document.querySelector('#crewLoginBtn');
    const mobileLoginBtn = document.querySelector('#mobileCrewLoginBtn');
    const modal = document.querySelector('#loginModal');
    const closeBtn = document.querySelector('#loginModalClose');
    const loginForm = document.querySelector('#loginForm');
    const registerForm = document.querySelector('#registerForm');
    
    const signInContainer = document.querySelector('#signInContainer');
    const signUpContainer = document.querySelector('#signUpContainer');
    const toSignUpLink = document.querySelector('#toSignUpLink');
    const toSignInLink = document.querySelector('#toSignInLink');
    
    if (!modal) return;
    
    const openModal = () => {
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
        if (signInContainer && signUpContainer) {
            signInContainer.style.display = 'block';
            signUpContainer.style.display = 'none';
        }
    };
    
    if (loginBtn) loginBtn.addEventListener('click', openModal);
    if (mobileLoginBtn) mobileLoginBtn.addEventListener('click', openModal);
    
    const closeModal = () => {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };
    
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.querySelector('.modal-backdrop').addEventListener('click', closeModal);
    
    // Toggle login/register containers
    if (toSignUpLink && toSignInLink) {
        toSignUpLink.addEventListener('click', (e) => {
            e.preventDefault();
            signInContainer.style.display = 'none';
            signUpContainer.style.display = 'block';
        });
        
        toSignInLink.addEventListener('click', (e) => {
            e.preventDefault();
            signUpContainer.style.display = 'none';
            signInContainer.style.display = 'block';
        });
    }
    
    // Submit handle for Login
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const usernameInput = loginForm.querySelector('#username');
            const emailInput = loginForm.querySelector('#loginEmail');
            const passwordInput = loginForm.querySelector('#password');
            
            let valid = true;
            
            // Default check credentials
            const isDefaultCaptain = usernameInput.value === 'Captain' && 
                                     emailInput.value === 'srijan@creationpirates.com' && 
                                     passwordInput.value === 'strawhat';
                                     
            // LocalStorage check credentials
            let isRegisteredUser = false;
            let registeredUsername = '';
            try {
                const crewList = JSON.parse(localStorage.getItem('crewList') || '[]');
                const matchedUser = crewList.find(u => u.username === usernameInput.value && 
                                                      u.email === emailInput.value && 
                                                      u.password === passwordInput.value);
                if (matchedUser) {
                    isRegisteredUser = true;
                    registeredUsername = matchedUser.username;
                }
            } catch (err) {
                console.error(err);
            }
            
            if (!isDefaultCaptain && !isRegisteredUser) {
                const userErr = usernameInput.nextElementSibling.nextElementSibling;
                const emailErr = emailInput.nextElementSibling.nextElementSibling;
                const passErr = passwordInput.nextElementSibling.nextElementSibling;
                
                userErr.textContent = 'Invalid username or details';
                userErr.style.opacity = '1';
                emailErr.textContent = 'Invalid email or details';
                emailErr.style.opacity = '1';
                passErr.textContent = 'Invalid passcode or details';
                passErr.style.opacity = '1';
                valid = false;
            } else {
                usernameInput.nextElementSibling.nextElementSibling.style.opacity = '0';
                emailInput.nextElementSibling.nextElementSibling.style.opacity = '0';
                passwordInput.nextElementSibling.nextElementSibling.style.opacity = '0';
            }
            
            if (valid) {
                closeModal();
                const welcomeName = isDefaultCaptain ? 'Captain Srijan' : registeredUsername;
                showTransmissionToast(`Welcome aboard, ${welcomeName}! 👑`);
                
                // Change login buttons in nav to Captain Badge
                if (loginBtn) {
                    loginBtn.outerHTML = `<div class="crew-badge">Ahoy, ${welcomeName}! 👑</div>`;
                }
                if (mobileLoginBtn) {
                    mobileLoginBtn.outerHTML = `<div class="crew-badge" style="margin-top: 1.5rem; margin-bottom: 0.5rem;">Ahoy, ${welcomeName}! 👑</div>`;
                }
            }
        });
        
        loginForm.querySelectorAll('input').forEach(input => {
            input.addEventListener('input', () => {
                const err = input.nextElementSibling.nextElementSibling;
                if (err) err.style.opacity = '0';
            });
        });
    }
    
    // Submit handle for Registration
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const usernameInput = registerForm.querySelector('#regUsername');
            const emailInput = registerForm.querySelector('#regEmail');
            const passwordInput = registerForm.querySelector('#regPassword');
            const confirmPassInput = registerForm.querySelector('#regConfirmPassword');
            
            let valid = true;
            
            registerForm.querySelectorAll('.form-error').forEach(err => err.style.opacity = '0');
            
            // Validate Username
            if (!usernameInput.value.trim()) {
                const err = usernameInput.nextElementSibling.nextElementSibling;
                err.textContent = 'Please choose a username';
                err.style.opacity = '1';
                valid = false;
            }
            
            // Validate Email
            if (!emailInput.value.trim() || !validateEmail(emailInput.value)) {
                const err = emailInput.nextElementSibling.nextElementSibling;
                err.textContent = 'Please enter a valid email address';
                err.style.opacity = '1';
                valid = false;
            }
            
            // Validate Password
            if (!passwordInput.value) {
                const err = passwordInput.nextElementSibling.nextElementSibling;
                err.textContent = 'Please enter a passcode';
                err.style.opacity = '1';
                valid = false;
            }
            
            // Confirm Password matching
            if (passwordInput.value !== confirmPassInput.value) {
                const err = confirmPassInput.nextElementSibling.nextElementSibling;
                err.textContent = 'Passcodes do not match';
                err.style.opacity = '1';
                valid = false;
            }
            
            if (valid) {
                try {
                    const crewList = JSON.parse(localStorage.getItem('crewList') || '[]');
                    
                    if (crewList.some(u => u.username === usernameInput.value)) {
                        const err = usernameInput.nextElementSibling.nextElementSibling;
                        err.textContent = 'Username already registered in the roster';
                        err.style.opacity = '1';
                        return;
                    }
                    
                    crewList.push({
                        username: usernameInput.value,
                        email: emailInput.value,
                        password: passwordInput.value
                    });
                    
                    localStorage.setItem('crewList', JSON.stringify(crewList));
                    
                    showTransmissionToast(`Account created! Welcome to the crew, ${usernameInput.value}! 🏴‍☠️`);
                    
                    registerForm.reset();
                    signInContainer.style.display = 'block';
                    signUpContainer.style.display = 'none';
                    
                } catch (err) {
                    console.error(err);
                }
            }
        });
        
        registerForm.querySelectorAll('input').forEach(input => {
            input.addEventListener('input', () => {
                const err = input.nextElementSibling.nextElementSibling;
                if (err) err.style.opacity = '0';
            });
        });
    }
}

/**
 * 14. Suggestion Box Form
 */
function initSuggestionBox() {
    const form = document.querySelector('#suggestionForm');
    if (!form) return;
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        let firstError = null;
        
        inputs.forEach(input => {
            const formGroup = input.closest('.form-group');
            const errorSpan = formGroup ? formGroup.querySelector('.form-error') : null;
            
            if (errorSpan) {
                if (!input.value.trim()) {
                    const labelText = formGroup.querySelector('label') ? formGroup.querySelector('label').textContent : 'field';
                    errorSpan.textContent = `Please enter your ${labelText.toLowerCase()}`;
                    errorSpan.classList.add('visible');
                    isValid = false;
                    if (!firstError) firstError = input;
                } else if (input.type === 'email' && !validateEmail(input.value)) {
                    errorSpan.textContent = 'Please enter a valid email address';
                    errorSpan.classList.add('visible');
                    isValid = false;
                    if (!firstError) firstError = input;
                } else {
                    errorSpan.textContent = '';
                    errorSpan.classList.remove('visible');
                }
            }
        });
        
        if (isValid) {
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalHtml = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Recording entry…';
            
            setTimeout(() => {
                showTransmissionToast('Entry recorded in the Captain’s Logbook! 📜');
                form.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalHtml;
            }, 1500);
        } else if (firstError) {
            firstError.focus();
        }
    });
    
    // Clean errors on input
    form.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', () => {
            const formGroup = input.closest('.form-group');
            const errorSpan = formGroup ? formGroup.querySelector('.form-error') : null;
            if (errorSpan && errorSpan.classList.contains('visible')) {
                errorSpan.textContent = '';
                errorSpan.classList.remove('visible');
            }
        });
    });
}