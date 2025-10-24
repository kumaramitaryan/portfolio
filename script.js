// Portfolio Data
const portfolioData = {
    projects: [
        {
            id: 1,
            title: 'Desktop Application - AT&T Call Centers',
            description: 'Developed a desktop application used in AT&T call centers and vendor locations for service representatives to handle billing inquiries and service ordering. Involved analysis, design, development, enhancement, and maintenance.',
            technologies: ['C', 'VC++', 'VB Scripting', 'MFC', 'SQL'],
            image: '📞',
            github: '#',
            live: '#'
        },
        {
            id: 2,
            title: 'Telecom Application - UK',
            description: 'Worked on a fully automated, screen-based telecom application for telecommunications throughout UK. Involved complete software development lifecycle from requirement gathering to deployment.',
            technologies: ['C', 'C++', 'Unix', 'SQL', 'Shell Scripting'],
            image: '🌐',
            github: '#',
            live: '#'
        },
        {
            id: 3,
            title: 'Data Science Projects',
            description: 'Developed various data science projects including data analysis with Python, data visualization, and machine learning applications. Focused on extracting insights from complex datasets.',
            technologies: ['Python', 'Data Analysis', 'Machine Learning', 'Data Visualization'],
            image: '📊',
            github: '#',
            live: '#'
        },
        {
            id: 4,
            title: 'System Integration Projects',
            description: 'Led multiple system integration projects involving client liaison, requirement gathering, feasibility evaluation, and component testing. Managed end-to-end project delivery.',
            technologies: ['C++', 'PostgreSQL', 'Pro*C', 'SQL', 'Agile'],
            image: '🔧',
            github: '#',
            live: '#'
        },
        {
            id: 5,
            title: 'Module Development Suite',
            description: 'Worked as Individual Contributor for modules in project suites, engaging from requirement gathering till deployment. Involved analysis, design, development, enhancement, and maintenance.',
            technologies: ['C', 'C++', 'Unix', 'SQL', 'Testing'],
            image: '⚙️',
            github: '#',
            live: '#'
        },
        {
            id: 6,
            title: 'Azure Cloud Solutions',
            description: 'Developed cloud-based solutions using Microsoft Azure platform. Implemented scalable applications with focus on performance and security.',
            technologies: ['Azure', 'C#', '.NET', 'Cloud Computing', 'DevOps'],
            image: '☁️',
            github: '#',
            live: '#'
        }
    ]
};

// DOM Elements
const header = document.getElementById('header');
const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const projectsGrid = document.getElementById('projects-grid');
const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
const currentYear = document.getElementById('current-year');

// Initialize the portfolio
document.addEventListener('DOMContentLoaded', function() {
    initializePortfolio();
});

function initializePortfolio() {
    // Set current year
    currentYear.textContent = new Date().getFullYear();
    
    // Load projects
    loadProjects();
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Initialize skill bars animation
    initializeSkillBars();
}

function initializeEventListeners() {
    // Header scroll effect
    window.addEventListener('scroll', handleScroll);
    
    // Mobile menu toggle
    navToggle.addEventListener('click', toggleMobileMenu);
    
    // Smooth scrolling for navigation links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', handleSmoothScroll);
    });
    
    // Contact form submission
    contactForm.addEventListener('submit', handleContactForm);
    
    // Close mobile menu when clicking on links
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });
}

function handleScroll() {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
}

function closeMobileMenu() {
    navMenu.classList.remove('active');
    navToggle.classList.remove('active');
}

function handleSmoothScroll(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        const offsetTop = targetSection.offsetTop - 70; // Account for fixed header
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

function loadProjects() {
    projectsGrid.innerHTML = '';
    
    portfolioData.projects.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsGrid.appendChild(projectCard);
    });
}

function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card';
    
    card.innerHTML = `
        <div class="project-image-placeholder">
            ${project.image}
        </div>
        <div class="project-content">
            <h3 class="project-title">${project.title}</h3>
            <p class="project-description">${project.description}</p>
            <div class="project-technologies">
                ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
            <div class="project-links">
                <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-link">
                    GitHub
                </a>
                <a href="${project.live}" target="_blank" rel="noopener noreferrer" class="project-link">
                    Live Demo
                </a>
            </div>
        </div>
    `;
    
    return card;
}

function initializeSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    // Create intersection observer for skill bars animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.getAttribute('data-width');
                entry.target.style.width = width + '%';
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

// EmailJS Configuration
(function() {
    emailjs.init("YOUR_PUBLIC_KEY"); // You'll need to replace this with your EmailJS public key
})();

function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message')
    };
    
    // Show loading state
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    
    // Send email using EmailJS
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
        from_name: data.name,
        from_email: data.email,
        message: data.message,
        to_email: 'Kumaramitaryan@gmail.com'
    })
    .then(function(response) {
        console.log('SUCCESS!', response.status, response.text);
        
        // Reset form
        contactForm.reset();
        
        // Show success message
        formStatus.innerHTML = '<p class="success-message">Message sent successfully! I\'ll get back to you soon.</p>';
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Clear status message after 5 seconds
        setTimeout(() => {
            formStatus.innerHTML = '';
        }, 5000);
        
    }, function(error) {
        console.log('FAILED...', error);
        
        // Show error message
        formStatus.innerHTML = '<p class="error-message">Failed to send message. Please try again or contact me directly.</p>';
        
        // Reset button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Clear status message after 5 seconds
        setTimeout(() => {
            formStatus.innerHTML = '';
        }, 5000);
    });
}

// Utility function to add smooth scrolling to all anchor links
document.addEventListener('DOMContentLoaded', function() {
    // Add smooth scrolling to all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Add typing effect to hero title (optional)
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                heroTitle.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // Start typing effect after a short delay
        setTimeout(typeWriter, 1000);
    }
});
