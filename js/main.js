/* ============================================================
   SAVIOUR KENTE VENTURES — Main Interaction Logic
   Handles scroll events, mobile navigation, and animations
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  initStore();
  updateCartUI(); // Hydrate persisted cart from localStorage
  initScrollEffects();
  initMobileNav();
  initCounters();

  // Remove loader after a short delay
  setTimeout(() => {
    document.getElementById('page-loader').classList.add('loaded');
  }, 1200);
});

/* ── Scroll Effects & Header ──────────────────────────────── */
function initScrollEffects() {
  const header = document.querySelector('.header');
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const checkScroll = () => {
    // Header styling on scroll
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Reveal elements on scroll
    const windowHeight = window.innerHeight;
    const elementVisible = 100;

    reveals.forEach((reveal) => {
      const elementTop = reveal.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        reveal.classList.add('visible');
      }
    });
  };

  // Initial check
  checkScroll();

  // Throttle scroll event for performance
  let isScrolling = false;
  window.addEventListener('scroll', () => {
    if (!isScrolling) {
      window.requestAnimationFrame(() => {
        checkScroll();
        isScrolling = false;
      });
      isScrolling = true;
    }
  });
}

/* ── Mobile Navigation ────────────────────────────────────── */
function initMobileNav() {
  const toggle = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('.mobile-nav');
  const links = nav.querySelectorAll('a');

  if (!toggle || !nav) return;

  const toggleNav = () => {
    toggle.classList.toggle('active');
    nav.classList.toggle('open');
    if (nav.classList.contains('open')) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  };

  toggle.addEventListener('click', toggleNav);

  links.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      nav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ── Number Counters (About Section) ──────────────────────── */
function initCounters() {
  const statsSection = document.querySelector('.about-stats');
  if (!statsSection) return;

  const counters = document.querySelectorAll('.stat-number');
  const speed = 200; // The lower the slower
  let hasAnimated = false;

  const runCounters = () => {
    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const inc = target / speed;

        if (count < target) {
          counter.innerText = Math.ceil(count + inc);
          setTimeout(updateCount, 10);
        } else {
          counter.innerText = target + (counter.hasAttribute('data-plus') ? '+' : '');
        }
      };
      updateCount();
    });
  };

  // Use Intersection Observer to trigger when visible
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !hasAnimated) {
      runCounters();
      hasAnimated = true;
    }
  }, { threshold: 0.5 });

  observer.observe(statsSection);
}
