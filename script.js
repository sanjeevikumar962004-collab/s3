// --- MOBILE MENU MAIN TOGGLE ---
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        const icon = menuBtn.querySelector('i');
        
        // Toggle between Hamburger and Close Icon
        if (mobileMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-xmark');
        } else {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
    });
}

// --- STICKY HEADER & SCROLL TO TOP ---
const header = document.getElementById('header');
const scrollBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    // Header Scroll Effect
    if (header) {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    // Scroll to Top Button Visibility
    if (scrollBtn) {
        if (window.scrollY > 500) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    }
});

if (scrollBtn) {
    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// --- FADE IN ANIMATION ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in-up').forEach(el => {
    observer.observe(el);
});

// --- PASSWORD TOGGLE ---
document.addEventListener('DOMContentLoaded', () => {
    const togglePasswords = document.querySelectorAll('.toggle-password');
    togglePasswords.forEach(icon => {
        icon.addEventListener('click', function() {
            const input = this.previousElementSibling;
            if (input && input.tagName === 'INPUT') {
                const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
                input.setAttribute('type', type);
                this.classList.toggle('fa-eye');
                this.classList.toggle('fa-eye-slash');
            }
        });
    });
});

// --- FORM VALIDATION ---
document.addEventListener('DOMContentLoaded', () => {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        form.setAttribute('novalidate', true);

        const handleSubmission = (e) => {
            e.preventDefault();
            
            let isValid = true;
            let errorMessage = '';
            
            const inputs = form.querySelectorAll('input, select, textarea');
            inputs.forEach(i => i.style.borderColor = '#e5e7eb');

            inputs.forEach(input => {
                if (input.type !== 'submit' && input.type !== 'button' && input.type !== 'hidden') {
                    if (!input.value.trim()) {
                        isValid = false;
                        input.style.borderColor = '#ef4444';
                        if (!errorMessage) errorMessage = 'Please fill the form';
                    }
                    if (input.type === 'email' && input.value.trim() !== '') {
                        if (!input.value.includes('@')) {
                            isValid = false;
                            input.style.borderColor = '#ef4444';
                            errorMessage = 'Please enter a valid email address';
                        }
                    }
                }
            });

            if (form.id === 'signupForm') {
                const passInput = form.querySelector('input[name="password"]');
                const confirmPassInput = form.querySelector('input[name="confirm_password"]');
                if (passInput && confirmPassInput) {
                    if (passInput.value !== confirmPassInput.value) {
                        isValid = false;
                        confirmPassInput.style.borderColor = '#ef4444';
                        errorMessage = 'Passwords do not match';
                    }
                }
            }

            if (!isValid) {
                alert(errorMessage);
            } else {
                window.location.href = '404.html';
            }
        };

        form.addEventListener('submit', handleSubmission);
        const buttons = form.querySelectorAll('button');
        buttons.forEach(btn => {
            if(btn.type !== 'submit') {
                btn.addEventListener('click', handleSubmission);
            }
        });
    });
});

// --- UPDATED MOBILE DROPDOWN LOGIC ---
// This section specifically fixes the issue you were facing
document.addEventListener('DOMContentLoaded', () => {
    const mobileDropdownToggles = document.querySelectorAll('.mobile-dropdown-toggle');

    mobileDropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            
            // 1. Find the specific container for this dropdown
            // Using .closest() is safer than .parentElement
            const container = toggle.closest('.mobile-dropdown-container');
            
            // 2. Toggle the active class (Shows/Hides the menu)
            container.classList.toggle('active');
            
            // 3. Rotate the arrow icon (Visual feedback)
            const icon = toggle.querySelector('i');
            if (icon) {
                if (container.classList.contains('active')) {
                    icon.style.transform = 'rotate(180deg)';
                } else {
                    icon.style.transform = 'rotate(0deg)';
                }
            }

            // 4. (Optional) Close other open dropdowns
            document.querySelectorAll('.mobile-dropdown-container').forEach(item => {
                if (item !== container && item.classList.contains('active')) {
                    item.classList.remove('active');
                    // Reset other icons
                    const otherIcon = item.querySelector('.mobile-dropdown-toggle i');
                    if(otherIcon) otherIcon.style.transform = 'rotate(0deg)';
                }
            });
        });
    });
});