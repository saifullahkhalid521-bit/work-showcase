// Utility function for smooth scroll
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function smoothScroll(target) {
    const element = document.querySelector(target);
    if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - offset;
        
        window.scrollTo({
            top: offsetPosition,
            behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });
    }
}

// Navbar scroll effect and accessible responsive navigation
const navbar = document.getElementById('navbar');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.getElementById('primary-navigation');

if (navbar) {
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.pageYOffset > 100);
    }, { passive: true });
}

function setNavigationOpen(isOpen) {
    if (!mobileMenuToggle || !navLinks) return;
    mobileMenuToggle.classList.toggle('active', isOpen);
    navLinks.classList.toggle('active', isOpen);
    mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileMenuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
}

if (mobileMenuToggle && navLinks) {
    mobileMenuToggle.addEventListener('click', () => {
        setNavigationOpen(mobileMenuToggle.getAttribute('aria-expanded') !== 'true');
    });
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setNavigationOpen(false));
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && mobileMenuToggle.getAttribute('aria-expanded') === 'true') {
            setNavigationOpen(false);
            mobileMenuToggle.focus();
        }
    });
    window.addEventListener('resize', () => {
        if (window.innerWidth > 968) setNavigationOpen(false);
    });
}

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = this.getAttribute('href');
        if (target !== '#') {
            smoothScroll(target);
        }
    });
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const animateOnScroll = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            
            // For staggered animations
            if (entry.target.dataset.delay) {
                const delay = parseInt(entry.target.dataset.delay) * 150;
                entry.target.style.transitionDelay = `${delay}ms`;
            }
        }
    });
}, observerOptions) : null;

// Observe all animated elements
const animatedElements = document.querySelectorAll(
    '.service-card, .feature-card, .pricing-card, .gallery-item, .team-card, .individual-service-card, .process-step, [data-animation]'
);

animatedElements.forEach(el => {
    if (animateOnScroll) animateOnScroll.observe(el);
    else el.classList.add('animate');
});

// Hero parallax effect (only on pages with hero section)
const hero = document.querySelector('.hero');
const heroContent = document.querySelector('.hero-content');
const heroStats = document.querySelector('.hero-stats');

if (hero && heroContent && !prefersReducedMotion) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroHeight = hero.offsetHeight;
        
        if (scrolled < heroHeight) {
            const parallaxSpeed = scrolled * 0.5;
            heroContent.style.transform = `translateY(${parallaxSpeed}px)`;
            heroContent.style.opacity = 1 - (scrolled / heroHeight) * 1.5;
            if (heroStats) {
                heroStats.style.transform = `translateY(${parallaxSpeed * 0.3}px)`;
            }
        }
    });
}

// Testimonials slider
class TestimonialsSlider {
    constructor() {
        this.track = document.getElementById('testimonialsTrack');
        this.cards = document.querySelectorAll('.testimonial-card');
        this.prevBtn = document.getElementById('prevTestimonial');
        this.nextBtn = document.getElementById('nextTestimonial');
        this.dotsContainer = document.getElementById('testimonialsDots');
        this.currentIndex = 0;
        this.autoplayInterval = null;
        this.reducedMotion = prefersReducedMotion;
        this.dots = [];
        this.init();
    }
    init() {
        if (!this.track || !this.cards.length) return;
        this.createDots();
        if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.prev());
        if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.next());
        this.track.addEventListener('mouseenter', () => this.stopAutoplay());
        this.track.addEventListener('mouseleave', () => this.startAutoplay());
        this.track.addEventListener('focusin', () => this.stopAutoplay());
        this.track.addEventListener('focusout', () => this.startAutoplay());
        this.updateSlider();
        this.startAutoplay();
    }
    createDots() {
        if (!this.dotsContainer) return;
        this.dotsContainer.replaceChildren();
        this.cards.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'dot';
            dot.setAttribute('aria-label', `Show testimonial ${index + 1}`);
            dot.setAttribute('aria-pressed', String(index === 0));
            dot.addEventListener('click', () => this.goToSlide(index));
            this.dotsContainer.appendChild(dot);
        });
        this.dots = this.dotsContainer.querySelectorAll('.dot');
    }
    updateSlider() {
        this.track.style.transform = `translateX(${-this.currentIndex * 100}%)`;
        this.cards.forEach((card, index) => {
            card.classList.toggle('active', index === this.currentIndex);
            card.setAttribute('aria-hidden', String(index !== this.currentIndex));
        });
        this.dots.forEach((dot, index) => {
            dot.classList.toggle('active', index === this.currentIndex);
            dot.setAttribute('aria-pressed', String(index === this.currentIndex));
        });
    }
    next() { this.currentIndex = (this.currentIndex + 1) % this.cards.length; this.updateSlider(); }
    prev() { this.currentIndex = (this.currentIndex - 1 + this.cards.length) % this.cards.length; this.updateSlider(); }
    goToSlide(index) { this.currentIndex = index; this.updateSlider(); }
    startAutoplay() {
        if (this.reducedMotion || this.cards.length < 2 || this.autoplayInterval) return;
        this.autoplayInterval = setInterval(() => this.next(), 5000);
    }
    stopAutoplay() {
        if (this.autoplayInterval) clearInterval(this.autoplayInterval);
        this.autoplayInterval = null;
    }
}

// Initialize testimonials slider
const testimonialsSlider = new TestimonialsSlider();

// FAQ Accordion with accessible expanded state
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach((item, index) => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!question || !answer) return;
    if (!answer.id) answer.id = `faq-answer-${index + 1}`;
    question.setAttribute('aria-controls', answer.id);
    answer.setAttribute('aria-hidden', String(!item.classList.contains('active')));
    question.setAttribute('aria-expanded', String(item.classList.contains('active')));
    question.addEventListener('click', () => {
        const shouldOpen = !item.classList.contains('active');
        faqItems.forEach(other => {
            other.classList.remove('active');
            const otherAnswer = other.querySelector('.faq-answer');
            if (otherAnswer) otherAnswer.setAttribute('aria-hidden', 'true');
            const otherQuestion = other.querySelector('.faq-question');
            if (otherQuestion) otherQuestion.setAttribute('aria-expanded', 'false');
        });
        item.classList.toggle('active', shouldOpen);
        answer.setAttribute('aria-hidden', String(!shouldOpen));
        question.setAttribute('aria-expanded', String(shouldOpen));
    });
});

// Frontend demonstration forms: validate locally, never imply server submission.
function getLocalDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function handleFormSubmit(formId, successMessage) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.querySelectorAll('input[type="date"]').forEach(input => {
        input.min = getLocalDateString();
    });

    form.addEventListener('submit', event => {
        event.preventDefault();
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }
        const submitBtn = form.querySelector('.btn-submit');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.classList.add('loading');
        }
        window.alert(successMessage);
        form.reset();
        form.querySelectorAll('input[type="date"]').forEach(input => {
            input.min = getLocalDateString();
        });
        if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.classList.remove('loading');
        }
    });
}

handleFormSubmit('bookingForm', 'Demo Booking Request Submitted Successfully! This is a frontend demonstration. No actual appointment has been booked.');
handleFormSubmit('contactForm', 'Demo Message Submitted Successfully! This is a frontend demonstration. No email has been sent.');

// Add hover effect to gallery items
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.zIndex = '10';
    });
    
    item.addEventListener('mouseleave', function() {
        this.style.zIndex = '1';
    });
});

// Service cards 3D tilt effect
const serviceCards = document.querySelectorAll('.service-card');

if (!prefersReducedMotion) {
    serviceCards.forEach(card => {
        card.addEventListener('mousemove', handleCardTilt);
        card.addEventListener('mouseleave', resetCardTilt);
    });
}

function handleCardTilt(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-15px)`;
}

function resetCardTilt(e) {
    const card = e.currentTarget;
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
}

// Pricing cards 3D tilt effect
const pricingCards = document.querySelectorAll('.pricing-card');

if (!prefersReducedMotion) {
    pricingCards.forEach(card => {
        card.addEventListener('mousemove', handlePricingCardTilt);
        card.addEventListener('mouseleave', resetPricingCardTilt);
    });
}

function handlePricingCardTilt(e) {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;
    
    const isFeatured = card.classList.contains('featured');
    const baseTransform = isFeatured ? 'scale(1.05)' : 'scale(1)';
    
    card.style.transform = `${baseTransform} perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-20px)`;
}

function resetPricingCardTilt(e) {
    const card = e.currentTarget;
    const isFeatured = card.classList.contains('featured');
    const baseTransform = isFeatured ? 'scale(1.05)' : 'scale(1)';
    card.style.transform = `${baseTransform} perspective(1000px) rotateX(0) rotateY(0) translateY(0)`;
}

// Counter animation for stats
const statCards = document.querySelectorAll('.stat-card');
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            animateStats();
            statsAnimated = true;
        }
    });
}, { threshold: 0.5 });

statCards.forEach(card => statsObserver.observe(card));

function animateStats() {
    statCards.forEach((card, index) => {
        const valueElement = card.querySelector('h3');
        const finalValue = valueElement.textContent;
        
        // Extract number and suffix
        const match = finalValue.match(/(\d+)([^\d]*)/);
        if (!match) return;
        
        const number = parseInt(match[1]);
        const suffix = match[2];
        if (prefersReducedMotion) {
            valueElement.textContent = finalValue;
            return;
        }
        const duration = 2000;
        const steps = 60;
        const increment = number / steps;
        let current = 0;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= number) {
                valueElement.textContent = finalValue;
                clearInterval(timer);
            } else {
                valueElement.textContent = Math.floor(current) + suffix;
            }
        }, duration / steps);
    });
}

// Add smooth reveal for sections (only sections that aren't hero or page-header)
const revealSections = document.querySelectorAll('section:not(.hero):not(.page-header):not(.stats-overview)');

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

revealSections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    sectionObserver.observe(section);
});

// Add loading animation
window.addEventListener('load', () => {
    if (prefersReducedMotion) return;
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// Tire mark cursor effect (only on hero section)
const heroSection = document.querySelector('.hero');
let lastX = 0;
let lastY = 0;
let lastTime = 0;

if (heroSection && !prefersReducedMotion) {
    heroSection.addEventListener('mousemove', (e) => {
        const currentTime = Date.now();
        const dist = Math.sqrt(Math.pow(e.clientX - lastX, 2) + Math.pow(e.clientY - lastY, 2));

        // Create mark only if moved enough distance and time has passed
        if (currentTime - lastTime > 40 && dist > 15) {
            if (lastX !== 0 && lastY !== 0) {
                const angle = Math.atan2(e.clientY - lastY, e.clientX - lastX) * 180 / Math.PI;
                createTireMark(e.clientX, e.clientY, 0);
            }
            lastX = e.clientX;
            lastY = e.clientY;
            lastTime = currentTime;
        }
    });

    // Reset position on mouse leave to prevent jumping lines
    heroSection.addEventListener('mouseleave', () => {
        lastX = 0;
        lastY = 0;
    });
}

function createTireMark(x, y, angle) {
    const mark = document.createElement('div');
    mark.className = 'tire-mark';
    mark.style.left = x + 'px';
    mark.style.top = y + 'px';
    mark.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
    
    document.body.appendChild(mark);

    setTimeout(() => {
        mark.remove();
    }, 1000);
}

// Lazy load gallery images (if real images are added)
const galleryObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate');
            galleryObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

galleryItems.forEach(item => galleryObserver.observe(item));

// Add keyboard navigation for testimonials
document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea, select, [contenteditable="true"]')) return;
    if (e.key === 'ArrowLeft') {
        testimonialsSlider.prev();
    } else if (e.key === 'ArrowRight') {
        testimonialsSlider.next();
    }
});

// Phone number formatting
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 3) {
                value = `(${value}`;
            } else if (value.length <= 6) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            } else {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
            }
        }
        e.target.value = value;
    });
}

// Add entrance animation for contact items
const contactItems = document.querySelectorAll('.contact-item');
const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateX(0)';
            }, index * 100);
        }
    });
}, { threshold: 0.3 });

contactItems.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    contactObserver.observe(item);
});

// Smooth page transitions - only for internal page links (not external or anchor links)
document.querySelectorAll('a[href$=".html"]').forEach(link => {
    // Skip if it's the current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const linkPage = link.href.split('/').pop();
    
    if (linkPage !== currentPage && link.href.includes(window.location.origin) && !prefersReducedMotion) {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            document.body.style.opacity = '0';
            setTimeout(() => {
                window.location = link.href;
            }, 300);
        });
    }
});

// Performance optimization: Debounce scroll events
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

// Apply debounce to scroll handlers (only if hero exists)
if (hero && heroContent && !prefersReducedMotion) {
    const debouncedParallax = debounce(() => {
        const scrolled = window.pageYOffset;
        const heroHeight = hero.offsetHeight;
        
        if (scrolled < heroHeight) {
            const parallaxSpeed = scrolled * 0.5;
            heroContent.style.transform = `translateY(${parallaxSpeed}px)`;
            heroContent.style.opacity = 1 - (scrolled / heroHeight) * 1.5;
            if (heroStats) {
                heroStats.style.transform = `translateY(${parallaxSpeed * 0.3}px)`;
            }
        }
    }, 10);

    window.addEventListener('scroll', debouncedParallax);
}

console.log('🚗 ProGarage website loaded successfully!');





// Infinite scroll cloning for features (only on pages with features slider)
const featuresTrack = document.querySelector('.features-track');
// Only clone if it's the slider version (has animation data attributes or is in why-choose-us section)
if (featuresTrack && featuresTrack.closest('.why-choose-us')) {
    const cards = featuresTrack.querySelectorAll('.feature-card');
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        // Remove data-delay from clones to avoid duplicate animations
        clone.removeAttribute('data-delay');
        featuresTrack.appendChild(clone);
    });
    
    // Re-observe cloned cards for animations
    const clonedCards = featuresTrack.querySelectorAll('.feature-card:not([data-delay])');
    clonedCards.forEach(el => {
        if (animateOnScroll) animateOnScroll.observe(el);
        else el.classList.add('animate');
    });
}
