// 3D Milky Way Interactive Effects
class StarField {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.stars = [];
        this.mouseX = 0;
        this.mouseY = 0;
        this.init();
    }

    init() {
        this.resize();
        this.createStars();
        this.animate();
        
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;
        });
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createStars() {
        const starCount = 200;
        for (let i = 0; i < starCount; i++) {
            this.stars.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                z: Math.random() * 1000,
                size: Math.random() * 2,
                color: `hsl(${Math.random() * 60 + 180}, 100%, 70%)`
            });
        }
    }

    animate() {
        this.ctx.fillStyle = 'rgba(10, 10, 15, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.stars.forEach(star => {
            const perspective = 1000 / (1000 - star.z);
            const x = (star.x - this.canvas.width / 2) * perspective + this.canvas.width / 2;
            const y = (star.y - this.canvas.height / 2) * perspective + this.canvas.height / 2;
            const size = star.size * perspective;

            // Mouse interaction
            const dx = this.mouseX - x;
            const dy = this.mouseY - y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const maxDistance = 150;
            
            if (distance < maxDistance) {
                const force = (1 - distance / maxDistance) * 2;
                star.x += dx * force * 0.01;
                star.y += dy * force * 0.01;
            }

            // 3D movement
            star.z -= 2;
            if (star.z <= 0) {
                star.x = Math.random() * this.canvas.width;
                star.y = Math.random() * this.canvas.height;
                star.z = 1000;
            }

            // Draw star
            this.ctx.beginPath();
            this.ctx.fillStyle = star.color;
            this.ctx.shadowBlur = size * 2;
            this.ctx.shadowColor = star.color;
            this.ctx.arc(x, y, size, 0, Math.PI * 2);
            this.ctx.fill();
            this.ctx.shadowBlur = 0;
        });

        requestAnimationFrame(() => this.animate());
    }
}

// Typing effect for hero description
class TypeWriter {
    constructor(element, text, speed = 50) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.index = 0;
        this.type();
    }

    type() {
        if (this.index < this.text.length) {
            this.element.textContent += this.text.charAt(this.index);
            this.index++;
            setTimeout(() => this.type(), this.speed);
        }
    }
}

// Code block interactions
class CodeBlockInteractions {
    constructor() {
        this.codeBlocks = document.querySelectorAll('.code-block');
        this.init();
    }

    init() {
        this.codeBlocks.forEach(block => {
            block.addEventListener('click', () => this.handleClick(block));
            block.addEventListener('mouseenter', () => this.handleHover(block));
            block.addEventListener('mouseleave', () => this.handleLeave(block));
        });
    }

    handleClick(block) {
        const code = block.getAttribute('data-code');
        navigator.clipboard.writeText(code);
        
        // Visual feedback
        block.style.transform = 'scale(1.2) rotate(10deg)';
        block.style.boxShadow = '0 0 30px currentColor';
        
        setTimeout(() => {
            block.style.transform = '';
            block.style.boxShadow = '';
        }, 300);
    }

    handleHover(block) {
        block.style.zIndex = '100';
    }

    handleLeave(block) {
        block.style.zIndex = '';
    }
}

// Glitch effect for title
class GlitchEffect {
    constructor(element) {
        this.element = element;
        this.originalText = element.textContent;
        this.init();
    }

    init() {
        setInterval(() => {
            if (Math.random() < 0.1) {
                this.glitch();
            }
        }, 3000);
    }

    glitch() {
        const glitchText = this.originalText.split('').map((char, i) => {
            if (Math.random() < 0.1) {
                return String.fromCharCode(char.charCodeAt(0) + Math.floor(Math.random() * 10 - 5));
            }
            return char;
        }).join('');

        this.element.textContent = glitchText;
        setTimeout(() => {
            this.element.textContent = this.originalText;
        }, 100);
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize starfield
    const starField = new StarField('starfield');
    
    // Initialize typing effect
    const typedElement = document.querySelector('.typed-text');
    if (typedElement) {
        const text = 'Full Stack Developer & Code Architect specializing in AI-powered web applications, cloud architectures, and immersive digital experiences.';
        new TypeWriter(typedElement, text);
    }
    
    // Initialize code block interactions
    const codeInteractions = new CodeBlockInteractions();
    
    // Initialize glitch effect
    const glitchTitle = document.querySelector('.glitch-text');
    if (glitchTitle) {
        new GlitchEffect(glitchTitle);
    }
    
    // Add floating animation to hero elements
    const heroElements = document.querySelectorAll('.home-text, .home-profile');
    heroElements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.5}s`;
    });
});

// Parallax effect on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallaxElements = document.querySelectorAll('.stars-layer, .nebula');
    
    parallaxElements.forEach((el, index) => {
        const speed = 0.5 + (index * 0.1);
        el.style.transform = `translateY(${scrolled * speed}px)`;
    });
});
