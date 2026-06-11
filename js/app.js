// Sticky navbar shadow on scroll
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// Hamburger menu toggle
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when a nav link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });
}

// Counter animation on scroll
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  if (isNaN(target)) return;
  const duration = 1500;
  let start = null;

  const tick = (ts) => {
    if (!start) start = ts;
    const progress = Math.min((ts - start) / duration, 1);
    el.textContent = Math.floor(progress * target);
    if (progress < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

const statNumbers = document.querySelectorAll('.stat-number');
if (statNumbers.length) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => counterObserver.observe(el));
}

// Contact form validation
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

if (contactForm) {
  function showError(inputId, errorId, message) {
    document.getElementById(inputId).style.boxShadow =
      'inset 4px 4px 8px #e8c0c0, inset -4px -4px 8px #fff0f0';
    document.getElementById(errorId).textContent = message;
  }

  function clearError(inputId, errorId) {
    document.getElementById(inputId).style.boxShadow = '';
    document.getElementById(errorId).textContent = '';
  }

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('name').value.trim();
    const contactInfo = document.getElementById('contact-info').value.trim();

    clearError('name', 'nameError');
    clearError('contact-info', 'contactError');

    if (!name) {
      showError('name', 'nameError', 'Vui lòng nhập họ và tên.');
      valid = false;
    }

    if (!contactInfo) {
      showError('contact-info', 'contactError', 'Vui lòng nhập email hoặc số điện thoại.');
      valid = false;
    } else if (!/^[\w.+-]+@[\w-]+\.[a-z]{2,}$/i.test(contactInfo) && !/^[0-9\s\-+()]{8,15}$/.test(contactInfo)) {
      showError('contact-info', 'contactError', 'Email hoặc số điện thoại không hợp lệ.');
      valid = false;
    }

    if (valid) {
      contactForm.reset();
      formSuccess.classList.remove('hidden');
      setTimeout(() => formSuccess.classList.add('hidden'), 5000);
    }
  });
}
