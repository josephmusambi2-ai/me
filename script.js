/* ============================================================
   EEWM — Eternal Excellencies Women Ministry
   script.js — Shared JavaScript
   Version: 1.0 | Session 1 of 5
   ============================================================ */

'use strict';

/* ============================================================
   NAVBAR — Scroll behavior & mobile menu
   ============================================================ */
const initNavbar = () => {
  const navbar    = document.querySelector('.navbar');
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (!navbar) return;

  // Scroll: add/remove .scrolled class
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
      navbar.classList.remove('transparent');
    } else {
      navbar.classList.remove('scrolled');
      if (navbar.dataset.transparent === 'true') {
        navbar.classList.add('transparent');
      }
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // run once on load

  // Mobile menu toggle
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    // Close menu when a link is clicked
    mobileMenu.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    // Close menu on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && !mobileMenu.contains(e.target)) {
        hamburger.classList.remove('open');
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  // Mark active nav link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
};

/* ============================================================
   SCROLL REVEAL — Intersection Observer
   ============================================================ */
const initScrollReveal = () => {
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // animate once
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  elements.forEach(el => observer.observe(el));
};

/* ============================================================
   HERO SHIMMER PARTICLES
   ============================================================ */
const initShimmerParticles = () => {
  const container = document.querySelector('.hero-shimmer');
  if (!container) return;

  const count = 35;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'shimmer-particle';

    const x = Math.random() * 100;
    const y = Math.random() * 100;
    const duration = 6 + Math.random() * 8;
    const delay    = Math.random() * 8;
    const size     = 1 + Math.random() * 3;

    particle.style.cssText = `
      left: ${x}%;
      top: ${y}%;
      width: ${size}px;
      height: ${size}px;
      --duration: ${duration}s;
      --delay: ${delay}s;
      animation-delay: ${delay}s;
    `;

    fragment.appendChild(particle);
  }

  container.appendChild(fragment);
};

/* ============================================================
   SMOOTH ANCHOR SCROLL
   ============================================================ */
const initSmoothScroll = () => {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const navHeight = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-height'));
      const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 20;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
};

/* ============================================================
   FORM HANDLING — Contact & Join forms
   ============================================================ */
const initForms = () => {
  const forms = document.querySelectorAll('.eewm-form');

  forms.forEach(form => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const btn     = form.querySelector('[type="submit"]');
      const original = btn.textContent;

      btn.textContent = 'Sending…';
      btn.disabled    = true;

      // Simulate submission (replace with real endpoint later)
      await new Promise(resolve => setTimeout(resolve, 1500));

      btn.textContent = '✓ Sent — God bless you!';
      btn.style.background = 'linear-gradient(135deg, #2d6a4f, #52b788)';

      setTimeout(() => {
        btn.textContent = original;
        btn.disabled    = false;
        btn.style.background = '';
        form.reset();
      }, 4000);
    });
  });
};

/* ============================================================
   STAGGER CHILDREN ANIMATION HELPER
   ============================================================ */
const staggerChildren = (parent, selector = '*', baseDelay = 0.1) => {
  if (!parent) return;
  const children = parent.querySelectorAll(selector);
  children.forEach((child, i) => {
    child.style.transitionDelay = `${baseDelay * i}s`;
    child.classList.add('reveal');
  });
};

/* ============================================================
   GALLERY LIGHTBOX (for events page)
   ============================================================ */
const initGallery = () => {
  const galleryItems = document.querySelectorAll('.gallery-item');
  if (!galleryItems.length) return;

  // Create lightbox
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  lightbox.innerHTML = `
    <div class="lightbox-backdrop"></div>
    <div class="lightbox-content">
      <button class="lightbox-close" aria-label="Close">&times;</button>
      <img class="lightbox-img" src="" alt="">
      <p class="lightbox-caption"></p>
    </div>
  `;
  lightbox.style.cssText = `
    position: fixed; inset: 0; z-index: 9999;
    display: none; align-items: center; justify-content: center;
  `;

  const style = document.createElement('style');
  style.textContent = `
    #lightbox { background: rgba(8,15,36,0.95); }
    #lightbox.active { display: flex; }
    .lightbox-content { position: relative; max-width: 90vw; max-height: 90vh; text-align: center; }
    .lightbox-img { max-width: 100%; max-height: 80vh; object-fit: contain; border: 1px solid rgba(201,168,76,0.3); }
    .lightbox-close {
      position: absolute; top: -2.5rem; right: 0;
      background: none; border: none; color: #C9A84C;
      font-size: 2rem; cursor: pointer; line-height: 1;
    }
    .lightbox-caption { color: rgba(250,246,238,0.6); font-size: 0.8rem; margin-top: 0.75rem; }
  `;

  document.head.appendChild(style);
  document.body.appendChild(lightbox);

  const img     = lightbox.querySelector('.lightbox-img');
  const caption = lightbox.querySelector('.lightbox-caption');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const backdrop = lightbox.querySelector('.lightbox-backdrop');

  const openLightbox = (src, alt) => {
    img.src = src;
    img.alt = alt;
    caption.textContent = alt;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  galleryItems.forEach(item => {
    item.style.cursor = 'pointer';
    item.addEventListener('click', () => {
      const imgEl = item.querySelector('img');
      if (imgEl) openLightbox(imgEl.src, imgEl.alt || 'Gallery image');
    });
  });

  closeBtn.addEventListener('click', closeLightbox);
  backdrop.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
};

/* ============================================================
   COUNTER ANIMATION (for stats)
   ============================================================ */
const initCounters = () => {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;

      const el     = entry.target;
      const target = parseInt(el.dataset.count);
      const suffix = el.dataset.suffix || '';
      const duration = 1800;
      const start = performance.now();

      const animate = (now) => {
        const elapsed  = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const ease     = 1 - Math.pow(1 - progress, 3); // ease-out cubic
        const current  = Math.round(ease * target);

        el.textContent = current.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(animate);
      };

      requestAnimationFrame(animate);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
};

/* ============================================================
   WHATSAPP FLOAT BUTTON
   ============================================================ */
const initWhatsAppFloat = () => {
  const waNumber = '254700000000'; // placeholder — update with real number
  const waMessage = encodeURIComponent('Hello! I would like to know more about EEWM.');

  const btn = document.createElement('a');
  btn.href = `https://wa.me/${waNumber}?text=${waMessage}`;
  btn.target = '_blank';
  btn.rel = 'noopener noreferrer';
  btn.setAttribute('aria-label', 'Chat on WhatsApp');
  btn.innerHTML = `
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  `;

  btn.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    width: 56px;
    height: 56px;
    background: #25D366;
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 20px rgba(37, 211, 102, 0.4);
    z-index: 900;
    transition: all 0.3s ease;
    text-decoration: none;
  `;

  btn.addEventListener('mouseenter', () => {
    btn.style.transform = 'scale(1.1)';
    btn.style.boxShadow = '0 6px 25px rgba(37, 211, 102, 0.6)';
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'scale(1)';
    btn.style.boxShadow = '0 4px 20px rgba(37, 211, 102, 0.4)';
  });

  document.body.appendChild(btn);
};

/* ============================================================
   INIT — Run everything on DOM ready
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initScrollReveal();
  initShimmerParticles();
  initSmoothScroll();
  initForms();
  initGallery();
  initCounters();
  initWhatsAppFloat();
});
