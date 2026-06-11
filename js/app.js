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
    if (start === null) start = ts;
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

if (contactForm) {
  const formSuccess = document.getElementById('formSuccess');
  let successTimer = null;

  const showError = (inputId, errorId, message) => {
    const input = document.getElementById(inputId);
    input.style.boxShadow = 'inset 4px 4px 8px #e8c0c0, inset -4px -4px 8px #fff0f0';
    input.setAttribute('aria-invalid', 'true');
    document.getElementById(errorId).textContent = message;
  };

  const clearError = (inputId, errorId) => {
    const input = document.getElementById(inputId);
    input.style.boxShadow = '';
    input.removeAttribute('aria-invalid');
    document.getElementById(errorId).textContent = '';
  };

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
    } else if (
      !/^[\w.+-]+@([\w-]+\.)+[a-z]{2,}$/i.test(contactInfo) &&
      !/^[+]?[\d\s\-()]{9,15}$/.test(contactInfo)
    ) {
      showError('contact-info', 'contactError', 'Email hoặc số điện thoại không hợp lệ.');
      valid = false;
    }

    if (valid) {
      contactForm.reset();
      if (formSuccess) {
        clearTimeout(successTimer);
        formSuccess.classList.remove('hidden');
        successTimer = setTimeout(() => formSuccess.classList.add('hidden'), 5000);
      }
    }
  });
}

// Smooth scroll for all anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const href = anchor.getAttribute('href');
    if (!href || href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (!target) return;
    const navHeight = navbar ? navbar.offsetHeight + 20 : 80;
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});
