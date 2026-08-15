/**
 * Global Portfolio Application Logic - Nisarg Bhatt
 * Handles SPA hash routing, smooth screen cross-fade transitions, 
 * responsive mobile navigation, and contact form validation.
 */

document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    initRouting();
    initMobileMenu();
    initContactForm();
}

/* ==========================================
   1. SPA Hash Routing & Screen Transitions
   ========================================== */
const routes = {
    '#home': 'screen-home',
    '#experience': 'screen-experience',
    '#services': 'screen-services',
    '#projects': 'screen-projects',
    '#contact': 'screen-contact'
};

function initRouting() {
    // Listen for hash changes
    window.addEventListener('hashchange', handleRoute);
    
    // Initial route check on page load
    handleRoute();
}

function handleRoute() {
    let hash = window.location.hash || '#home';
    
    // Fallback if hash is invalid
    if (!routes[hash]) {
        hash = '#home';
    }
    
    const targetScreenId = routes[hash];
    switchScreen(targetScreenId);
    updateActiveNavLink(hash);
}

function switchScreen(targetScreenId) {
    const screens = document.querySelectorAll('.screen');
    const targetScreen = document.getElementById(targetScreenId);
    
    if (!targetScreen) return;
    
    // Toggle body class to hide header "Hire Me" button on Home and Contact screens
    if (targetScreenId === 'screen-home' || targetScreenId === 'screen-contact') {
        document.body.classList.add('hide-nav-hire');
    } else {
        document.body.classList.remove('hide-nav-hire');
    }
    
    const currentScreen = document.querySelector('.screen.active');
    
    if (currentScreen === targetScreen) {
        // If already active, just make sure visible class is on
        targetScreen.classList.add('visible');
        return;
    }
    
    // Phase 1: Fade out current active screen
    if (currentScreen) {
        currentScreen.classList.remove('visible');
        
        // Wait for fade transition before hiding (250ms)
        setTimeout(() => {
            currentScreen.classList.remove('active');
            
            // Phase 2: Show and fade in target screen
            showTargetScreen(targetScreen);
        }, 250);
    } else {
        // No current screen, just show directly
        showTargetScreen(targetScreen);
    }
}

function showTargetScreen(targetScreen) {
    targetScreen.classList.add('active');
    
    // Trigger reflow to ensure the transition fires
    targetScreen.offsetHeight;
    
    targetScreen.classList.add('visible');
    
    // Scroll smoothly back to top on page swap
    window.scrollTo({ top: 0, behavior: 'instant' });
}

function updateActiveNavLink(hash) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const linkHash = link.getAttribute('href');
        if (linkHash === hash) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

/* ==========================================
   2. Mobile Navigation Toggle
   ========================================== */
function initMobileMenu() {
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const hireBtn = document.querySelector('.nav-btn-hire');

    if (!menuToggle || !navMenu) return;

    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        navMenu.classList.toggle('active');
        const isOpened = navMenu.classList.contains('active');
        menuToggle.innerHTML = isOpened ? '✕' : '☰';
    });

    // Close menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '☰';
        });
    });

    // Close menu when clicking "Hire Me" button in header
    if (hireBtn) {
        hireBtn.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '☰';
        });
    }

    // Close menu when clicking outside of navMenu and menuToggle
    document.addEventListener('click', (e) => {
        const isOpened = navMenu.classList.contains('active');
        if (isOpened && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '☰';
        }
    });
}

/* ==========================================
   3. Contact Form Submission Simulation
   ========================================== */
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    const formMsg = document.getElementById('form-message');

    if (!contactForm || !formMsg) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Message...';

        // Retrieve values
        const nameVal = document.getElementById('form-name').value.trim();
        const emailVal = document.getElementById('form-email').value.trim();
        const msgVal = document.getElementById('form-msg').value.trim();

        // Perform basic input validation
        if (!nameVal || !emailVal || !msgVal) {
            showFormFeedback('Please fill out all the input fields before sending.', 'error');
            resetSubmitBtn();
            return;
        }

        // Simulate an asynchronous API request (1.5 seconds delay)
        setTimeout(() => {
            showFormFeedback('Thank you for reaching out! Your message has been sent successfully. I will get back to you shortly.', 'success');
            contactForm.reset();
            resetSubmitBtn();
        }, 1500);

        function resetSubmitBtn() {
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
        }
    });

    function showFormFeedback(text, type) {
        formMsg.textContent = text;
        formMsg.className = `form-msg ${type}`;
        
        // Auto-hide feedback message after 6 seconds
        setTimeout(() => {
            formMsg.style.display = 'none';
        }, 6000);
    }
}
