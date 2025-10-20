// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// ===== SMOOTH SCROLLING FOR ANCHOR LINKS =====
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

// ===== FORM VALIDATION (Contact Page) =====
function validateContactForm() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();
            
            // Clear previous errors
            clearErrors();
            
            let isValid = true;
            
            // Name validation
            if (name === '') {
                showError('name', 'Please enter your name');
                isValid = false;
            } else if (name.length < 2) {
                showError('name', 'Name must be at least 2 characters');
                isValid = false;
            }
            
            // Email validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (email === '') {
                showError('email', 'Please enter your email');
                isValid = false;
            } else if (!emailPattern.test(email)) {
                showError('email', 'Please enter a valid email address');
                isValid = false;
            }
            
            // Message validation
            if (message === '') {
                showError('message', 'Please enter a message');
                isValid = false;
            } else if (message.length < 10) {
                showError('message', 'Message must be at least 10 characters long');
                isValid = false;
            }
            
            // If valid, show success message
            if (isValid) {
                showSuccessMessage();
                form.reset();
            }
        });
    }
}

function showError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorDiv = document.createElement('div');
    errorDiv.className = 'error-message';
    errorDiv.textContent = message;
    errorDiv.style.color = '#d32f2f';
    errorDiv.style.fontSize = '0.9rem';
    errorDiv.style.marginTop = '5px';
    field.parentNode.appendChild(errorDiv);
    field.style.borderColor = '#d32f2f';
}

function clearErrors() {
    const errors = document.querySelectorAll('.error-message');
    errors.forEach(error => error.remove());
    
    const inputs = document.querySelectorAll('input, textarea');
    inputs.forEach(input => input.style.borderColor = '');
}

function showSuccessMessage() {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.textContent = '✓ Thank you! Your message has been sent successfully.';
    successDiv.style.cssText = `
        position: fixed;
        top: 120px;
        left: 50%;
        transform: translateX(-50%);
        background: #4caf50;
        color: white;
        padding: 20px 40px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideDown 0.5s ease;
        font-weight: 600;
    `;
    
    document.body.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.style.animation = 'slideUp 0.5s ease';
        setTimeout(() => successDiv.remove(), 500);
    }, 3000);
}

// ===== BUTTON HOVER EFFECTS =====
function addButtonEffects() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ===== LOADING ANIMATION (Fade in elements on scroll) =====
function addScrollAnimations() {
    const elements = document.querySelectorAll('.product-card, .about-preview, .featured-products, .value-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                
                setTimeout(() => {
                    entry.target.style.transition = 'all 0.6s ease';
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, 100);
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });
    
    elements.forEach(element => observer.observe(element));
}

// ===== PARALLAX EFFECT FOR HERO =====
function addParallaxEffect() {
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            hero.style.backgroundPositionY = scrolled * 0.5 + 'px';
        });
    }
}

// ===== ACTIVE PAGE HIGHLIGHT IN NAVIGATION =====
function highlightActivePage() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
}

// ===== ORDER BUTTON CLICK EFFECT =====
function addOrderButtonEffects() {
    const orderButtons = document.querySelectorAll('.btn-primary');
    
    orderButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // If it's an Order button (not a link)
            if (this.tagName === 'BUTTON') {
                e.preventDefault();
                
                // Create ripple effect
                const ripple = document.createElement('span');
                ripple.style.cssText = `
                    position: absolute;
                    width: 20px;
                    height: 20px;
                    background: rgba(255,255,255,0.6);
                    border-radius: 50%;
                    transform: translate(-50%, -50%);
                    animation: ripple 0.6s ease-out;
                    pointer-events: none;
                `;
                
                const rect = this.getBoundingClientRect();
                ripple.style.left = (e.clientX - rect.left) + 'px';
                ripple.style.top = (e.clientY - rect.top) + 'px';
                
                this.style.position = 'relative';
                this.appendChild(ripple);
                
                setTimeout(() => ripple.remove(), 600);
                
                // Show alert
                showOrderAlert();
            }
        });
    });
}

function showOrderAlert() {
    const alertDiv = document.createElement('div');
    alertDiv.textContent = '🎂 Item added to cart! Call us at +264 81 443 8542 to complete your order.';
    alertDiv.style.cssText = `
        position: fixed;
        top: 120px;
        left: 50%;
        transform: translateX(-50%);
        background: #d8a35a;
        color: white;
        padding: 20px 40px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideDown 0.5s ease;
        max-width: 90%;
        text-align: center;
        font-weight: 600;
    `;
    
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.style.animation = 'slideUp 0.5s ease';
        setTimeout(() => alertDiv.remove(), 500);
    }, 4000);
}

// ===== ADD ANIMATION KEYFRAMES TO PAGE =====
function addAnimationStyles() {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideDown {
            from {
                transform: translate(-50%, -100%);
                opacity: 0;
            }
            to {
                transform: translate(-50%, 0);
                opacity: 1;
            }
        }
        
        @keyframes slideUp {
            from {
                transform: translate(-50%, 0);
                opacity: 1;
            }
            to {
                transform: translate(-50%, -100%);
                opacity: 0;
            }
        }
        
        @keyframes ripple {
            to {
                transform: translate(-50%, -50%) scale(10);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// ===== INITIALIZE ALL FEATURES ON PAGE LOAD =====
document.addEventListener('DOMContentLoaded', function() {
    // Run all initialization functions
    validateContactForm();
    addButtonEffects();
    addScrollAnimations();
    addParallaxEffect();
    highlightActivePage();
    addOrderButtonEffects();
    addAnimationStyles();
    
    // Console message for developers
    console.log('%c🍰 Bethany\'s Cake Website Loaded Successfully!', 'color: #d8a35a; font-size: 18px; font-weight: bold;');
    console.log('%cAll interactive features are active:', 'color: #8b4513; font-size: 14px;');
    console.log('✓ Navbar scroll effect');
    console.log('✓ Form validation');
    console.log('✓ Smooth scrolling');
    console.log('✓ Parallax effect');
    console.log('✓ Scroll animations');
    console.log('✓ Button effects');
    console.log('✓ Order functionality');
});

// ===== PREVENT DEFAULT FORM SUBMISSION ON ENTER KEY =====
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
        const form = e.target.closest('form');
        if (form && form.id === 'contactForm') {
            e.preventDefault();
            form.dispatchEvent(new Event('submit'));
        }
    }
});

document.addEventListener('DOMContentLoaded', () => {
  // App icons: show static image by default, swap to .gif on hover if available, otherwise use CSS animation fallback.
  const icons = document.querySelectorAll('.app-icon');
  if (!icons.length) return;

  icons.forEach(img => {
    const staticSrc = img.getAttribute('src');
    const animSrc = img.dataset.animated || staticSrc.replace(/\.(jpe?g|png)$/i, '.gif');

    // Probe whether GIF exists (async)
    const probe = new Image();
    probe.onload = () => img.dataset.hasAnimated = "true";
    probe.onerror = () => img.dataset.hasAnimated = "false";
    probe.src = animSrc;

    // Make keyboard-focusable
    if (!img.hasAttribute('tabindex')) img.setAttribute('tabindex', '0');

    const play = () => {
      if (img.dataset.hasAnimated === "true") {
        img.src = animSrc;
        img.classList.remove('css-animate');
      } else {
        img.classList.add('css-animate');
      }
    };
    const stop = () => {
      img.src = staticSrc;
      img.classList.remove('css-animate');
    };

    img.addEventListener('mouseenter', play);
    img.addEventListener('mouseleave', stop);
    img.addEventListener('focus', play);
    img.addEventListener('blur', stop);
  });
});