/* ═══════════════════════════════════════════════════════════════
   OUTFIQUE — My Profile JavaScript  ·  ENHANCED EDITION
   UI Animations Only · No backend · No validation
   + Style Mood scroll-trigger companion
   + Scroll progress bar · Parallax orbs · Header text drift
   + Animated counters · Tier bar fill · Activity timeline draw
═══════════════════════════════════════════════════════════════ */

'use strict';

// ──────────────────────────────────────────────
// 1. PAGE LOAD — Orchestrated reveal
// ──────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initPageLoad();
  initScrollAnimations();
  initNavbar();
  initSidebarNav();
  initAvatarUpload();
  initFormInteractions();

  initPasswordToggles();
  initInfoRowEdits();
  initWishlistInteractions();
  initProfileCardParallax();
  initTheme();

  // ✦ NEW enhancements
  initScrollProgressBar();
  initStyleMood();
  initParallaxOrbs();
  initHeaderParallax();
  initStatCounters();
  initTierBar();
  initActivityTimeline();
  initOrderTilt();
});

function initPageLoad() {
  const mainSection = document.querySelector('.profile-main');
  if (mainSection) {
    mainSection.style.opacity = '0';
    mainSection.style.transform = 'translateY(40px)';
    mainSection.style.transition = 'opacity 1s cubic-bezier(0.16, 1, 0.3, 1), transform 1s cubic-bezier(0.16, 1, 0.3, 1)';

    setTimeout(() => {
      mainSection.style.opacity = '1';
      mainSection.style.transform = 'translateY(0)';
    }, 700);
  }
}

// ──────────────────────────────────────────────
// 2. SCROLL ANIMATIONS — IntersectionObserver
// ──────────────────────────────────────────────
function initScrollAnimations() {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.scroll-reveal').forEach((el) => {
    revealObserver.observe(el);
  });

  const staggerObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const parent = entry.target;
          const items = parent.querySelectorAll('.stagger-item');
          items.forEach((item, i) => {
            setTimeout(() => {
              item.classList.add('revealed');
            }, i * 110);
          });
          staggerObserver.unobserve(parent);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
  );

  const staggerParents = ['.orders-grid', '.wishlist-grid', '.activity-card'];
  staggerParents.forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) staggerObserver.observe(el);
  });

  // Blur-to-sharp section headers
  document.querySelectorAll('.section-header').forEach((header) => {
    const blurObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          header.style.filter = 'blur(0px)';
          header.style.opacity = '1';
          blurObserver.unobserve(header);
        }
      },
      { threshold: 0.2 }
    );
    header.style.filter = 'blur(8px)';
    header.style.opacity = '0';
    header.style.transition = 'filter 0.9s cubic-bezier(0.16,1,0.3,1), opacity 0.9s ease';
    blurObserver.observe(header);
  });
}

// ──────────────────────────────────────────────
// 3. NAVBAR — Scroll-aware glass intensity
// ──────────────────────────────────────────────
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        if (window.scrollY > 20) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
        ticking = false;
      });
      ticking = true;
    }
  });
}

// ──────────────────────────────────────────────
// 3.5 THEME — Persistent Dark/Light Mode
// ──────────────────────────────────────────────
function initTheme() {
  const themeBtn = document.getElementById('themeToggle');
  if (!themeBtn) return;

  const savedTheme = localStorage.getItem('outfique_theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    updateThemeIcon(true);
  }

  themeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const isDark = document.body.classList.toggle('dark');
    localStorage.setItem('outfique_theme', isDark ? 'dark' : 'light');
    updateThemeIcon(isDark);
    showMicroFeedback(isDark ? 'Dark Mode Enabled' : 'Light Mode Enabled');
  });

  function updateThemeIcon(isDark) {
    const icon = themeBtn.querySelector('.material-symbols-outlined');
    if (icon) icon.textContent = isDark ? 'light_mode' : 'dark_mode';
  }
}

// ──────────────────────────────────────────────
// 4. SIDEBAR NAV — Active state on scroll
// ──────────────────────────────────────────────
function initSidebarNav() {
  const links = document.querySelectorAll('.sidebar-link');
  const sections = document.querySelectorAll('.profile-section');

  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.dataset.section;
      const target = document.getElementById(targetId);
      if (target) {
        const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
        const top = target.getBoundingClientRect().top + window.scrollY - navH - 24;
        window.scrollTo({ top, behavior: 'smooth' });
      }

      links.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach((l) => {
            l.classList.toggle('active', l.dataset.section === id);
          });
        }
      });
    },
    { threshold: 0.35, rootMargin: '-80px 0px -50% 0px' }
  );

  sections.forEach((s) => sectionObserver.observe(s));
}

// ──────────────────────────────────────────────
// 5. AVATAR UPLOAD — Instant preview
// ──────────────────────────────────────────────
function initAvatarUpload() {
  const input = document.getElementById('avatarInput');
  const img = document.getElementById('avatarImg');
  if (!input || !img) return;

  input.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      img.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
      img.style.opacity = '0';
      img.style.transform = 'scale(0.9)';
      setTimeout(() => {
        img.src = evt.target.result;
        img.style.opacity = '1';
        img.style.transform = 'scale(1)';
        showMicroFeedback('Photo updated');
      }, 300);
    };
    reader.readAsDataURL(file);
  });
}

// ──────────────────────────────────────────────
// 6. FORM INTERACTIONS
// ──────────────────────────────────────────────
function initFormInteractions() {
  const inputs = document.querySelectorAll('.form-input');

  inputs.forEach((input) => {
    input.addEventListener('focus', () => {
      const wrap = input.closest('.input-wrap');
      if (wrap) {
        wrap.style.transform = 'translateY(-1px)';
        wrap.style.transition = 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
      }
    });

    input.addEventListener('blur', () => {
      const wrap = input.closest('.input-wrap');
      if (wrap) wrap.style.transform = 'translateY(0)';
    });

    input.addEventListener('input', () => {
      const label = input.closest('.form-group')?.querySelector('.form-label');
      if (label && input.value) {
        label.style.color = 'var(--gold)';
        label.style.transition = 'color 0.3s ease';
      } else if (label) {
        label.style.color = '';
      }
    });
  });
}

function syncProfileCard() {
  const nameInput = document.getElementById('fullName');
  const profileName = document.querySelector('.profile-name');

  if (nameInput && profileName && nameInput.value.trim()) {
    animateTextSwap(profileName, nameInput.value.trim());
  }

  const infoRows = document.querySelectorAll('.info-row');
  infoRows.forEach((row) => {
    const id = row.id;
    let inputId, valueEl;
    if (id === 'row-name') { inputId = 'fullName'; valueEl = row.querySelector('.info-value'); }
    if (inputId && valueEl) {
      const el = document.getElementById(inputId);
      if (el && el.value.trim()) animateTextSwap(valueEl, el.value.trim());
    }
  });
}

function animateTextSwap(el, newText) {
  el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
  el.style.opacity = '0';
  el.style.transform = 'translateY(-6px)';
  setTimeout(() => {
    el.textContent = newText;
    el.style.opacity = '1';
    el.style.transform = 'translateY(0)';
  }, 260);
}

// ──────────────────────────────────────────────
// 8. PASSWORD TOGGLES
// ──────────────────────────────────────────────
function initPasswordToggles() {
  document.querySelectorAll('.toggle-pass').forEach((btn) => {
    btn.addEventListener('click', () => {
      const wrap = btn.closest('.input-wrap');
      const input = wrap?.querySelector('.form-input');
      const icon = btn.querySelector('.material-symbols-outlined');
      if (!input || !icon) return;

      const isHidden = input.type === 'password';
      input.type = isHidden ? 'text' : 'password';
      icon.textContent = isHidden ? 'visibility_off' : 'visibility';

      btn.style.transform = 'scale(1.25) rotate(12deg)';
      btn.style.transition = 'transform 0.25s cubic-bezier(0.34,1.56,0.64,1)';
      setTimeout(() => (btn.style.transform = ''), 280);
    });
  });
}

// ──────────────────────────────────────────────
// 9. INFO ROW EDIT BUTTONS
// ──────────────────────────────────────────────
function initInfoRowEdits() {
  document.querySelectorAll('.edit-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();

      btn.style.transform = 'rotate(-20deg) scale(1.2)';
      btn.style.transition = 'transform 0.2s cubic-bezier(0.34,1.56,0.64,1)';
      setTimeout(() => {
        btn.style.transform = 'rotate(0deg) scale(1)';
      }, 300);

      const updateSection = document.getElementById('update');
      if (updateSection) {
        setTimeout(() => {
          const navH = 72;
          const top = updateSection.getBoundingClientRect().top + window.scrollY - navH - 24;
          window.scrollTo({ top, behavior: 'smooth' });

          const card = document.querySelector('.update-card');
          if (card) {
            card.style.transition = 'box-shadow 0.5s ease, border-color 0.5s ease';
            card.style.boxShadow = '0 0 0 2px rgba(201,169,110,0.5), 0 12px 48px rgba(44,37,32,0.14)';
            card.style.borderColor = 'rgba(201,169,110,0.45)';
            setTimeout(() => {
              card.style.boxShadow = '';
              card.style.borderColor = '';
            }, 1800);
          }
        }, 200);
      }
    });
  });
}

// ──────────────────────────────────────────────
// 10. WISHLIST INTERACTIONS
// ──────────────────────────────────────────────
function initWishlistInteractions() {
  document.querySelectorAll('.wish-remove').forEach((btn) => {
    let removed = false;

    btn.addEventListener('click', () => {
      if (removed) return;
      removed = true;

      const card = btn.closest('.wish-card');
      if (!card) return;

      btn.style.transform = 'scale(1.5)';
      btn.style.color = '#c0504a';
      btn.style.transition = 'transform 0.3s cubic-bezier(0.34,1.56,0.64,1), color 0.3s ease';

      setTimeout(() => {
        card.style.transition = 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.16,1,0.3,1)';
        card.style.opacity = '0';
        card.style.transform = 'scale(0.88) translateY(-8px)';
        setTimeout(() => {
          card.style.display = 'none';
          showMicroFeedback('Removed from wishlist');
        }, 500);
      }, 350);
    });
  });

  document.querySelectorAll('.wish-add-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const origText = btn.innerHTML;
      btn.innerHTML = '<span class="material-symbols-outlined" style="font-size:0.95rem">check</span> Added';
      btn.style.background = 'rgba(122,158,126,0.15)';
      btn.style.color = '#5a8a5e';

      setTimeout(() => {
        btn.innerHTML = origText;
        btn.style.background = '';
        btn.style.color = '';
      }, 2000);
    });
  });
}

// ──────────────────────────────────────────────
// 11. PROFILE CARD — Subtle parallax tilt
// ──────────────────────────────────────────────
function initProfileCardParallax() {
  const card = document.getElementById('profileCard');
  if (!card) return;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    const rotX = (-y * 6).toFixed(2);
    const rotY = (x * 6).toFixed(2);

    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px)`;
    card.style.transition = 'transform 0.1s ease';
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1)';
  });
}

// ──────────────────────────────────────────────
// 12. MICRO FEEDBACK
// ──────────────────────────────────────────────
function showMicroFeedback(message) {
  const existing = document.querySelector('.micro-toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'micro-toast';
  toast.textContent = message;
  Object.assign(toast.style, {
    position: 'fixed',
    bottom: '32px',
    right: '32px',
    background: 'rgba(44,37,32,0.9)',
    color: 'var(--gold-light)',
    padding: '12px 20px',
    borderRadius: '10px',
    fontSize: '0.78rem',
    letterSpacing: '0.08em',
    fontFamily: "'Jost', sans-serif",
    fontWeight: '300',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(201,169,110,0.25)',
    boxShadow: '0 8px 32px rgba(44,37,32,0.2)',
    zIndex: '9000',
    opacity: '0',
    transform: 'translateY(12px)',
    transition: 'opacity 0.4s cubic-bezier(0.16,1,0.3,1), transform 0.4s cubic-bezier(0.16,1,0.3,1)',
  });

  document.body.appendChild(toast);

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    });
  });

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-8px)';
    setTimeout(() => toast.remove(), 400);
  }, 2600);
}

// ──────────────────────────────────────────────
// 13. SMOOTH CURSOR DOT (luxury touch)
// ──────────────────────────────────────────────
(function initCursor() {
  if (window.matchMedia('(max-width: 900px)').matches) return;

  const dot = document.createElement('div');
  Object.assign(dot.style, {
    position: 'fixed',
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: 'var(--gold)',
    pointerEvents: 'none',
    zIndex: '99999',
    opacity: '0',
    transition: 'transform 0.15s ease, opacity 0.3s ease, width 0.3s ease, height 0.3s ease',
    transform: 'translate(-50%, -50%)',
    mixBlendMode: 'multiply',
  });
  document.body.appendChild(dot);

  const ring = document.createElement('div');
  Object.assign(ring.style, {
    position: 'fixed',
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    border: '1px solid rgba(201,169,110,0.5)',
    pointerEvents: 'none',
    zIndex: '99998',
    opacity: '0',
    transition: 'transform 0.35s cubic-bezier(0.16,1,0.3,1), opacity 0.3s ease, width 0.4s ease, height 0.4s ease',
    transform: 'translate(-50%, -50%)',
  });
  document.body.appendChild(ring);

  document.addEventListener('mousemove', (e) => {
    const mx = e.clientX, my = e.clientY;
    dot.style.opacity = '1';
    ring.style.opacity = '1';
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
    requestAnimationFrame(() => {
      ring.style.left = mx + 'px';
      ring.style.top = my + 'px';
    });
  });

  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    ring.style.opacity = '0';
  });

  document.querySelectorAll('a, button, input, label').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      dot.style.transform = 'translate(-50%, -50%) scale(2.5)';
      dot.style.opacity = '0.6';
      ring.style.width = '48px';
      ring.style.height = '48px';
    });
    el.addEventListener('mouseleave', () => {
      dot.style.transform = 'translate(-50%, -50%) scale(1)';
      dot.style.opacity = '1';
      ring.style.width = '28px';
      ring.style.height = '28px';
    });
  });
})();

/* ════════════════════════════════════════════════════
   ✦ NEW ENHANCEMENTS BELOW — additive only
   ════════════════════════════════════════════════════ */

// ──────────────────────────────────────────────
// 14. SCROLL PROGRESS BAR (top edge)
// ──────────────────────────────────────────────
function initScrollProgressBar() {
  const fill = document.getElementById('scrollProgressFill');
  if (!fill) return;

  let ticking = false;
  function update() {
    const docH = document.body.scrollHeight - window.innerHeight;
    const progress = docH > 0 ? Math.min(1, window.scrollY / docH) : 0;
    fill.style.width = (progress * 100) + '%';
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
  update();
}

// ──────────────────────────────────────────────
// 15. ✦ THE STYLE MOOD — scroll-triggered companion
//     Tracks scroll position smoothly · changes thumbnail
//     based on which section is visible
// ──────────────────────────────────────────────
function initStyleMood() {
  const mood = {
    el:        document.getElementById('styleMood'),
    progress:  document.getElementById('moodProgress'),
    dot:       document.getElementById('moodDot'),
    step:      document.getElementById('moodStep'),
    label:     document.getElementById('moodLabel'),
    tag:       document.getElementById('moodTag'),
    imgs:      document.querySelectorAll('.mood-img'),
    current:   -1,
  };
  if (!mood.el) return;

  // Map sections → mood metadata
  const moodMap = [
    { sectionId: 'information', step: '01 / 05', label: 'Personal',    tag: 'Your dashboard' },
    { sectionId: 'update',      step: '02 / 05', label: 'Edit',        tag: 'Refine your details' },
    { sectionId: 'orders',      step: '03 / 05', label: 'History',     tag: 'What you wore' },
    { sectionId: 'wishlist',    step: '04 / 05', label: 'Saved',       tag: 'Coveted pieces' },
    { sectionId: 'activity',    step: '05 / 05', label: 'Log',         tag: 'Your journey' },
  ];

  function setMoodIndex(idx) {
    if (idx === mood.current) return;
    mood.current = idx;

    // Cross-fade thumbnail
    mood.imgs.forEach((img) => {
      img.classList.toggle('active', parseInt(img.dataset.mood) === idx);
    });

    // Soft swap of the meta text
    const m = moodMap[idx];
    if (!m) return;
    mood.label.style.opacity = '0';
    mood.label.style.transform = 'translateY(8px)';
    setTimeout(() => {
      mood.step.textContent = m.step;
      mood.label.textContent = m.label;
      mood.tag.textContent = m.tag;
      mood.label.style.opacity = '1';
      mood.label.style.transform = 'translateY(0)';
    }, 220);
  }

  // Scroll loop — buttery smooth
  let raf;
  function loop() {
    const scrollY = window.scrollY;
    const docH = document.body.scrollHeight - window.innerHeight;
    const progress = docH > 0 ? Math.max(0, Math.min(1, scrollY / docH)) : 0;

    // Visibility — show after the hero header, hide near footer
    const header = document.querySelector('.page-header');
    const headerH = header ? header.offsetHeight * 0.7 : 400;
    const footer = document.querySelector('.profile-footer');
    const footerTop = footer ? footer.offsetTop - window.innerHeight + 100 : Infinity;
    const visible = scrollY > headerH && scrollY < footerTop;
    mood.el.classList.toggle('visible', visible);

    // Progress line + dot
    mood.progress.style.height = (progress * 100) + '%';
    mood.dot.style.top = (progress * 100) + '%';

    // Determine which section is most in view — switch the thumbnail
    let activeIdx = 0;
    let bestRatio = -1;
    moodMap.forEach((m, i) => {
      const sec = document.getElementById(m.sectionId);
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      // how much of section is visible (capped 0–1)
      const visibleH = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
      const ratio = visibleH / vh;
      // bias toward sections whose top is past 30% of viewport
      const adjusted = ratio + (rect.top < vh * 0.4 ? 0.05 : 0);
      if (adjusted > bestRatio) { bestRatio = adjusted; activeIdx = i; }
    });
    setMoodIndex(activeIdx);

    raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
}

// ──────────────────────────────────────────────
// 16. PARALLAX ORBS — drift on scroll
// ──────────────────────────────────────────────
function initParallaxOrbs() {
  const orbs = document.querySelectorAll('[data-speed]');
  if (!orbs.length) return;

  let ticking = false;
  function update() {
    const scrollY = window.scrollY;
    orbs.forEach((orb) => {
      const speed = parseFloat(orb.dataset.speed) || 0;
      // We add to existing CSS animation transform via translate3d on a ::before would be cleaner,
      // but plain transform override is fine since the keyframes still run via the orbDrift animations.
      orb.style.translate = `0 ${scrollY * speed}px`;
    });
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
}

// ──────────────────────────────────────────────
// 17. HEADER PARALLAX — big "PROFILE" text drifts
// ──────────────────────────────────────────────
function initHeaderParallax() {
  const txt = document.querySelector('[data-parallax-text]');
  if (!txt) return;

  let ticking = false;
  function update() {
    const scrollY = window.scrollY;
    // Drift left as user scrolls down
    const drift = scrollY * 0.18;
    txt.style.transform = `translate(calc(-50% - ${drift}px), -40%)`;
    // Subtly fade
    const op = Math.max(0, 0.07 - scrollY * 0.00005);
    txt.style.color = `rgba(201, 169, 110, ${op.toFixed(3)})`;
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
}

// ──────────────────────────────────────────────
// 18. STAT COUNTERS — animate 0 → target on reveal
// ──────────────────────────────────────────────
function initStatCounters() {
  const nums = document.querySelectorAll('[data-counter]');
  if (!nums.length) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.counter) || 0;
      const duration = 1400;
      const start = performance.now();

      function tick(now) {
        const t = Math.min(1, (now - start) / duration);
        // ease-out cubic
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = Math.round(eased * target).toString();
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = target;
      }
      requestAnimationFrame(tick);
      obs.unobserve(el);
    });
  }, { threshold: 0.4 });

  nums.forEach((n) => obs.observe(n));
}

// ──────────────────────────────────────────────
// 19. TIER BAR — fill on reveal
// ──────────────────────────────────────────────
function initTierBar() {
  const fill = document.querySelector('.tier-bar-fill');
  if (!fill) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      setTimeout(() => fill.classList.add('fill'), 200);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.4 });
  obs.observe(fill);
}

// ──────────────────────────────────────────────
// 20. ACTIVITY TIMELINE — draw the gold line
// ──────────────────────────────────────────────
function initActivityTimeline() {
  const fill = document.querySelector('.activity-timeline-fill');
  const card = document.querySelector('.activity-card');
  if (!fill || !card) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      // Fill to 100% as rows reveal
      setTimeout(() => { fill.style.height = '100%'; }, 400);
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.2 });
  obs.observe(card);
}

// ──────────────────────────────────────────────
// 21. ORDER CARD TILT — subtle 3D on hover
// ──────────────────────────────────────────────
function initOrderTilt() {
  const cards = document.querySelectorAll('.tilt-card');
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const rotX = (-y * 3).toFixed(2);
      const rotY = (x * 3).toFixed(2);
      card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateX(6px)`;
      card.style.transition = 'transform 0.15s ease';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.5s cubic-bezier(0.16,1,0.3,1)';
    });
  });
}