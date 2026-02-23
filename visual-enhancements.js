// Visual Enhancements JavaScript

// Typing Effect
class TypeWriter {
    constructor(element, text, speed = 50) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.index = 0;
        this.isDeleting = false;
        this.init();
    }

    init() {
        this.element.textContent = '';
        this.type();
    }

    type() {
        const current = this.text.substring(0, this.index);
        this.element.textContent = current;

        if (!this.isDeleting) {
            if (this.index < this.text.length) {
                this.index++;
                setTimeout(() => this.type(), this.speed);
            } else {
                setTimeout(() => {
                    this.isDeleting = true;
                    this.type();
                }, 2000);
            }
        } else {
            if (this.index > 0) {
                this.index--;
                setTimeout(() => this.type(), this.speed / 2);
            } else {
                this.isDeleting = false;
                setTimeout(() => this.type(), 500);
            }
        }
    }
}

// Dark Mode Toggle
class DarkModeToggle {
    constructor() {
        this.toggle = document.getElementById('theme-toggle');
        this.themeIcon = this.toggle.querySelector('.theme-icon');
        this.init();
    }

    init() {
        // Check for saved theme preference
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-mode');
            this.themeIcon.textContent = '☀️';
        }

        this.toggle.addEventListener('click', () => this.toggleTheme());
    }

    toggleTheme() {
        const isDark = document.body.classList.toggle('dark-mode');
        
        // Update icon
        this.themeIcon.textContent = isDark ? '☀️' : '🌙';
        
        // Save preference
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    }
}

// Scroll Animations
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
        this.init();
    }

    init() {
        // Initial check for elements in view
        this.checkElements();
        
        // Listen for scroll events
        window.addEventListener('scroll', () => this.checkElements());
        
        // Trigger animations for home section immediately
        setTimeout(() => this.triggerHomeAnimations(), 500);
    }

    checkElements() {
        this.elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            const windowHeight = window.innerHeight;

            if (elementTop < windowHeight * 0.8 && elementBottom > 0) {
                element.classList.add('active');
            }
        });
    }

    triggerHomeAnimations() {
        const homeElements = document.querySelectorAll('.home-section .fade-in, .home-section .slide-in-left, .home-section .slide-in-right, .home-section .scale-in');
        homeElements.forEach((element, index) => {
            setTimeout(() => {
                element.classList.add('active');
            }, index * 200);
        });
    }
}

// Smooth Scroll for Navigation
class SmoothScroll {
    constructor() {
        this.links = document.querySelectorAll('a[href^="#"]');
        this.init();
    }

    init() {
        this.links.forEach(link => {
            link.addEventListener('click', (e) => this.handleClick(e));
        });
    }

    handleClick(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const offset = 80; // Account for fixed navbar
            const targetPosition = targetElement.offsetTop - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }
}

// Parallax Effect
class ParallaxEffect {
    constructor() {
        this.elements = document.querySelectorAll('.parallax-element');
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => this.updateParallax());
    }

    updateParallax() {
        const scrolled = window.pageYOffset;
        
        this.elements.forEach(element => {
            const speed = element.dataset.speed || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }
}

// Magnetic Button Effect
class MagneticButton {
    constructor() {
        this.buttons = document.querySelectorAll('.magnetic-btn');
        this.init();
    }

    init() {
        this.buttons.forEach(button => {
            button.addEventListener('mousemove', (e) => this.handleMouseMove(e, button));
            button.addEventListener('mouseleave', (e) => this.handleMouseLeave(e, button));
        });
    }

    handleMouseMove(e, button) {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        const distance = Math.sqrt(x * x + y * y);
        const maxDistance = 100;
        
        if (distance < maxDistance) {
            const strength = (maxDistance - distance) / maxDistance;
            const moveX = x * strength * 0.3;
            const moveY = y * strength * 0.3;
            
            button.style.transform = `translate(${moveX}px, ${moveY}px)`;
        }
    }

    handleMouseLeave(e, button) {
        button.style.transform = 'translate(0, 0)';
    }
}

// Initialize all effects when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize typing effect
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        new TypeWriter(typingElement, typingElement.textContent, 50);
    }

    // Initialize dark mode toggle
    new DarkModeToggle();

    // Initialize scroll animations
    new ScrollAnimations();

    // Initialize smooth scroll
    new SmoothScroll();

    // Initialize parallax effect
    new ParallaxEffect();

    // Initialize magnetic buttons
    new MagneticButton();

    // Add parallax classes to elements
    const heroBackground = document.querySelector('.hero-background');
    const techPattern = document.querySelector('.tech-pattern');
    
    if (heroBackground) {
        heroBackground.classList.add('parallax-element');
        heroBackground.dataset.speed = '0.2';
    }
    
    if (techPattern) {
        techPattern.classList.add('parallax-element');
        techPattern.dataset.speed = '0.3';
    }

    // Add scroll animations to skill cards and other sections
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach(card => card.classList.add('fade-in'));

    const aboutCards = document.querySelectorAll('.about-card');
    aboutCards.forEach(card => card.classList.add('fade-in'));

    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach(item => item.classList.add('slide-in-left'));

    // Add intersection observer for better performance
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in').forEach(el => {
        observer.observe(el);
    });
});

// Add loading animation
window.addEventListener('load', () => {
    // Hide any potential loader
    const loader = document.querySelector('.page-loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1000);
    }
});
