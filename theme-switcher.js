// Advanced Theme Switcher with Immersive Color Schemes
class ThemeSwitcher {
    constructor() {
        this.themes = [
            {
                name: 'matrix',
                displayName: 'Matrix',
                icon: '🟢',
                class: 'matrix-theme'
            },
            {
                name: 'cyberpunk',
                displayName: 'Cyberpunk',
                icon: '🟣',
                class: 'cyberpunk-theme'
            },
            {
                name: 'terminal',
                displayName: 'Terminal',
                icon: '🟡',
                class: 'terminal-theme'
            },
            {
                name: 'quantum',
                displayName: 'Quantum',
                icon: '🔵',
                class: 'quantum-theme'
            }
        ];
        
        this.currentTheme = localStorage.getItem('selectedTheme') || 'matrix';
        this.init();
    }

    init() {
        this.createThemeSwitcher();
        this.applyTheme(this.currentTheme);
        this.addEventListeners();
    }

    createThemeSwitcher() {
        const switcher = document.createElement('div');
        switcher.className = 'theme-switcher';
        
        this.themes.forEach((theme, index) => {
            const button = document.createElement('button');
            button.className = `theme-btn theme-${theme.name} ${theme.name === this.currentTheme ? 'active' : ''}`;
            button.innerHTML = theme.icon;
            button.title = theme.displayName;
            button.setAttribute('data-theme', theme.name);
            
            button.addEventListener('click', () => this.switchTheme(theme.name));
            switcher.appendChild(button);
        });
        
        document.body.appendChild(switcher);
    }

    switchTheme(themeName) {
        if (themeName === this.currentTheme) return;
        
        const oldTheme = this.themes.find(t => t.name === this.currentTheme);
        const newTheme = this.themes.find(t => t.name === themeName);
        
        // Add transition class
        document.body.classList.add('theme-transitioning');
        
        // Remove old theme class
        if (oldTheme) {
            document.body.classList.remove(oldTheme.class);
        }
        
        // Add new theme class
        document.body.classList.add(newTheme.class);
        
        // Update button states
        document.querySelectorAll('.theme-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-theme="${themeName}"]`).classList.add('active');
        
        // Save preference
        localStorage.setItem('selectedTheme', themeName);
        this.currentTheme = themeName;
        
        // Remove transition class after animation
        setTimeout(() => {
            document.body.classList.remove('theme-transitioning');
        }, 800);
        
        // Trigger theme-specific effects
        this.triggerThemeEffects(themeName);
    }

    triggerThemeEffects(themeName) {
        switch(themeName) {
            case 'matrix':
                this.startMatrixRain();
                this.updateTerminalColors('#00ff00');
                break;
            case 'cyberpunk':
                this.startCyberpunkGlitch();
                this.updateTerminalColors('#ff00ff');
                break;
            case 'terminal':
                this.startTerminalFlicker();
                this.updateTerminalColors('#ffb700');
                break;
            case 'quantum':
                this.startQuantumParticles();
                this.updateTerminalColors('#06ffa5');
                break;
        }
    }

    startMatrixRain() {
        // Create matrix rain effect
        const canvas = document.createElement('canvas');
        canvas.style.position = 'fixed';
        canvas.style.top = '0';
        canvas.style.left = '0';
        canvas.style.width = '100%';
        canvas.style.height = '100%';
        canvas.style.pointerEvents = 'none';
        canvas.style.zIndex = '1';
        canvas.id = 'matrix-rain';
        
        // Remove existing matrix rain
        const existing = document.getElementById('matrix-rain');
        if (existing) existing.remove();
        
        document.body.appendChild(canvas);
        const ctx = canvas.getContext('2d');
        
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const matrix = "ABCDEFGHIJKLMNOPQRSTUVWXYZ123456789@#$%^&*()*";
        const matrixArray = matrix.split("");
        
        const fontSize = 10;
        const columns = canvas.width / fontSize;
        
        const drops = [];
        for(let x = 0; x < columns; x++) {
            drops[x] = 1;
        }
        
        const draw = () => {
            ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            ctx.fillStyle = '#00ff00';
            ctx.font = fontSize + 'px monospace';
            
            for(let i = 0; i < drops.length; i++) {
                const text = matrixArray[Math.floor(Math.random() * matrixArray.length)];
                ctx.fillText(text, i * fontSize, drops[i] * fontSize);
                
                if(drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                    drops[i] = 0;
                }
                drops[i]++;
            }
        };
        
        const matrixInterval = setInterval(draw, 35);
        
        // Store interval ID for cleanup
        canvas.matrixInterval = matrixInterval;
    }

    startCyberpunkGlitch() {
        // Add cyberpunk glitch effects to text
        const glitchElements = document.querySelectorAll('.glitch-text, .home-title');
        
        glitchElements.forEach(element => {
            element.style.animation = 'glitch-1 0.3s infinite, glitch-2 0.3s infinite';
        });
    }

    startTerminalFlicker() {
        // Add terminal flicker effect
        const terminalElements = document.querySelectorAll('.terminal-prompt, .typing-text');
        
        terminalElements.forEach(element => {
            element.style.animation = 'flicker 0.15s infinite';
        });
    }

    startQuantumParticles() {
        // Create quantum particle effect
        const particleContainer = document.createElement('div');
        particleContainer.style.position = 'fixed';
        particleContainer.style.top = '0';
        particleContainer.style.left = '0';
        particleContainer.style.width = '100%';
        particleContainer.style.height = '100%';
        particleContainer.style.pointerEvents = 'none';
        particleContainer.style.zIndex = '1';
        particleContainer.id = 'quantum-particles';
        
        // Remove existing particles
        const existing = document.getElementById('quantum-particles');
        if (existing) existing.remove();
        
        document.body.appendChild(particleContainer);
        
        for(let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.style.position = 'absolute';
            particle.style.width = '2px';
            particle.style.height = '2px';
            particle.style.background = '#06ffa5';
            particle.style.borderRadius = '50%';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.boxShadow = '0 0 10px #06ffa5';
            particle.style.animation = `quantum-float ${3 + Math.random() * 4}s infinite ease-in-out`;
            particleContainer.appendChild(particle);
        }
    }

    updateTerminalColors(color) {
        // Update terminal-style elements with theme color
        const terminalElements = document.querySelectorAll('.terminal-prompt, .terminal-cursor, .typing-text');
        terminalElements.forEach(element => {
            element.style.color = color;
        });
    }

    addEventListeners() {
        // Keyboard shortcuts for theme switching
        document.addEventListener('keydown', (e) => {
            if (e.ctrlKey && e.shiftKey) {
                switch(e.key) {
                    case '1':
                        this.switchTheme('matrix');
                        break;
                    case '2':
                        this.switchTheme('cyberpunk');
                        break;
                    case '3':
                        this.switchTheme('terminal');
                        break;
                    case '4':
                        this.switchTheme('quantum');
                        break;
                }
            }
        });
        
        // Cleanup effects when switching away from certain themes
        window.addEventListener('beforeunload', () => {
            this.cleanupEffects();
        });
    }

    cleanupEffects() {
        // Clean up theme-specific effects
        const matrixRain = document.getElementById('matrix-rain');
        const quantumParticles = document.getElementById('quantum-particles');
        
        if (matrixRain && matrixRain.matrixInterval) {
            clearInterval(matrixRain.matrixInterval);
            matrixRain.remove();
        }
        
        if (quantumParticles) {
            quantumParticles.remove();
        }
        
        // Reset animations
        const glitchElements = document.querySelectorAll('.glitch-text, .home-title');
        const terminalElements = document.querySelectorAll('.terminal-prompt, .typing-text');
        
        glitchElements.forEach(element => {
            element.style.animation = '';
        });
        
        terminalElements.forEach(element => {
            element.style.animation = '';
        });
    }
}

// Add custom animations to CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes flicker {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.8; }
    }
    
    @keyframes quantum-float {
        0%, 100% { 
            transform: translate(0, 0) scale(1); 
            opacity: 0.3;
        }
        25% { 
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.5); 
            opacity: 0.8;
        }
        50% { 
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(0.8); 
            opacity: 0.5;
        }
        75% { 
            transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.2); 
            opacity: 0.7;
        }
    }
    
    @keyframes glitch-1 {
        0%, 100% { 
            transform: translate(0); 
            filter: hue-rotate(0deg);
        }
        20% { 
            transform: translate(-2px, 2px); 
            filter: hue-rotate(90deg);
        }
        40% { 
            transform: translate(-2px, -2px); 
            filter: hue-rotate(180deg);
        }
        60% { 
            transform: translate(2px, 2px); 
            filter: hue-rotate(270deg);
        }
        80% { 
            transform: translate(2px, -2px); 
            filter: hue-rotate(360deg);
        }
    }
    
    @keyframes glitch-2 {
        0%, 100% { 
            transform: translate(0); 
            opacity: 1;
        }
        20% { 
            transform: translate(2px, -2px); 
            opacity: 0.8;
        }
        40% { 
            transform: translate(-2px, 2px); 
            opacity: 0.6;
        }
        60% { 
            transform: translate(2px, 2px); 
            opacity: 0.4;
        }
        80% { 
            transform: translate(-2px, -2px); 
            opacity: 0.8;
        }
    }
`;
document.head.appendChild(style);

// Initialize theme switcher when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ThemeSwitcher();
});
