/* ==========================================================================
   MAHAA SRIMATHI TELANGANA — Interactive Royal Experience
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileMenu();
  initHeroShowcase();
  initScrollReveal();
  initActiveNavTracking();
  initDistrictPreselect();
  initRegistrationForm();
  initGalleryFiltersAndLightbox();
  initGoldenBokeh();
});

/* --------------------------------------------------------------------------
   1. Sticky Header on Scroll
   -------------------------------------------------------------------------- */
function initStickyHeader() {
  const header = document.getElementById('siteHeader');
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* --------------------------------------------------------------------------
   2. Mobile Navigation Drawer
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileNav');
  if (!toggle || !drawer) return;

  const closeMenu = () => {
    drawer.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');
  };

  toggle.addEventListener('click', () => {
    const isOpen = drawer.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    drawer.setAttribute('aria-hidden', String(!isOpen));
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
}

/* --------------------------------------------------------------------------
   2b. Hero Traditional Portrait Cross-Fade Showcase
   -------------------------------------------------------------------------- */
function initHeroShowcase() {
  const container = document.getElementById('heroShowcase');
  if (!container) return;

  const slides = Array.from(container.querySelectorAll('.hero-slide'));
  const dots = Array.from(container.querySelectorAll('.hero-dot'));
  const chip = document.getElementById('heroCaptionChip');
  if (slides.length < 2) return;

  let current = 0;
  let timer = null;

  const goTo = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === current));
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
    if (chip) {
      chip.textContent = slides[current].getAttribute('data-caption') || '';
    }
  };

  const startAuto = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stopAuto();
    timer = setInterval(() => goTo(current + 1), 5000);
  };

  const stopAuto = () => {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  };

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.getAttribute('data-slide'));
      goTo(idx);
      startAuto();
    });
  });

  container.addEventListener('mouseenter', stopAuto);
  container.addEventListener('mouseleave', startAuto);

  startAuto();
}

/* --------------------------------------------------------------------------
   3. Royal Scroll Reveal Animations (IntersectionObserver)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   4. Active Navigation Link Tracking
   -------------------------------------------------------------------------- */
function initActiveNavTracking() {
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if (!sections.length) return;

  const updateActive = () => {
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
    let currentId = sections[0].id;
    if (nearBottom) {
      currentId = 'contact';
    } else {
      const scrollPos = window.scrollY + 140;
      sections.forEach((sec) => {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.id;
        }
      });
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
}

/* --------------------------------------------------------------------------
   5. District Audition -> Pre-select District in Registration Form
   -------------------------------------------------------------------------- */
function initDistrictPreselect() {
  const districtSelect = document.getElementById('regDistrict');
  const districtGroup = districtSelect ? districtSelect.closest('.form-group') : null;
  const regSection = document.getElementById('register');
  const formEl = document.getElementById('registrationForm');
  const successEl = document.getElementById('regSuccess');

  document.querySelectorAll('[data-select-district]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const city = btn.getAttribute('data-select-district');

      // Show form if user previously completed one
      if (formEl && successEl && successEl.classList.contains('show')) {
        successEl.classList.remove('show');
        formEl.style.display = 'block';
      }

      if (districtSelect && city) {
        districtSelect.value = city;
      }

      if (regSection) {
        regSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }

      if (districtGroup) {
        districtGroup.classList.remove('highlight-pulse');
        void districtGroup.offsetWidth; // trigger reflow
        districtGroup.classList.add('highlight-pulse');
      }

      setTimeout(() => {
        const nameInput = document.getElementById('regName');
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 650);
    });
  });
}

/* --------------------------------------------------------------------------
   6. Registration Form Validation & Royal Confirmation
   -------------------------------------------------------------------------- */
function initRegistrationForm() {
  const form = document.getElementById('registrationForm');
  const successBox = document.getElementById('regSuccess');
  const regIdEl = document.getElementById('regIdCode');
  const summaryEl = document.getElementById('regSuccessSummary');
  const whatsappConfirmBtn = document.getElementById('whatsappConfirmBtn');
  const registerAnotherBtn = document.getElementById('registerAnotherBtn');

  if (!form || !successBox) return;

  const districtCodes = {
    Warangal: 'WGL',
    Khammam: 'KHM',
    Karimnagar: 'KRM',
    Adilabad: 'ADB',
    'Ranga Reddy': 'RRD',
    Mahabubnagar: 'MBN',
    Hyderabad: 'HYD',
  };

  const setError = (id, msg) => {
    const err = document.getElementById(id);
    if (err) err.textContent = msg;
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('regName').value.trim();
    const age = Number(document.getElementById('regAge').value);
    const phone = document.getElementById('regPhone').value.replace(/\D/g, '');
    const email = document.getElementById('regEmail').value.trim();
    const district = document.getElementById('regDistrict').value;
    const talent = document.getElementById('regTalent').value.trim();

    let valid = true;

    if (name.length < 2) {
      setError('errName', 'Please enter your full name.');
      valid = false;
    } else setError('errName', '');

    if (!age || age < 18 || age > 65) {
      setError('errAge', 'Please enter a valid age between 18 and 65.');
      valid = false;
    } else setError('errAge', '');

    if (phone.length < 10 || phone.length > 12) {
      setError('errPhone', 'Please enter a valid 10-digit phone number.');
      valid = false;
    } else setError('errPhone', '');

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('errEmail', 'Please enter a valid email address.');
      valid = false;
    } else setError('errEmail', '');

    if (!district) {
      setError('errDistrict', 'Please select your audition city / district.');
      valid = false;
    } else setError('errDistrict', '');

    if (talent.length < 10) {
      setError('errTalent', 'Please share a brief intro about your traditional talent or passion.');
      valid = false;
    } else setError('errTalent', '');

    if (!valid) return;

    const code = districtCodes[district] || 'TS';
    const rand = String(Math.floor(100 + Math.random() * 900));
    const regId = `MST-${code}-${rand}`;

    // Save locally so the user has a reference
    try {
      const existing = JSON.parse(localStorage.getItem('mst_registrations') || '[]');
      existing.push({ regId, name, age, phone, email, district, talent, submittedAt: new Date().toISOString() });
      localStorage.setItem('mst_registrations', JSON.stringify(existing));
    } catch (_) {
      // Ignore storage errors in restricted browsing modes
    }

    if (regIdEl) regIdEl.textContent = regId;
    if (summaryEl) {
      summaryEl.innerHTML =
        `Thank you, <strong>${escapeHtml(name)}</strong>! Your registration request for the ` +
        `<strong>${escapeHtml(district)}</strong> District Audition has been prepared. ` +
        `Please confirm your slot directly on WhatsApp or call <strong>9966504449</strong> for audition timings and venue details.`;
    }

    const waMsg = encodeURIComponent(
      `Namaskaram! I would like to confirm my registration for Mahaa Srimathi Telangana.\n` +
      `Reference ID: ${regId}\n` +
      `Name: ${name}\n` +
      `Age: ${age}\n` +
      `Phone: ${phone}\n` +
      `Email: ${email}\n` +
      `District: ${district}\n` +
      `Traditional Talent / Intro: ${talent}`
    );
    if (whatsappConfirmBtn) {
      whatsappConfirmBtn.href = `https://wa.me/919966504449?text=${waMsg}`;
    }

    form.style.display = 'none';
    successBox.classList.add('show');
    successBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  if (registerAnotherBtn) {
    registerAnotherBtn.addEventListener('click', () => {
      form.reset();
      successBox.classList.remove('show');
      form.style.display = 'block';
    });
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* --------------------------------------------------------------------------
   7. Gallery Category Filters & Lightbox Viewer
   -------------------------------------------------------------------------- */
function initGalleryFiltersAndLightbox() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const items = Array.from(document.querySelectorAll('.gallery-item'));
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCaption = document.getElementById('lightboxCaption');
  const lbClose = document.getElementById('lightboxClose');
  const lbPrev = document.getElementById('lightboxPrev');
  const lbNext = document.getElementById('lightboxNext');

  if (!items.length) return;

  let activeIndex = 0;

  const getVisibleItems = () => items.filter((it) => !it.classList.contains('hidden'));

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      items.forEach((item) => {
        const cat = item.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        item.classList.toggle('hidden', !show);
      });
    });
  });

  const openLightbox = (item) => {
    if (!lightbox || !lbImg || !lbCaption) return;
    const visible = getVisibleItems();
    activeIndex = visible.indexOf(item);
    const img = item.querySelector('img');
    const title = item.querySelector('h4');
    const tag = item.querySelector('.gallery-overlay span');

    lbImg.src = img ? img.src : '';
    lbImg.alt = img ? img.alt : '';
    lbCaption.textContent = `${tag ? tag.textContent + ' — ' : ''}${title ? title.textContent : ''}`;
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  const navigate = (dir) => {
    const visible = getVisibleItems();
    if (!visible.length) return;
    activeIndex = (activeIndex + dir + visible.length) % visible.length;
    openLightbox(visible[activeIndex]);
  };

  items.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => navigate(-1));
  if (lbNext) lbNext.addEventListener('click', () => navigate(1));

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigate(-1);
    if (e.key === 'ArrowRight') navigate(1);
  });
}

/* --------------------------------------------------------------------------
   8. Subtle Golden Bokeh Floating Particles (Hero Canvas)
   -------------------------------------------------------------------------- */
function initGoldenBokeh() {
  const canvas = document.getElementById('bokehCanvas');
  if (!canvas) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const particles = [];
  const count = window.innerWidth < 768 ? 20 : 38;

  const resize = () => {
    width = canvas.width = canvas.offsetWidth;
    height = canvas.height = canvas.offsetHeight;
  };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.5 + Math.random() * 5.2,
      vy: 0.14 + Math.random() * 0.32,
      vx: (Math.random() - 0.5) * 0.18,
      alpha: 0.12 + Math.random() * 0.38,
      pulse: Math.random() * Math.PI * 2,
      color: Math.random() > 0.25 ? '243, 211, 122' : '212, 175, 55',
    });
  }

  let rafId = null;
  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    for (const p of particles) {
      p.y -= p.vy;
      p.x += p.vx;
      p.pulse += 0.018;

      if (p.y < -20) {
        p.y = height + 20;
        p.x = Math.random() * width;
      }
      if (p.x < -20) p.x = width + 20;
      if (p.x > width + 20) p.x = -20;

      const glowAlpha = p.alpha * (0.65 + 0.35 * Math.sin(p.pulse));
      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2.8);
      grad.addColorStop(0, `rgba(${p.color}, ${glowAlpha})`);
      grad.addColorStop(1, `rgba(${p.color}, 0)`);

      ctx.beginPath();
      ctx.fillStyle = grad;
      ctx.arc(p.x, p.y, p.r * 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
    rafId = requestAnimationFrame(draw);
  };

  draw();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      draw();
    }
  });
}
