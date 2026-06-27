// ============================================
//   WANDERLUST TRAVEL — script.js
//   Features:
//   1. Navbar scroll effect
//   2. Mobile hamburger menu
//   3. FAQ accordion toggle
//   4. Contact form validation
//   5. Gallery lightbox
//   6. Scroll-reveal animations
// ============================================

// ---- 1. NAVBAR SCROLL EFFECT ----
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// ---- 2. MOBILE HAMBURGER MENU ----
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Close mobile menu when a link is clicked
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

// ---- 3. FAQ ACCORDION ----
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  if (question) {
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Close all
      faqItems.forEach(f => f.classList.remove('open'));
      // Toggle clicked
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  }
});

// ---- 4. CONTACT FORM VALIDATION ----
const contactForm = document.getElementById('contactForm');

if (contactForm) {
  const successBanner = document.getElementById('successBanner');

  function showError(fieldId, show) {
    const field = document.getElementById(fieldId);
    const errMsg = document.getElementById(fieldId + 'Error');
    if (!field) return;
    if (show) {
      field.classList.add('error');
      if (errMsg) errMsg.classList.add('show');
    } else {
      field.classList.remove('error');
      if (errMsg) errMsg.classList.remove('show');
    }
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validatePhone(phone) {
    return /^[0-9\+\-\s]{7,15}$/.test(phone.trim());
  }

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();

    const name    = document.getElementById('name');
    const email   = document.getElementById('email');
    const phone   = document.getElementById('phone');
    const dest    = document.getElementById('destination');
    const date    = document.getElementById('travelDate');
    const message = document.getElementById('message');

    let valid = true;

    // Name
    if (!name || name.value.trim().length < 2) {
      showError('name', true); valid = false;
    } else { showError('name', false); }

    // Email
    if (!email || !validateEmail(email.value.trim())) {
      showError('email', true); valid = false;
    } else { showError('email', false); }

    // Phone
    if (phone && phone.value.trim() && !validatePhone(phone.value)) {
      showError('phone', true); valid = false;
    } else { if (phone) showError('phone', false); }

    // Destination
    if (dest && dest.value === '') {
      showError('destination', true); valid = false;
    } else { if (dest) showError('destination', false); }

    // Travel date
    if (date && date.value === '') {
      showError('travelDate', true); valid = false;
    } else { if (date) showError('travelDate', false); }

    // Message
    if (!message || message.value.trim().length < 10) {
      showError('message', true); valid = false;
    } else { showError('message', false); }

    if (valid) {
      if (successBanner) {
        successBanner.classList.add('show');
        successBanner.textContent = '✓ Thank you, ' + (name ? name.value.trim() : '') + '! We will contact you within 24 hours.';
        contactForm.reset();
        setTimeout(() => successBanner.classList.remove('show'), 6000);
      }
    }
  });

  // Live clear errors on input
  contactForm.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('input', () => {
      el.classList.remove('error');
      const errMsg = document.getElementById(el.id + 'Error');
      if (errMsg) errMsg.classList.remove('show');
    });
  });
}

// ---- 5. GALLERY LIGHTBOX ----
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox     = document.getElementById('lightbox');
const lightboxImg  = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

if (galleryItems.length && lightbox && lightboxImg) {
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}

// ---- 6. SCROLL REVEAL ANIMATION ----
const revealEls = document.querySelectorAll(
  '.dest-card, .feature-card, .service-card, .team-card, .test-card, .gallery-item, .faq-item'
);

const revealStyle = document.createElement('style');
revealStyle.textContent = `
  .reveal-hidden {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.55s ease, transform 0.55s ease;
  }
  .reveal-visible {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(revealStyle);

if ('IntersectionObserver' in window) {
  revealEls.forEach((el, i) => {
    el.classList.add('reveal-hidden');
    el.style.transitionDelay = (i % 4) * 0.08 + 's';
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));
}

// ---- ACTIVE NAV LINK HIGHLIGHT ----
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ============================================
//   ANIMATIONS — Added Enhancement
// ============================================

// ---- PAGE LOADER ----
window.addEventListener('load', () => {
  const loader = document.querySelector('.page-loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
    }, 1400);
  }
});

// ---- SCROLL TO TOP BUTTON ----
const scrollTopBtn = document.querySelector('.scroll-top');
if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---- ANIMATED UNDERLINE ON SECTION HEADERS ----
const headings = document.querySelectorAll('.section-header h2');
if ('IntersectionObserver' in window) {
  const headingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('underline-animated');
        headingObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  headings.forEach(h => headingObserver.observe(h));
}

// ---- NUMBER COUNTER ANIMATION for stat cards ----
function animateCounter(el, target, duration) {
  let start = 0;
  const isPlus  = target.includes('+');
  const isStar  = target.includes('★');
  const isK     = target.includes('K');
  const raw = parseFloat(target.replace(/[^0-9.]/g, ''));
  const startTime = performance.now();

  function step(now) {
    const elapsed  = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease     = 1 - Math.pow(1 - progress, 3);
    const current  = Math.floor(ease * raw * 10) / 10;

    let display = '';
    if (isK)    display = current.toFixed(0) + 'K+';
    else if (isStar) display = current.toFixed(1) + '★';
    else if (isPlus) display = current.toFixed(0) + '+';
    else             display = current.toFixed(0);

    el.textContent = display;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

const statNumbers = document.querySelectorAll('.stat-card .number');
if (statNumbers.length && 'IntersectionObserver' in window) {
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = el.textContent.trim();
        animateCounter(el, target, 1800);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.6 });
  statNumbers.forEach(n => counterObserver.observe(n));
}

// ---- SCROLL-TRIGGERED FADE IN (enhanced) ----
const animEls = document.querySelectorAll(
  '.dest-card, .feature-card, .service-card, .team-card, ' +
  '.test-card, .gallery-item, .faq-item, .info-item, ' +
  '.about-img-wrap, .about-text, .contact-info, .contact-form'
);

const fadeStyle = document.createElement('style');
fadeStyle.textContent = `
  .anim-hidden {
    opacity: 0;
    transform: translateY(32px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  .anim-visible {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
`;
document.head.appendChild(fadeStyle);

if ('IntersectionObserver' in window) {
  animEls.forEach((el, i) => {
    el.classList.add('anim-hidden');
    el.style.transitionDelay = (i % 5) * 0.09 + 's';
  });

  const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('anim-visible');
        scrollObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.10 });

  animEls.forEach(el => scrollObserver.observe(el));
}

// ---- TYPING EFFECT on Hero H1 ----
const heroH1 = document.querySelector('.hero-text h1');
if (heroH1) {
  const originalHTML = heroH1.innerHTML;
  heroH1.style.opacity = '1';
  // Just ensure it's visible after a brief delay (CSS handles the animation)
  heroH1.style.animationPlayState = 'running';
}

// ---- PARALLAX on Hero background ----
const heroSection = document.querySelector('.hero');
if (heroSection) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    heroSection.style.backgroundPositionY = `calc(50% + ${scrolled * 0.3}px)`;
  }, { passive: true });
}

// ---- HOVER TILT on destination cards ----
document.querySelectorAll('.dest-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const midX   = rect.width  / 2;
    const midY   = rect.height / 2;
    const rotateX = ((y - midY) / midY) * -5;
    const rotateY = ((x - midX) / midX) *  5;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
  });
});
