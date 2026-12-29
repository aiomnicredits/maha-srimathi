/* ==========================================================================
   MAHAA SRIMATHI TELANGANA — Royal Palace Interactive Experience
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initRoyalCurtain();
  initFloatingNav();
  initHeroArchShowcase();
  initHeritageTabs();
  initScrollReveals();
  initActiveLinks();
  initDistrictPreselect();
  initRegistrationForm();
  initGallery();
  initDiyaDustCanvas();
  initScrollProgress();
  initCursorLantern();
});

/* --------------------------------------------------------------------------
   A. Opening Royal Curtain Preloader (2 Seconds, Click to Skip)
   -------------------------------------------------------------------------- */
function initRoyalCurtain() {
  const curtain = document.getElementById('royalCurtain');
  if (!curtain) {
    document.body.classList.remove('curtain-lock');
    return;
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    curtain.classList.add('done');
    document.body.classList.remove('curtain-lock');
    return;
  }

  let opened = false;
  const openCurtain = () => {
    if (opened) return;
    opened = true;
    curtain.classList.add('opening');
    document.body.classList.remove('curtain-lock');
    setTimeout(() => {
      curtain.classList.add('done');
    }, 1200);
  };

  setTimeout(openCurtain, 1850);
  curtain.addEventListener('click', openCurtain);
}

/* --------------------------------------------------------------------------
   B. Floating Glassmorphic Nav & Mobile Drawer
   -------------------------------------------------------------------------- */
function initFloatingNav() {
  const nav = document.getElementById('floatingNav');
  const burger = document.getElementById('mobileBurger');
  const drawer = document.getElementById('mobileDrawer');

  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  if (burger && drawer) {
    const close = () => {
      drawer.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
    };
    burger.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      burger.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
    });
    drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  }
}

/* --------------------------------------------------------------------------
   C. Hero Royal Arch 3-Portrait Cross-Fade Showcase
   -------------------------------------------------------------------------- */
function initHeroArchShowcase() {
  const box = document.getElementById('heroArchShowcase');
  const pill = document.getElementById('archCaptionPill');
  const dots = Array.from(document.querySelectorAll('.arch-dot'));
  if (!box) return;

  const slides = Array.from(box.querySelectorAll('.arch-slide'));
  if (slides.length < 2) return;

  let idx = 0;
  let timer = null;

  const show = (i) => {
    idx = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle('active', n === idx));
    dots.forEach((d, n) => d.classList.toggle('active', n === idx));
    if (pill) pill.textContent = slides[idx].getAttribute('data-label') || '';
  };

  const start = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stop();
    timer = setInterval(() => show(idx + 1), 5200);
  };
  const stop = () => { if (timer) { clearInterval(timer); timer = null; } };

  dots.forEach((d) => {
    d.addEventListener('click', () => {
      show(Number(d.getAttribute('data-slide')));
      start();
    });
  });

  box.addEventListener('mouseenter', stop);
  box.addEventListener('mouseleave', start);
  start();
}

/* --------------------------------------------------------------------------
   D. Interactive "3 Pillars of Heritage" Tabs (Smooth Copy & Image Cross-Fade)
   -------------------------------------------------------------------------- */
function initHeritageTabs() {
  const tabs = document.querySelectorAll('.pillar-tab');
  const panel = document.getElementById('pillarPanel');
  const titleEl = document.getElementById('pillarTitle');
  const textEl = document.getElementById('pillarText');
  const tagsEl = document.getElementById('pillarHighlights');
  const mainImg = document.getElementById('pillarMainImg');
  const overlapImg = document.getElementById('pillarOverlapImg');
  if (!tabs.length || !panel) return;

  const content = {
    handloom: {
      title: 'Handloom Silk & Temple Gold',
      text: 'Every contestant celebrates Telangana’s living loom traditions — Pattu Langa Voni half-sarees, Pochampally Ikat, Gadwal, Narayanpet, and Kanjeevaram silk sarees — paired with Kemp temple harams, vaddanams, fragrant jasmine gajras, and auspicious kumkum bindis.',
      tags: ['Pattu Langa Voni', 'Pochampally Ikat', 'Gadwal Zari', 'Temple Jewelry'],
      main: 'assets/langa-voni-duo.jpg',
      overlap: 'assets/royal-mirror-bride.jpg',
    },
    talent: {
      title: 'Classical Art, Dance & Soulful Eloquence',
      text: 'From Kuchipudi and Perini rhythms to Bathukamma folk melodies, storytelling, and heartfelt Telugu expression, the stage honours women whose artistry keeps Telangana’s living culture vibrant across generations.',
      tags: ['Classical Dance', 'Bathukamma Songs', 'Storytelling', 'Stage Grace'],
      main: 'assets/dance-1.jpg',
      overlap: 'assets/marigold-diya-gala.jpg',
    },
    empowerment: {
      title: 'Dignity, Family Values & Leadership',
      text: 'Mahaa Srimathi Telangana empowers homemakers, educators, artists, and entrepreneurs alike — proving that deep-rooted traditional values and fearless modern confidence shine brighter together beneath a royal crown.',
      tags: ['Confidence', 'Community Pride', 'Family Values', 'Statewide Voice'],
      main: 'assets/traditional-pochampally-queen.jpg',
      overlap: 'assets/palace-durbar-hall.jpg',
    },
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-pillar');
      const data = content[key];
      if (!data || tab.classList.contains('active')) return;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      panel.classList.add('switching');
      if (mainImg) mainImg.style.opacity = '0.25';
      if (overlapImg) overlapImg.style.opacity = '0.25';

      setTimeout(() => {
        if (titleEl) titleEl.textContent = data.title;
        if (textEl) textEl.textContent = data.text;
        if (tagsEl) tagsEl.innerHTML = data.tags.map((t) => `<span>${t}</span>`).join('');
        if (mainImg) { mainImg.src = data.main; mainImg.style.opacity = '1'; }
        if (overlapImg) { overlapImg.src = data.overlap; overlapImg.style.opacity = '1'; }
        panel.classList.remove('switching');
      }, 220);
    });
  });
}

/* --------------------------------------------------------------------------
   E. Scroll Reveals & Active Nav Highlighting
   -------------------------------------------------------------------------- */
function initScrollReveals() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('visible'));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
  els.forEach((el) => obs.observe(el));
}

function initActiveLinks() {
  const links = Array.from(document.querySelectorAll('.nav-menu a[href^="#"]'));
  const targets = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (!targets.length) return;

  const update = () => {
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;
    let id = targets[0].id;
    if (nearBottom) {
      id = 'register';
    } else {
      const y = window.scrollY + 150;
      targets.forEach((sec) => { if (sec.offsetTop <= y) id = sec.id; });
    }
    links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/* --------------------------------------------------------------------------
   F. District Invitation Door -> Pre-Select in Form
   -------------------------------------------------------------------------- */
function initDistrictPreselect() {
  const select = document.getElementById('regDistrict');
  const field = select ? select.closest('.field') : null;
  const regSection = document.getElementById('register');
  const form = document.getElementById('registrationForm');
  const done = document.getElementById('regDone');

  document.querySelectorAll('[data-select-district]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const city = btn.getAttribute('data-select-district');

      if (form && done && done.classList.contains('show')) {
        done.classList.remove('show');
        form.style.display = 'block';
      }
      if (select && city) select.value = city;
      if (regSection) regSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (field) {
        field.classList.remove('pulse');
        void field.offsetWidth;
        field.classList.add('pulse');
      }
      setTimeout(() => {
        const nameInput = document.getElementById('regName');
        if (nameInput) nameInput.focus({ preventScroll: true });
      }, 650);
    });
  });
}

/* --------------------------------------------------------------------------
   G. Registration Form Validation & WhatsApp Handoff
   -------------------------------------------------------------------------- */
function initRegistrationForm() {
  const form = document.getElementById('registrationForm');
  const done = document.getElementById('regDone');
  const refCode = document.getElementById('regRefCode');
  const summary = document.getElementById('regDoneSummary');
  const waBtn = document.getElementById('waConfirmLink');
  const resetBtn = document.getElementById('regResetBtn');
  if (!form || !done) return;

  const codes = {
    Warangal: 'WGL',
    Khammam: 'KHM',
    Karimnagar: 'KRM',
    Adilabad: 'ADB',
    'Ranga Reddy': 'RRD',
    Mahabubnagar: 'MBN',
    Hyderabad: 'HYD',
  };
  const setErr = (id, msg) => { const el = document.getElementById(id); if (el) el.textContent = msg; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const age = Number(document.getElementById('regAge').value);
    const phone = document.getElementById('regPhone').value.replace(/\D/g, '');
    const email = document.getElementById('regEmail').value.trim();
    const district = document.getElementById('regDistrict').value;
    const talent = document.getElementById('regTalent').value.trim();

    let ok = true;
    if (name.length < 2) { setErr('errName', 'Please enter your full name.'); ok = false; } else setErr('errName', '');
    if (!age || age < 18 || age > 65) { setErr('errAge', 'Enter a valid age (18–65).'); ok = false; } else setErr('errAge', '');
    if (phone.length < 10 || phone.length > 12) { setErr('errPhone', 'Enter a valid 10-digit phone number.'); ok = false; } else setErr('errPhone', '');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setErr('errEmail', 'Enter a valid email address.'); ok = false; } else setErr('errEmail', '');
    if (!district) { setErr('errDistrict', 'Please select your district.'); ok = false; } else setErr('errDistrict', '');
    if (talent.length < 10) { setErr('errTalent', 'Share a brief introduction & traditional talent.'); ok = false; } else setErr('errTalent', '');
    if (!ok) return;

    const id = `MST-${codes[district] || 'TS'}-${Math.floor(100 + Math.random() * 900)}`;
    try {
      const saved = JSON.parse(localStorage.getItem('mst_registrations') || '[]');
      saved.push({ id, name, age, phone, email, district, talent, at: new Date().toISOString() });
      localStorage.setItem('mst_registrations', JSON.stringify(saved));
    } catch (_) {}

    if (refCode) refCode.textContent = id;
    if (summary) {
      summary.innerHTML = `Namaskaram, <strong>${esc(name)}</strong>! Your royal invitation request for <strong>${esc(district)}</strong> has been prepared. Confirm your audition slot on WhatsApp or call <strong>9966504449</strong>.`;
    }
    if (waBtn) {
      const msg = encodeURIComponent(
        `Namaskaram! I would like to confirm my Mahaa Srimathi Telangana registration.\nReference ID: ${id}\nName: ${name}\nAge: ${age}\nPhone: ${phone}\nEmail: ${email}\nDistrict: ${district}\nTalent / Intro: ${talent}`
      );
      waBtn.href = `https://wa.me/919966504449?text=${msg}`;
    }

    form.style.display = 'none';
    done.classList.add('show');
    done.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      done.classList.remove('show');
      form.style.display = 'block';
    });
  }
}

/* --------------------------------------------------------------------------
   H. Masonry Gallery Filters & Lightbox
   -------------------------------------------------------------------------- */
function initGallery() {
  const tabs = document.querySelectorAll('.g-tab');
  const tiles = Array.from(document.querySelectorAll('.gallery-tile'));
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCaption');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  if (!tiles.length) return;

  let current = 0;
  const visibleTiles = () => tiles.filter((t) => !t.classList.contains('hidden'));

  tabs.forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.getAttribute('data-filter');
      tabs.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      tiles.forEach((t) => t.classList.toggle('hidden', !(f === 'all' || t.getAttribute('data-category') === f)));
    });
  });

  const open = (tile) => {
    const list = visibleTiles();
    current = list.indexOf(tile);
    const img = tile.querySelector('img');
    const tag = tile.querySelector('.gallery-meta span');
    const h4 = tile.querySelector('.gallery-meta h4');
    if (lbImg) { lbImg.src = img ? img.src : ''; lbImg.alt = img ? img.alt : ''; }
    if (lbCap) lbCap.textContent = `${tag ? tag.textContent + ' — ' : ''}${h4 ? h4.textContent : ''}`;
    if (lb) lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const close = () => { if (lb) lb.classList.remove('open'); document.body.style.overflow = ''; };
  const move = (dir) => {
    const list = visibleTiles();
    if (!list.length) return;
    current = (current + dir + list.length) % list.length;
    open(list[current]);
  };

  tiles.forEach((t) => t.addEventListener('click', () => open(t)));
  if (lbClose) lbClose.addEventListener('click', close);
  if (lbPrev) lbPrev.addEventListener('click', () => move(-1));
  if (lbNext) lbNext.addEventListener('click', () => move(1));
  if (lb) lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lb || !lb.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') move(-1);
    if (e.key === 'ArrowRight') move(1);
  });
}

/* --------------------------------------------------------------------------
   I. Floating Diya-Dust Embers, Marigold/Jasmine Petals & Twinkling Stars
   -------------------------------------------------------------------------- */
function initDiyaDustCanvas() {
  const canvas = document.getElementById('diyaDustCanvas');
  if (!canvas || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = 0, h = 0;
  const resize = () => { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; };
  resize();
  window.addEventListener('resize', resize, { passive: true });

  const mobile = window.innerWidth < 768;
  const embers = Array.from({ length: mobile ? 24 : 52 }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: 1 + Math.random() * 2.8,
    vy: 0.22 + Math.random() * 0.52,
    amp: 0.2 + Math.random() * 0.45,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.22 + Math.random() * 0.55,
    rgb: Math.random() > 0.3 ? '242, 213, 139' : '255, 198, 92',
  }));

  const petalCols = ['rgba(242, 186, 72, 0.32)', 'rgba(255, 245, 224, 0.24)', 'rgba(200, 155, 60, 0.28)', 'rgba(155, 24, 48, 0.28)'];
  const petals = Array.from({ length: mobile ? 8 : 16 }, () => ({
    x: Math.random() * w, y: Math.random() * h,
    size: 5 + Math.random() * 7,
    vy: 0.32 + Math.random() * 0.48,
    vx: 0.14 + Math.random() * 0.28,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.024,
    wob: Math.random() * Math.PI * 2,
    color: petalCols[Math.floor(Math.random() * petalCols.length)],
  }));

  const stars = Array.from({ length: mobile ? 5 : 10 }, () => ({
    x: Math.random() * w, y: Math.random() * h,
    phase: Math.random() * Math.PI * 2,
    speed: 0.018 + Math.random() * 0.028,
    size: 4 + Math.random() * 6,
  }));

  const star = (x, y, s, a) => {
    ctx.save(); ctx.translate(x, y); ctx.globalAlpha = a; ctx.fillStyle = '#FCF1CC';
    ctx.beginPath();
    for (let i = 0; i < 4; i++) { ctx.lineTo(0, -s); ctx.lineTo(s * 0.22, -s * 0.22); ctx.rotate(Math.PI / 2); }
    ctx.closePath(); ctx.fill(); ctx.restore();
  };

  let raf = null;
  const tick = () => {
    ctx.clearRect(0, 0, w, h);

    for (const p of petals) {
      p.y += p.vy; p.wob += 0.014; p.x += p.vx + Math.sin(p.wob) * 0.38; p.angle += p.spin;
      if (p.y > h + 28) { p.y = -24; p.x = Math.random() * w; }
      if (p.x > w + 28) p.x = -24;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.angle); ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.72, -p.size * 0.55, p.size * 0.62, p.size * 0.55, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.62, p.size * 0.55, -p.size * 0.72, -p.size * 0.55, 0, -p.size);
      ctx.fill(); ctx.restore();
    }

    for (const e of embers) {
      e.y -= e.vy; e.phase += 0.02; e.x += Math.sin(e.phase) * e.amp;
      if (e.y < -14) { e.y = h + 14; e.x = Math.random() * w; }
      const a = e.alpha * (0.5 + 0.5 * Math.sin(e.phase * 1.4));
      const g = ctx.createRadialGradient(e.x, e.y, 0, e.x, e.y, e.r * 3.6);
      g.addColorStop(0, `rgba(${e.rgb}, ${a})`);
      g.addColorStop(0.5, `rgba(${e.rgb}, ${a * 0.35})`);
      g.addColorStop(1, `rgba(${e.rgb}, 0)`);
      ctx.beginPath(); ctx.fillStyle = g; ctx.arc(e.x, e.y, e.r * 3.6, 0, Math.PI * 2); ctx.fill();
    }

    for (const s of stars) {
      s.phase += s.speed;
      const a = Math.max(0, Math.sin(s.phase)) * 0.7;
      if (a > 0.02) star(s.x, s.y, s.size * (0.5 + a * 0.55), a);
      else if (Math.sin(s.phase - s.speed) >= 0 && Math.sin(s.phase) < 0) { s.x = Math.random() * w; s.y = Math.random() * h; }
    }

    raf = requestAnimationFrame(tick);
  };
  tick();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden && raf) { cancelAnimationFrame(raf); raf = null; }
    else if (!document.hidden && !raf) tick();
  });
}

/* --------------------------------------------------------------------------
   J. Scroll Progress Ribbon & Soft Lantern Cursor Glow
   -------------------------------------------------------------------------- */
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0}%`;
  };
  window.addEventListener('scroll', update, { passive: true });
  update();
}

function initCursorLantern() {
  const el = document.getElementById('cursorLantern');
  if (!el || window.matchMedia('(hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
  let tx = -600, ty = -600, cx = -600, cy = -600, ready = false;
  document.addEventListener('mousemove', (e) => {
    tx = e.clientX - 210; ty = e.clientY - 210;
    if (!ready) { cx = tx; cy = ty; el.classList.add('active'); ready = true; }
  }, { passive: true });
  document.addEventListener('mouseleave', () => el.classList.remove('active'));
  const loop = () => {
    cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
    el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
