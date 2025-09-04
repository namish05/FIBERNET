// Toggle Mobile Navigation
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.innerHTML = navLinks.classList.contains('active') ?
        '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
});

// Sticky Header
window.addEventListener('scroll', () => {
    const header = document.getElementById('header');
    if (window.scrollY > 100) {
        header.classList.add('sticky');
    } else {
        header.classList.remove('sticky');
    }
});

// FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');

    question.addEventListener('click', () => {
        item.classList.toggle('active');
    });
});

// Account Modal
const accountBtn = document.getElementById('account-btn');
const accountModal = document.getElementById('account-modal');
const closeModal = document.querySelector('.close-modal');
const modalTabs = document.querySelectorAll('.modal-tab');
const modalForms = document.querySelectorAll('.modal-form');

accountBtn.addEventListener('click', (e) => {
    e.preventDefault();
    accountModal.style.display = 'flex';
});

closeModal.addEventListener('click', () => {
    accountModal.style.display = 'none';
});

window.addEventListener('click', (e) => {
    if (e.target === accountModal) {
        accountModal.style.display = 'none';
    }
});

// Switch between login and signup forms
modalTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const tabId = tab.getAttribute('data-tab');

        modalTabs.forEach(t => t.classList.remove('active'));
        modalForms.forEach(f => f.classList.remove('active'));

        tab.classList.add('active');
        document.getElementById(`${tabId}-form`).classList.add('active');
    });
});

// Form submission
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Login functionality would be implemented here!');
    accountModal.style.display = 'none';
});

signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Sign up functionality would be implemented here!');
    accountModal.style.display = 'none';
});

// Animation on scroll
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.plan-card, .benefit-box');

    elements.forEach(element => {
        const position = element.getBoundingClientRect();

        if (position.top < window.innerHeight - 100) {
            element.style.opacity = 1;
            element.style.transform = 'translateY(0)';
        }
    });
};

// Initialize elements for animation
document.querySelectorAll('.plan-card, .benefit-box').forEach(element => {
    element.style.opacity = 0;
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

window.addEventListener('scroll', animateOnScroll);
window.addEventListener('load', animateOnScroll);


// Booking Section Functionality
document.addEventListener('DOMContentLoaded', function () {
    const steps = document.querySelectorAll('.step');
    const forms = document.querySelectorAll('.booking-form');
    const step1Next = document.getElementById('step1-next');
    const step2Back = document.getElementById('step2-back');
    const step2Next = document.getElementById('step2-next');
    const step3Back = document.getElementById('step3-back');
    const step3Confirm = document.getElementById('step3-confirm');

    // Move to step 2
    step1Next.addEventListener('click', function () {
        // Basic validation
        const fullname = document.getElementById('fullname').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;

        if (!fullname || !email || !phone) {
            alert('Please fill in all required fields');
            return;
        }

        switchStep(2);
    });

    // Back to step 1
    step2Back.addEventListener('click', function () {
        switchStep(1);
    });

    // Move to step 3
    step2Next.addEventListener('click', function () {
        // Basic validation
        const address = document.getElementById('address-line1').value;
        const city = document.getElementById('city').value;
        const state = document.getElementById('state').value;
        const zipcode = document.getElementById('zipcode').value;
        const type = document.getElementById('installation-type').value;

        if (!address || !city || !state || !zipcode || !type) {
            alert('Please fill in all required fields');
            return;
        }

        // Update summary
        document.getElementById('summary-name').textContent = document.getElementById('fullname').value;
        document.getElementById('summary-email').textContent = document.getElementById('email').value;
        document.getElementById('summary-phone').textContent = document.getElementById('phone').value;

        const addressLine2 = document.getElementById('address-line2').value;
        const fullAddress = `${document.getElementById('address-line1').value}${addressLine2 ? ', ' + addressLine2 : ''}, ${document.getElementById('city').value}, ${document.getElementById('state').value} ${document.getElementById('zipcode').value}`;

        document.getElementById('summary-address').textContent = fullAddress;
        document.getElementById('summary-type').textContent = document.getElementById('installation-type').options[document.getElementById('installation-type').selectedIndex].text;

        switchStep(3);
    });

    // Back to step 2
    step3Back.addEventListener('click', function () {
        switchStep(2);
    });

    // Confirm booking
    step3Confirm.addEventListener('click', function () {
        alert('Your installation has been booked successfully! Our representative will contact you within 24 hours to confirm your appointment.');
        // Here you would typically submit the form data to a server
        resetBookingForm();
        switchStep(1);
    });

    function switchStep(stepNumber) {
        // Update steps
        steps.forEach(step => {
            if (parseInt(step.getAttribute('data-step')) === stepNumber) {
                step.classList.add('active');
            } else if (parseInt(step.getAttribute('data-step')) < stepNumber) {
                step.classList.add('completed');
            } else {
                step.classList.remove('active', 'completed');
            }
        });

        // Show appropriate form
        forms.forEach(form => {
            form.classList.remove('active');
        });

        document.getElementById(`step${stepNumber}-form`).classList.add('active');
    }

    function resetBookingForm() {
        document.getElementById('step1-form').reset();
        document.getElementById('step2-form').reset();
    }
});