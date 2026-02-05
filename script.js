// ==========================================
// Navigation & Scroll Behavior
// ==========================================

// Mobile Navigation Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger icon
    const spans = navToggle.querySelectorAll('span');
    if (navMenu.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

// Close mobile menu when clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = navToggle.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    const navHeight = navbar.offsetHeight;
    const targetPosition = section.offsetTop - navHeight;
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
}

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = '';
    const scrollPosition = window.pageYOffset + 200;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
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

// ==========================================
// School Filters
// ==========================================

const filterBtns = document.querySelectorAll('.filter-btn');
const schoolCards = document.querySelectorAll('.school-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        schoolCards.forEach(card => {
            if (filter === 'all') {
                card.style.display = 'block';
                card.style.animation = 'fadeInUp 0.5s ease';
            } else {
                const category = card.getAttribute('data-category');
                if (category === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeInUp 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            }
        });
    });
});

// Open school detail (placeholder function)
function openSchoolDetail(schoolId) {
    alert(`学校详情页面开发中...\n学校ID: ${schoolId}\n\n这里将显示该学校的完整信息：\n- 详细入学要求\n- 课程设置\n- 学费明细\n- 校园设施\n- 联系方式等`);
}

// ==========================================
// FAQ Accordion
// ==========================================

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all FAQ items
        faqItems.forEach(faq => {
            faq.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// ==========================================
// Quiz Modal
// ==========================================

const quizModal = document.getElementById('quizModal');
const quizForm = document.getElementById('quizForm');
const quizResult = document.getElementById('quizResult');

function openQuiz() {
    quizModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    quizForm.style.display = 'flex';
    quizResult.style.display = 'none';
    quizForm.reset();
}

function closeQuiz() {
    quizModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
quizModal.addEventListener('click', (e) => {
    if (e.target === quizModal) {
        closeQuiz();
    }
});

// Quiz form submission
quizForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(quizForm);
    const age = formData.get('age');
    const budget = formData.get('budget');
    const curriculum = formData.get('curriculum');
    const english = formData.get('english');
    
    // Validate all questions answered
    if (!age || !budget || !curriculum || !english) {
        alert('请回答所有问题');
        return;
    }
    
    // Generate recommendations based on answers
    const recommendations = generateRecommendations(age, budget, curriculum, english);
    
    // Hide form, show results
    quizForm.style.display = 'none';
    quizResult.style.display = 'block';
    quizResult.innerHTML = recommendations;
});

function generateRecommendations(age, budget, curriculum, english) {
    let schools = [];
    
    // Logic for school recommendations
    if (curriculum === 'american' || curriculum === 'any') {
        if (budget === 'high') {
            schools.push({
                name: '东京美国学校 (ASIJ)',
                reason: '顶级美式教育，AP课程丰富',
                match: 95
            });
        }
    }
    
    if (curriculum === 'ib' || curriculum === 'any') {
        schools.push({
            name: 'K International School Tokyo',
            reason: '完整IB体系，探究式学习',
            match: 90
        });
        
        if (budget !== 'high') {
            schools.push({
                name: '西町国际学校',
                reason: '小班教学，双语环境，性价比高',
                match: 88
            });
        }
    }
    
    if (curriculum === 'british' || curriculum === 'any') {
        schools.push({
            name: '英国学校东京',
            reason: '纯正英式教育，A-Level课程',
            match: 87
        });
    }
    
    // Sort by match percentage
    schools.sort((a, b) => b.match - a.match);
    
    // Take top 3
    schools = schools.slice(0, 3);
    
    let html = `
        <h3 style="margin-bottom: 1.5rem; color: var(--text-dark);">根据您的需求，我们推荐以下学校：</h3>
    `;
    
    schools.forEach((school, index) => {
        html += `
            <div style="background: white; padding: 1.5rem; border-radius: 12px; margin-bottom: 1rem; box-shadow: var(--shadow-sm);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
                    <h4 style="color: var(--text-dark); margin: 0;">${index + 1}. ${school.name}</h4>
                    <span style="background: var(--primary-color); color: white; padding: 0.25rem 0.75rem; border-radius: 50px; font-size: 0.875rem; font-weight: 600;">${school.match}% 匹配</span>
                </div>
                <p style="color: var(--text-medium); margin: 0;">${school.reason}</p>
            </div>
        `;
    });
    
    html += `
        <div style="margin-top: 2rem; padding: 1.5rem; background: var(--bg-cream); border-radius: 12px; text-align: center;">
            <p style="margin-bottom: 1rem; color: var(--text-medium);">想了解更多这些学校的详细信息？</p>
            <button onclick="closeQuiz(); scrollToSection('contact');" class="btn btn-primary">
                预约免费咨询
            </button>
        </div>
    `;
    
    return html;
}

// ==========================================
// Contact Form
// ==========================================

const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = {
        name: formData.get('name'),
        phone: formData.get('phone'),
        childAge: formData.get('childAge'),
        service: formData.get('service'),
        message: formData.get('message')
    };
    
    // In a real implementation, this would send data to a server
    console.log('Form submission:', data);
    
    // Show success message
    alert(`感谢您的咨询！\n\n我们已收到您的信息：\n姓名：${data.name}\n电话：${data.phone}\n孩子年龄：${data.childAge}\n\n我们会在24小时内与您联系。\n\n如有紧急需求，请直接通过微信联系我们。`);
    
    // Reset form
    contactForm.reset();
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==========================================
// Scroll Animations
// ==========================================

// Intersection Observer for scroll animations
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

// Observe elements for animation
const animatedElements = document.querySelectorAll(
    '.service-card, .school-card, .case-card, .trust-card, .stat-block'
);

animatedElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// ==========================================
// Smooth Scroll for Internal Links
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = targetElement.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==========================================
// Loading Animation
// ==========================================

window.addEventListener('load', () => {
    // Add loaded class to body
    document.body.classList.add('loaded');
    
    // Trigger hero animations
    const heroElements = document.querySelectorAll('.hero-badge, .hero-title, .hero-subtitle, .hero-cta, .hero-stats');
    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

// ==========================================
// Dynamic Stats Counter (Optional Enhancement)
// ==========================================

function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const counter = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(counter);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Trigger counter animation when stats are visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const numbers = entry.target.querySelectorAll('.stat-number');
            numbers.forEach(num => {
                const text = num.textContent;
                const value = parseInt(text.replace(/\D/g, ''));
                if (!isNaN(value)) {
                    num.textContent = '0';
                    animateCounter(num, value);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

// ==========================================
// Utility Functions
// ==========================================

// Debounce function for scroll events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Format phone number (Japanese format)
function formatPhoneNumber(input) {
    const cleaned = input.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{4})(\d{4})$/);
    if (match) {
        return match[1] + '-' + match[2] + '-' + match[3];
    }
    return input;
}

// ==========================================
// Print/Console Welcome Message
// ==========================================

console.log('%c东京国际学校咨询', 'font-size: 24px; font-weight: bold; color: #E85D4A;');
console.log('%c为在东京的华人家庭提供专业的国际学校入学咨询服务', 'font-size: 14px; color: #546E7A;');
console.log('%c联系我们: info@tokyo-school.com', 'font-size: 12px; color: #78909C;');

// ==========================================
// Initialize on DOM Ready
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Website initialized successfully!');
    
    // Add any additional initialization code here
    
    // Example: Log analytics
    // trackPageView();
});
