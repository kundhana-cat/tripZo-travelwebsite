// ============================================
// TripZo - Main JavaScript
// ============================================

'use strict';

// ============================================
// Loading Screen
// ============================================
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loading-screen');
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 1500);
});

// ============================================
// Scroll Progress Bar
// ============================================
window.addEventListener('scroll', () => {
    const scrollProgress = document.getElementById('scroll-progress');
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / scrollHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
});

// ============================================
// Navbar Scroll Effect
// ============================================
const navbar = document.getElementById('navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
});

// ============================================
// Mobile Menu Toggle
// ============================================
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close menu when clicking nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ============================================
// Active Nav Link Detection
// ============================================
const navLinks = document.querySelectorAll('.nav-link');

function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

setActiveNavLink();

// ============================================
// Dark Mode Toggle
// ============================================
const darkModeToggle = document.getElementById('dark-mode-toggle');
const body = document.body;

const savedTheme = localStorage.getItem('tripzoDarkMode');
if (savedTheme === 'true') {
    body.classList.add('dark-mode');
    if (darkModeToggle) {
        darkModeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
}

if (darkModeToggle) {
    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        localStorage.setItem('tripzoDarkMode', isDark);
        darkModeToggle.innerHTML = isDark
            ? '<i class="fas fa-sun"></i>'
            : '<i class="fas fa-moon"></i>';
    });
}

// ============================================
// Back to Top Button
// ============================================
const backToTop = document.getElementById('back-to-top');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ============================================
// Smooth Scroll for Anchors
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ============================================
// Scroll Reveal Animation
// ============================================
const revealElements = document.querySelectorAll('.fade-in-up, .fade-in-left, .fade-in-right, .zoom-in, .reveal');

function revealOnScroll() {
    revealElements.forEach(el => {
        const rect = el.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        
        if (rect.top < windowHeight - 80) {
            el.classList.add('active');
            el.style.animationPlayState = 'running';
        }
    });
}

// Pause all animations initially
revealElements.forEach(el => {
    if (!el.classList.contains('hero-content') && !el.classList.contains('fade-in')) {
        el.style.animationPlayState = 'paused';
    }
});

window.addEventListener('scroll', revealOnScroll);
revealOnScroll(); // Run on page load

// ============================================
// Animated Counters
// ============================================
function animateCounter(el, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            el.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            el.textContent = Math.floor(start).toLocaleString();
        }
    }, 16);
}

const counters = document.querySelectorAll('.stat-number');
let countersStarted = false;

function startCounters() {
    if (countersStarted) return;
    
    counters.forEach(counter => {
        const rect = counter.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            const target = parseInt(counter.getAttribute('data-target'));
            animateCounter(counter, target);
            countersStarted = true;
        }
    });
}

window.addEventListener('scroll', startCounters);
startCounters();

// ============================================
// Testimonials Slider
// ============================================
const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevBtn = document.getElementById('prev-testimonial');
const nextBtn = document.getElementById('next-testimonial');
const dotsContainer = document.getElementById('testimonial-dots');

if (testimonialCards.length > 0) {
    let currentTestimonial = 0;
    
    // Create dots
    testimonialCards.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.addEventListener('click', () => showTestimonial(index));
        dotsContainer.appendChild(dot);
    });
    
    const dots = dotsContainer.querySelectorAll('span');
    
    function showTestimonial(index) {
        testimonialCards.forEach(card => card.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        testimonialCards[index].classList.add('active');
        dots[index].classList.add('active');
        currentTestimonial = index;
    }
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
            showTestimonial(currentTestimonial);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
            showTestimonial(currentTestimonial);
        });
    }
    
    // Auto-advance every 5 seconds
    setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(currentTestimonial);
    }, 5000);
    
    // Show first testimonial
    showTestimonial(0);
}

// ============================================
// Newsletter Form Validation
// ============================================
const newsletterForm = document.getElementById('newsletter-form');

if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const emailInput = document.getElementById('newsletter-email');
        const email = emailInput.value.trim();
        
        // Basic email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!email) {
            showMessage('Please enter your email address', 'error');
            emailInput.classList.add('error');
        } else if (!emailRegex.test(email)) {
            showMessage('Please enter a valid email address', 'error');
            emailInput.classList.add('error');
        } else {
            emailInput.classList.remove('error');
            showMessage('Thank you for subscribing! Check your inbox for exclusive deals.', 'success');
            emailInput.value = '';
        }
    });
}

// ============================================
// Booking Form Validation
// ============================================
const bookingForm = document.getElementById('booking-form');

if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        
        // Get form elements
        const fullName = document.getElementById('full-name');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const destination = document.getElementById('destination');
        const travelDate = document.getElementById('travel-date');
        const travelers = document.getElementById('travelers');
        const packageSelect = document.getElementById('package');
        const termsCheckbox = document.getElementById('terms');
        
        // Validation
        if (!fullName || fullName.value.trim() === '') {
            showFieldError(fullName, 'Full name is required');
            isValid = false;
        } else {
            clearFieldError(fullName);
        }
        
        if (!email || !validateEmail(email.value)) {
            showFieldError(email, 'Valid email is required');
            isValid = false;
        } else {
            clearFieldError(email);
        }
        
        if (!phone || phone.value.trim() === '') {
            showFieldError(phone, 'Phone number is required');
            isValid = false;
        } else {
            clearFieldError(phone);
        }
        
        if (!destination || destination.value.trim() === '') {
            showFieldError(destination, 'Destination is required');
            isValid = false;
        } else {
            clearFieldError(destination);
        }
        
        if (!travelDate || travelDate.value === '') {
            showFieldError(travelDate, 'Travel date is required');
            isValid = false;
        } else {
            clearFieldError(travelDate);
        }
        
        if (!travelers || travelers.value < 1) {
            showFieldError(travelers, 'Number of travelers is required');
            isValid = false;
        } else {
            clearFieldError(travelers);
        }
        
        if (!packageSelect || packageSelect.value === '') {
            showFieldError(packageSelect, 'Please select a package');
            isValid = false;
        } else {
            clearFieldError(packageSelect);
        }
        
        if (termsCheckbox && !termsCheckbox.checked) {
            showMessage('Please accept the terms and conditions', 'error');
            isValid = false;
        }
        
        if (isValid) {
            showSuccessPopup();
            bookingForm.reset();
        }
    });
}

// ============================================
// Login Form Validation
// ============================================
const loginForm = document.getElementById('login-form');

if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email');
        const password = document.getElementById('login-password');
        let isValid = true;
        
        if (!email || !validateEmail(email.value)) {
            showFieldError(email, 'Please enter a valid email');
            isValid = false;
        } else {
            clearFieldError(email);
        }
        
        if (!password || password.value.length < 6) {
            showFieldError(password, 'Password must be at least 6 characters');
            isValid = false;
        } else {
            clearFieldError(password);
        }
        
        if (isValid) {
            showMessage('Login successful! Welcome back.', 'success');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        }
    });
}

// ============================================
// Contact Form Validation
// ============================================
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        let isValid = true;
        
        const name = document.getElementById('contact-name');
        const email = document.getElementById('contact-email');
        const subject = document.getElementById('contact-subject');
        const message = document.getElementById('contact-message');
        
        if (!name || name.value.trim() === '') {
            showFieldError(name, 'Name is required');
            isValid = false;
        } else {
            clearFieldError(name);
        }
        
        if (!email || !validateEmail(email.value)) {
            showFieldError(email, 'Valid email is required');
            isValid = false;
        } else {
            clearFieldError(email);
        }
        
        if (!subject || subject.value.trim() === '') {
            showFieldError(subject, 'Subject is required');
            isValid = false;
        } else {
            clearFieldError(subject);
        }
        
        if (!message || message.value.trim() === '') {
            showFieldError(message, 'Message is required');
            isValid = false;
        } else {
            clearFieldError(message);
        }
        
        if (isValid) {
            showMessage('Message sent successfully! We will get back to you within 24 hours.', 'success');
            contactForm.reset();
        }
    });
}

// ============================================
// Package Filter
// ============================================
function initPackageFilter() {
    const filterButtons = document.querySelectorAll('.package-filter-btn');
    const packageCards = document.querySelectorAll('.package-card[data-category]');
    
    if (filterButtons.length === 0) return;
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const category = btn.getAttribute('data-filter');
            
            packageCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category') === category) {
                    card.style.display = 'block';
                    card.style.animation = 'fadeIn 0.5s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

initPackageFilter();

// ============================================
// Gallery Filter & Lightbox
// ============================================
function initGallery() {
    const galleryFilterBtns = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    if (galleryFilterBtns.length === 0) return;
    
    galleryFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            galleryFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeIn 0.5s ease';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const closeLightbox = document.getElementById('close-lightbox');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const caption = item.querySelector('.gallery-caption');
            
            if (lightbox && lightboxImg) {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                if (lightboxCaption) lightboxCaption.textContent = caption ? caption.textContent : '';
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    if (closeLightbox) {
        closeLightbox.addEventListener('click', () => {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        });
    }
    
    if (lightbox) {
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
}

initGallery();

// ============================================
// Countdown Timer
// ============================================
function initCountdown() {
    const countdowns = document.querySelectorAll('[data-countdown]');
    
    countdowns.forEach(countdown => {
        const targetDate = new Date(countdown.getAttribute('data-countdown')).getTime();
        
        function updateCountdown() {
            const now = new Date().getTime();
            const distance = targetDate - now;
            
            if (distance < 0) {
                countdown.innerHTML = '<span class="expired">OFFER EXPIRED</span>';
                return;
            }
            
            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);
            
            const daysEl = countdown.querySelector('[data-days]');
            const hoursEl = countdown.querySelector('[data-hours]');
            const minutesEl = countdown.querySelector('[data-minutes]');
            const secondsEl = countdown.querySelector('[data-seconds]');
            
            if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
            if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
            if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
            if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
        }
        
        updateCountdown();
        setInterval(updateCountdown, 1000);
    });
}

initCountdown();

// ============================================
// Compare Packages (Front-end only)
// ============================================
function initPackageCompare() {
    const compareButtons = document.querySelectorAll('.compare-btn');
    const compareBar = document.getElementById('compare-bar');
    let selectedPackages = [];
    
    if (compareButtons.length === 0) return;
    
    compareButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const packageName = btn.closest('.package-card').querySelector('h3').textContent;
            const packageId = btn.getAttribute('data-id');
            
            if (selectedPackages.includes(packageId)) {
                selectedPackages = selectedPackages.filter(id => id !== packageId);
                btn.classList.remove('active');
                btn.textContent = 'Compare';
            } else if (selectedPackages.length < 3) {
                selectedPackages.push(packageId);
                btn.classList.add('active');
                btn.textContent = 'Added';
            } else {
                showMessage('You can compare up to 3 packages at a time', 'warning');
            }
            
            updateCompareBar();
        });
    });
    
    function updateCompareBar() {
        if (!compareBar) return;
        if (selectedPackages.length >= 2) {
            compareBar.classList.add('show');
        } else {
            compareBar.classList.remove('show');
        }
    }
}

initPackageCompare();

// ============================================
// Typing Effect for Hero
// ============================================
function initTypingEffect() {
    const typingEl = document.querySelector('.typing-text');
    if (!typingEl) return;
    
    const text = typingEl.textContent;
    typingEl.textContent = '';
    typingEl.style.borderRight = '3px solid white';
    
    let i = 0;
    const typeInterval = setInterval(() => {
        if (i < text.length) {
            typingEl.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(typeInterval);
            typingEl.style.borderRight = 'none';
        }
    }, 80);
}

window.addEventListener('load', initTypingEffect);

// ============================================
// Utility Functions
// ============================================

function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

function showFieldError(field, message) {
    if (!field) return;
    field.classList.add('error');
    
    let errorMsg = field.nextElementSibling;
    if (!errorMsg || !errorMsg.classList.contains('error-msg')) {
        errorMsg = document.createElement('span');
        errorMsg.classList.add('error-msg');
        field.parentNode.insertBefore(errorMsg, field.nextSibling);
    }
    errorMsg.textContent = message;
}

function clearFieldError(field) {
    if (!field) return;
    field.classList.remove('error');
    const errorMsg = field.nextElementSibling;
    if (errorMsg && errorMsg.classList.contains('error-msg')) {
        errorMsg.remove();
    }
}

function showMessage(message, type = 'info') {
    const existing = document.querySelector('.toast-message');
    if (existing) existing.remove();
    
    const toast = document.createElement('div');
    toast.className = `toast-message toast-${type}`;
    toast.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

function showSuccessPopup() {
    const popup = document.getElementById('success-popup');
    if (popup) {
        popup.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeSuccessPopup() {
    const popup = document.getElementById('success-popup');
    if (popup) {
        popup.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Close popup on overlay click
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('popup-overlay')) {
        closeSuccessPopup();
    }
    if (e.target.id === 'close-popup') {
        closeSuccessPopup();
    }
});

// ============================================
// Escape key closes modals
// ============================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeSuccessPopup();
        const lightbox = document.getElementById('lightbox');
        if (lightbox) {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

// ============================================
// Toast Styles (injected once)
// ============================================
const toastStyle = document.createElement('style');
toastStyle.textContent = `
    .toast-message {
        position: fixed;
        bottom: 2rem;
        left: 50%;
        transform: translateX(-50%) translateY(100px);
        background: var(--text-dark);
        color: white;
        padding: 1rem 2rem;
        border-radius: 50px;
        font-size: 0.95rem;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        z-index: 9999;
        box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        transition: transform 0.3s ease;
    }
    .toast-message.show {
        transform: translateX(-50%) translateY(0);
    }
    .toast-success { background: var(--success); }
    .toast-error { background: var(--danger); }
    .toast-warning { background: #FF9500; }
    .error-msg { color: var(--danger); font-size: 0.85rem; margin-top: 0.25rem; display: block; }
    input.error, select.error, textarea.error {
        border-color: var(--danger) !important;
    }
`;
document.head.appendChild(toastStyle);
