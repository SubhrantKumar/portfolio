const experienceStartDate = new Date(2022, 0, 24);
const today = new Date();
let experienceYears = today.getFullYear() - experienceStartDate.getFullYear();
let experienceMonths = today.getMonth() - experienceStartDate.getMonth();

if (today.getDate() < experienceStartDate.getDate()) {
    experienceMonths--;
}

if (experienceMonths < 0) {
    experienceYears--;
    experienceMonths += 12;
}

const experienceDuration = [
    experienceYears ? `${experienceYears} ${experienceYears === 1 ? 'year' : 'years'}` : '',
    experienceMonths ? `${experienceMonths} ${experienceMonths === 1 ? 'month' : 'months'}` : ''
].filter(Boolean).join(', ');

document.querySelectorAll('.experience-duration').forEach(element => {
    element.textContent = experienceDuration;
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Mobile menu toggle (for future mobile optimization)
const mobileMenuToggle = () => {
    const navMenu = document.querySelector('.nav-menu');
    navMenu.classList.toggle('active');
};

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 6px 12px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
});

// Intersection Observer for fade-in animations on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all project and skill cards
document.querySelectorAll('.skill-card, .project-card, .tech-item').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Add hover glow effect to tech items
document.querySelectorAll('.tech-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 0 30px rgba(255, 127, 63, 0.4)';
    });
    item.addEventListener('mouseleave', function() {
        this.style.boxShadow = '0 4px 6px rgba(0, 31, 63, 0.1)';
    });
});
