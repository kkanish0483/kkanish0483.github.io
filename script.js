// DOM selectors for interactive features
const navToggle = document.querySelector('.nav-toggle');
const primaryNav = document.querySelector('.primary-navigation');
const navLinks = document.querySelectorAll('.nav-list a');
const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const nameError = document.getElementById('name-error');
const emailError = document.getElementById('email-error');
const messageError = document.getElementById('message-error');
const formNote = document.getElementById('form-note');

// Toggle mobile navigation menu visibility and update aria attributes.
navToggle.addEventListener('click', () => {
  const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!isExpanded));
  primaryNav.classList.toggle('active');
});

// Close mobile navigation when a navigation link is selected.
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    if (primaryNav.classList.contains('active')) {
      primaryNav.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
});

// Smooth scrolling for anchor links using native behavior and focus management.
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (event) => {
    const targetId = anchor.getAttribute('href').slice(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      event.preventDefault();
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      targetElement.focus({ preventScroll: true });
    }
  });
});

/**
 * Validate the contact form fields and display errors.
 * Returns true when the form is valid.
 */
function validateForm() {
  let isValid = true;

  nameError.textContent = '';
  emailError.textContent = '';
  messageError.textContent = '';
  formNote.textContent = '';

  if (!nameInput.value.trim()) {
    nameError.textContent = 'Please enter your name.';
    isValid = false;
  }

  if (!emailInput.value.trim()) {
    emailError.textContent = 'Please enter an email address.';
    isValid = false;
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
    emailError.textContent = 'Please enter a valid email address.';
    isValid = false;
  }

  if (!messageInput.value.trim()) {
    messageError.textContent = 'Please include a message.';
    isValid = false;
  } else if (messageInput.value.trim().length < 20) {
    messageError.textContent = 'Message should be at least 20 characters.';
    isValid = false;
  }

  return isValid;
}

// Handle form submission with front-end validation only.
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (validateForm()) {
    formNote.textContent = 'Thanks for reaching out! This is a front-end demo form and no message will be sent.';
    contactForm.reset();
    nameInput.focus();
  }
});
