// DOM Elements
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.querySelector('.theme-icon');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contact-form');
const modal = document.getElementById('project-modal');
const currentYear = document.getElementById('current-year');

// Set current year
currentYear.textContent = new Date().getFullYear();

// Theme toggle functionality
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    // Update theme icon
    if (document.body.classList.contains('dark-mode')) {
        themeIcon.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
    } else {
        themeIcon.textContent = '🌙';
        localStorage.setItem('theme', 'light');
    }
});

// Check for saved theme preference
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeIcon.textContent = '☀️';
} else if (savedTheme === 'light') {
    document.body.classList.remove('dark-mode');
    themeIcon.textContent = '🌙';
} else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.classList.add('dark-mode');
    themeIcon.textContent = '☀️';
}

// Mobile navigation toggle
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');

    // Hamburger animation
    const bars = navToggle.querySelectorAll('.bar');
    if (navMenu.classList.contains('active')) {
        bars[0].style.transform = 'rotate(-45deg) translate(-5px, 6px)';
        bars[1].style.opacity = '0';
        bars[2].style.transform = 'rotate(45deg) translate(-5px, -6px)';
    } else {
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const bars = navToggle.querySelectorAll('.bar');
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        const bars = navToggle.querySelectorAll('.bar');
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
    }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Update active navigation link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Project data
const projects = [
    {
        id: 1,
        title: "Career Crafter Web Application",
        description: "A comprehensive platform for job seekers to prepare for interviews, apply for positions, and track their career progress.",
        longDescription: "Career Crafter is a full-stack web application built with Python and Streamlit that helps job seekers prepare for interviews, practice coding challenges, and manage their job applications. The platform includes features like resume builder, interview simulator, skill assessment tests, and job tracking dashboard.",
        technologies: ["Python", "Streamlit", "Pandas", "Scikit-learn"],
        category: "Web Application"
    },
    {
        id: 2,
        title: "Advanced Task Manager",
        description: "A productivity application with team collaboration features, analytics, and customizable workflows.",
        longDescription: "This full-stack productivity application offers advanced task management with team collaboration features, real-time analytics, and customizable workflows. Built with modern web technologies, it includes user authentication, role-based permissions, project tracking, and reporting capabilities.",
        technologies: ["React", "Node.js", "MongoDB", "Express"],
        category: "Web Application"
    },
    {
        id: 3,
        title: "E-commerce Platform Prototype",
        description: "A responsive e-commerce website prototype with product catalog, shopping cart, and checkout functionality.",
        longDescription: "A responsive e-commerce platform prototype featuring a modern UI, product catalog with filtering and search, shopping cart functionality, secure checkout process, and admin dashboard. Designed with user experience in mind and optimized for both desktop and mobile devices.",
        technologies: ["HTML/CSS", "JavaScript", "PHP", "MySQL"],
        category: "Web Application"
    },
    {
        id: 4,
        title: "Hotel Room Booking System",
        description: "A dynamic reservation system with real-time availability, pricing, and administrative controls.",
        longDescription: "A comprehensive hotel room booking system with real-time availability checking, dynamic pricing, customer management, and administrative controls. Features include room selection interface, booking calendar, payment integration, confirmation system, and reporting dashboard for hotel staff.",
        technologies: ["Python", "Django", "PostgreSQL", "Bootstrap"],
        category: "Web Application"
    },
    {
        id: 5,
        title: "AI Smart Interview Coach",
        description: "Practice mock interviews with AI feedback on tone, confidence, and body language.",
        longDescription: "An innovative AI-powered interview preparation tool that uses speech recognition and machine learning to analyze user performance during mock interviews. The system provides detailed feedback on speech patterns, confidence levels, and body language to help users improve their interview skills. Personalized improvement tips are generated based on individual performance metrics.",
        technologies: ["HTML", "JavaScript", "Speech Recognition API", "AI Model"],
        category: "AI Application"
    },
    {
        id: 6,
        title: "AI Presentation Generator",
        description: "Enter a topic and automatically generate slides with points, visuals, and speaker notes.",
        longDescription: "A cutting-edge presentation creation tool powered by generative AI. Users simply enter a topic and the system automatically generates a complete presentation with well-structured slides, relevant visuals, and detailed speaker notes. The tool supports exporting to PowerPoint and PDF formats for easy sharing and presentation.",
        technologies: ["HTML", "JavaScript", "GenAI API"],
        category: "AI Application"
    },
    {
        id: 7,
        title: "AI Career Development Guide",
        description: "Find suitable career paths based on interests, resume, and skills with AI analysis.",
        longDescription: "An intelligent career guidance platform that leverages OpenAI's advanced language models to analyze user profiles, interests, and skills to recommend optimal career paths. The system includes a resume analyzer that provides improvement suggestions and a LinkedIn profile enhancer that optimizes profiles for better visibility and opportunities.",
        technologies: ["HTML", "CSS", "JavaScript", "OpenAI API"],
        category: "AI Application"
    },
    {
        id: 8,
        title: "Campus Hub",
        description: "Digital hub for college students to collaborate, share projects, and get AI assistance.",
        longDescription: "A comprehensive digital platform designed for college students to collaborate on projects, share ideas, and access AI-powered assistance for academic work. Features include an AI chat assistant for report generation, automatic PPT building, and intelligent project suggestion system based on user interests and skills.",
        technologies: ["MERN Stack", "Firebase", "PHP"],
        category: "Web Platform"
    },
    {
        id: 9,
        title: "Smart Live Tracking College Bus System",
        description: "Real-time bus tracking with estimated arrival times and alerts.",
        longDescription: "An advanced real-time bus tracking system that utilizes GPS technology and Google Maps API to provide accurate location information and estimated arrival times for college buses. The system sends timely alerts to students and drivers, includes emergency alert functionality, and features route optimization algorithms to improve efficiency and reduce travel time.",
        technologies: ["Node.js", "Google Maps API", "Firebase"],
        category: "Tracking System"
    },
    {
        id: 10,
        title: "Village Market Website",
        description: "A digital marketplace connecting village artisans with wider markets.",
        longDescription: "The Village Market Website is a full-stack e-commerce platform designed to bridge the gap between rural artisans and urban consumers. Utilizing HTML, CSS, JavaScript, and a robust SQL database, it provides a seamless shopping experience for unique, handcrafted village products. Features include product categorization, secure user authentication, shopping cart functionality, and an intuitive admin panel for managing inventory.",
        technologies: ["HTML", "CSS", "JavaScript", "SQL"],
        category: "Web Application"
    }
];

// Open project modal
function openProjectModal(projectId) {
    const project = projects.find(p => p.id === projectId);
    if (!project) return;

    // Update modal content
    document.getElementById('modal-title').textContent = project.title;
    document.getElementById('modal-description').textContent = project.longDescription;

    // Update modal image
    const imagePaths = {
        1: 'assets/projects/career-crafter.svg',
        2: 'assets/projects/task-manager.svg',
        3: 'assets/projects/ecommerce.svg',
        4: 'assets/projects/hotel-booking.svg',
        5: 'assets/projects/interview-coach.svg',
        6: 'assets/projects/presentation-generator.svg',
        7: 'assets/projects/career-guide.svg',
        8: 'assets/projects/campus-hub.svg',
        9: 'assets/projects/bus-tracking.svg',
        10: 'assets/projects/village-market.svg'
    };

    document.getElementById('modal-image').src = imagePaths[projectId];

    // Update tags
    const tagsContainer = document.getElementById('modal-tags');
    tagsContainer.innerHTML = '';

    project.technologies.forEach(tech => {
        const tag = document.createElement('span');
        tag.className = 'project-tag icon-animate';
        tag.textContent = tech;
        tagsContainer.appendChild(tag);
    });

    // Show modal
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Close project modal
function closeProjectModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeProjectModal();
    }
});

// Contact form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form data
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');

    // Simple validation
    if (!name || !email || !subject || !message) {
        alert('Please fill in all fields');
        return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Please enter a valid email address');
        return;
    }

    // Simulate form submission
    const submitBtn = contactForm.querySelector('.form-btn');
    const originalText = submitBtn.textContent;

    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    setTimeout(() => {
        submitBtn.textContent = 'Message Sent!';
        submitBtn.style.background = 'linear-gradient(135deg, #10b981, #059669)';

        // Reset form
        contactForm.reset();

        // Reset button after delay
        setTimeout(() => {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            submitBtn.style.background = 'linear-gradient(135deg, #6366f1, #a855f7, #ec4899)';
        }, 3000);
    }, 1500);
});

// Initialize animations on scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observe elements for animations
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.icon-animate, .icon-pulse, .icon-bounce, .icon-rotate, .floating');
    animateElements.forEach(el => {
        observer.observe(el);
    });
});

// Handle window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        const bars = navToggle.querySelectorAll('.bar');
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
    }
});