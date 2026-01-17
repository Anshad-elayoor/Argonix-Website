// ========================================
// ARGONIX - Interactive Features
// Liquid Glass UI with Gradient Spheres
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    initGradientBackground();
    initScrollAnimations();
    initFAQAccordion();
    initSmoothScroll();
    initCounterAnimation();
    initNavbarScroll();
});

// ========================================
// GRADIENT BACKGROUND WITH PARTICLES
// ========================================

function initGradientBackground() {
    const particlesContainer = document.getElementById('particles-container');
    if (!particlesContainer) return;

    const particleCount = 60;

    // Create initial particles
    for (let i = 0; i < particleCount; i++) {
        createParticle(particlesContainer);
    }

    // Mouse interaction for particles and spheres
    document.addEventListener('mousemove', (e) => {
        const mouseX = (e.clientX / window.innerWidth) * 100;
        const mouseY = (e.clientY / window.innerHeight) * 100;

        // Create temporary particle at mouse position
        createMouseParticle(particlesContainer, mouseX, mouseY);

        // Subtle movement of gradient spheres based on mouse
        moveSpheresOnMouse(e);
    });
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.className = 'particle';

    // Random size (small)
    const size = Math.random() * 3 + 1;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    // Initial position
    resetParticle(particle);

    container.appendChild(particle);

    // Start animation
    animateParticle(particle);
}

function resetParticle(particle) {
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;

    particle.style.left = `${posX}%`;
    particle.style.top = `${posY}%`;
    particle.style.opacity = '0';

    return { x: posX, y: posY };
}

function animateParticle(particle) {
    const pos = resetParticle(particle);
    const duration = Math.random() * 12 + 8;
    const delay = Math.random() * 5;

    setTimeout(() => {
        particle.style.transition = `all ${duration}s linear`;
        particle.style.opacity = Math.random() * 0.4 + 0.1;

        // Move in a slight direction (mostly upward)
        const moveX = pos.x + (Math.random() * 20 - 10);
        const moveY = pos.y - Math.random() * 35;

        particle.style.left = `${moveX}%`;
        particle.style.top = `${moveY}%`;

        // Reset after animation completes
        setTimeout(() => {
            animateParticle(particle);
        }, duration * 1000);
    }, delay * 1000);
}

function createMouseParticle(container, mouseX, mouseY) {
    // Throttle particle creation
    if (Math.random() > 0.3) return;

    const particle = document.createElement('div');
    particle.className = 'particle';

    // Small size
    const size = Math.random() * 4 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    // Position at mouse
    particle.style.left = `${mouseX}%`;
    particle.style.top = `${mouseY}%`;
    particle.style.opacity = '0.5';

    container.appendChild(particle);

    // Animate outward
    requestAnimationFrame(() => {
        particle.style.transition = 'all 2s ease-out';
        particle.style.left = `${mouseX + (Math.random() * 10 - 5)}%`;
        particle.style.top = `${mouseY + (Math.random() * 10 - 5)}%`;
        particle.style.opacity = '0';

        // Remove after animation
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, 2000);
    });
}

function moveSpheresOnMouse(e) {
    const spheres = document.querySelectorAll('.gradient-sphere');
    const glow = document.querySelector('.glow');

    // Calculate mouse position relative to center (-1 to 1)
    const mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    const mouseY = (e.clientY / window.innerHeight - 0.5) * 2;

    // Move each sphere with different intensity
    spheres.forEach((sphere, index) => {
        // Each sphere has different response intensity
        const intensities = [80, 60, 100]; // pixels to move
        const intensity = intensities[index] || 50;

        const offsetX = mouseX * intensity;
        const offsetY = mouseY * intensity;

        // Apply smooth transform
        sphere.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    });

    // Move the glow effect with mouse
    if (glow) {
        const glowX = 50 + (mouseX * 15); // percent
        const glowY = 50 + (mouseY * 15);
        glow.style.left = `${glowX}%`;
        glow.style.top = `${glowY}%`;
    }
}

// ========================================
// SCROLL ANIMATIONS
// ========================================

function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
}

// ========================================
// FAQ ACCORDION
// ========================================

function initFAQAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all items
            faqItems.forEach(i => i.classList.remove('active'));

            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// ========================================
// SMOOTH SCROLL
// ========================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = target.offsetTop - navHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// COUNTER ANIMATION
// ========================================

function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                animateCounter(counter, target);
                counterObserver.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

function animateCounter(element, target) {
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const updateCounter = () => {
        current += increment;
        if (current < target) {
            element.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString();
        }
    };

    updateCounter();
}

// ========================================
// NAVBAR SCROLL EFFECT
// ========================================

function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(10, 10, 10, 0.95)';
            navbar.style.boxShadow = '0 8px 32px rgba(0,0,0,0.6)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.05)';
            navbar.style.boxShadow = '0 8px 32px rgba(0,0,0,0.4)';
        }
    });
}

// ========================================
// MOBILE MENU
// ========================================

const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });
}
