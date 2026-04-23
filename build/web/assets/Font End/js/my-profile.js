/* ═══════════════════════════════════════════════════════════════
   OUTFIQUE — My Profile JavaScript
   UI Animations Only · No backend · No validation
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
});

function initPageLoad() {
  // Stagger reveal the main content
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
  // Single-reveal elements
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

  // Stagger children reveal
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

  // Observe each grid/list that contains stagger items
  const staggerParents = [
    '.orders-grid',
    '.wishlist-grid',
    '.activity-card',
  ];
  staggerParents.forEach((sel) => {
    const el = document.querySelector(sel);
    if (el) staggerObserver.observe(el);
  });

  // Blur-to-sharp effect for section headers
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

  // Load saved preference from localStorage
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

  // Click → smooth scroll + active state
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

  // Scroll spy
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
      // Animate swap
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
// 6. FORM INTERACTIONS — Focus glow + label float
// ──────────────────────────────────────────────
function initFormInteractions() {
  const inputs = document.querySelectorAll('.form-input');

  inputs.forEach((input) => {
    // Focus animation
    input.addEventListener('focus', () => {
      const wrap = input.closest('.input-wrap');
      if (wrap) {
        wrap.style.transform = 'translateY(-1px)';
        wrap.style.transition = 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)';
      }
    });

    input.addEventListener('blur', () => {
      const wrap = input.closest('.input-wrap');
      if (wrap) {
        wrap.style.transform = 'translateY(0)';
      }
    });

    // Typing ripple on label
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



// Sync name/email display with form inputs
function syncProfileCard() {
  const nameInput = document.getElementById('updateName');
  const profileName = document.querySelector('.profile-name');

  if (nameInput && profileName && nameInput.value.trim()) {
    animateTextSwap(profileName, nameInput.value.trim());
  }

  // Also update info section values
  const infoRows = document.querySelectorAll('.info-row');
  infoRows.forEach((row) => {
    const id = row.id;
    let inputId, valueEl;
    if (id === 'row-name') { inputId = 'updateName'; valueEl = row.querySelector('.info-value'); }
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

      // Bounce animation
      btn.style.transform = 'scale(1.25) rotate(12deg)';
      btn.style.transition = 'transform 0.25s cubic-bezier(0.34,1.56,0.64,1)';
      setTimeout(() => (btn.style.transform = ''), 280);
    });
  });
}

// ──────────────────────────────────────────────
// 9. INFO ROW EDIT BUTTONS — Pencil animation
// ──────────────────────────────────────────────
function initInfoRowEdits() {
  document.querySelectorAll('.edit-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const icon = btn.querySelector('.material-symbols-outlined');

      // Spin-wiggle
      btn.style.transform = 'rotate(-20deg) scale(1.2)';
      btn.style.transition = 'transform 0.2s cubic-bezier(0.34,1.56,0.64,1)';
      setTimeout(() => {
        btn.style.transform = 'rotate(0deg) scale(1)';
      }, 300);

      // Scroll to update section
      const updateSection = document.getElementById('update');
      if (updateSection) {
        setTimeout(() => {
          const navH = 72;
          const top = updateSection.getBoundingClientRect().top + window.scrollY - navH - 24;
          window.scrollTo({ top, behavior: 'smooth' });

          // Highlight form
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
// 10. WISHLIST INTERACTIONS — Heart toggle
// ──────────────────────────────────────────────
function initWishlistInteractions() {
  document.querySelectorAll('.wish-remove').forEach((btn) => {
    let removed = false;

    btn.addEventListener('click', () => {
      if (removed) return;
      removed = true;

      const card = btn.closest('.wish-card');
      if (!card) return;

      // Burst animation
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

  // Add to bag buttons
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
    const x = (e.clientX - rect.left) / rect.width - 0.5;   // -0.5 → 0.5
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
// 12. MICRO FEEDBACK — Floating toast util
// ──────────────────────────────────────────────
function showMicroFeedback(message) {
  // Remove existing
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

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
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

  // Expand on interactive elements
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