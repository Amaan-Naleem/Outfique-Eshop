/* ============================================================
   OUTFIQUE — Profile Page JavaScript
   Real-time data · Animations · Interactions
   ============================================================ */

'use strict';

// ── CONFIG & STATE ──────────────────────────────────────────

const CONFIG = {
  LOAD_DELAY:      600,   // ms to simulate network fetch
  SAVE_DELAY:      800,
  TOAST_DURATION:  2800,
  PROFILE_FIELDS:  ['name','email','phone','address'],
};

let STATE = {
  user:      null,
  orders:    [],
  wishlist:  [],
  activity:  [],
  prefs:     {},
  editing:   false,
  orderFilter: 'all',
};

// ── MOCK API ──────────────────────────────────────────────
// Replace these functions with real API/fetch calls to your backend.

function apiFetchUser() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        id:        'USR-8821',
        name:      'Isabelle Laurent',
        email:     'isabelle@outfique.com',
        phone:     '+44 7700 900 221',
        address:   '14 Rue de la Paix, Paris 75002, France',
        avatar:    'https://i.pravatar.cc/200?img=47',
        memberSince: '2021-03-14',
        tier:      'Gold',
      });
    }, CONFIG.LOAD_DELAY);
  });
}

function apiFetchOrders() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([]);
    }, CONFIG.LOAD_DELAY + 200);
  });
}

function apiFetchWishlist() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([]);
    }, CONFIG.LOAD_DELAY + 100);
  });
}

function apiFetchActivity() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([]);
    }, CONFIG.LOAD_DELAY + 300);
  });
}
function apiFetchWishlist() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve([]);
    }, CONFIG.LOAD_DELAY + 300);
  });
}

function apiSaveUser(data) {
  return new Promise(resolve => {
    setTimeout(() => resolve({ success: true, user: data }), CONFIG.SAVE_DELAY);
  });
}

function apiSavePassword(currentPass, newPass) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simulate validation
      if (currentPass.length < 6) reject(new Error('Incorrect current password.'));
      else if (newPass.length < 8) reject(new Error('New password must be 8+ characters.'));
      else resolve({ success: true });
    }, CONFIG.SAVE_DELAY);
  });
}

// ── UTILITIES ──────────────────────────────────────────────

function el(id)   { return document.getElementById(id); }
function qs(sel)  { return document.querySelector(sel); }
function qsa(sel) { return document.querySelectorAll(sel); }

function showToast(toastEl, duration = CONFIG.TOAST_DURATION) {
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), duration);
}

function showSkeleton(id)  { const s = el(id); if(s) s.style.display = ''; }
function hideSkeleton(id)  { const s = el(id); if(s) s.style.display = 'none'; }

function activityIcon(type) {
  const icons = {
    order:    `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/></svg>`,
    wishlist: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    account:  `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="3"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2"/></svg>`,
    review:   `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  };
  return icons[type] || icons.account;
}

// ── PROFILE COMPLETION ──────────────────────────────────────

function calcCompletion(user) {
  const checks = [
    !!user.name,
    !!user.email,
    !!user.phone,
    !!user.address,
    !!user.avatar,
  ];
  return Math.round((checks.filter(Boolean).length / checks.length) * 100);
}

function updateCompletionBar(user) {
  const pct = calcCompletion(user);
  const fill = el('completionFill');
  const pctEl = el('completionPct');
  if (!fill || !pctEl) return;

  // Animate after brief delay
  setTimeout(() => {
    fill.style.width = pct + '%';
    // Count up animation
    let count = 0;
    const step = Math.ceil(pct / 40);
    const interval = setInterval(() => {
      count = Math.min(count + step, pct);
      pctEl.textContent = count + '%';
      if (count >= pct) clearInterval(interval);
    }, 30);
  }, 400);
}

// ── RENDER FUNCTIONS ────────────────────────────────────────

function renderUser(user) {
  STATE.user = user;

  // Header / sidebar identity
  el('profileName').textContent  = user.name;
  el('profileEmail').textContent = user.email;
  if (user.avatar) el('avatarImg').src = user.avatar;

  // Form fields
  el('fieldName').value    = user.name    || '';
  el('fieldEmail').value   = user.email   || '';
  el('fieldPhone').value   = user.phone   || '';
  el('fieldAddress').value = user.address || '';
  if (el('settingName')) el('settingName').value = user.name || '';

  // Completion
  updateCompletionBar(user);
}

function renderOrders(orders, filter = 'all') {
  const list  = el('ordersList');
  const empty = el('ordersEmpty');
  const badge = el('orderBadge');

  const filtered = filter === 'all'
    ? orders
    : orders.filter(o => o.status === filter);

  badge.textContent = orders.length;

  if (filtered.length === 0) {
    list.classList.add('hidden');
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  list.classList.remove('hidden');

  list.innerHTML = filtered.map((order, i) => `
    <div class="order-card" style="animation-delay:${i * 60}ms">
      <div class="order-top">
        <span class="order-id">${order.id}</span>
        <span class="order-status status-${order.status}">${order.status}</span>
      </div>
      <p class="order-products">${order.products}</p>
      <div class="order-bottom">
        <span class="order-date">${order.date} · ${order.items} item${order.items > 1 ? 's' : ''}</span>
        <span class="order-total">${order.total}</span>
      </div>
    </div>
  `).join('');
}

function renderWishlist(items) {
  const grid  = el('wishGrid');
  const empty = el('wishEmpty');
  const badge = el('wishBadge');

  badge.textContent = items.length;

  if (items.length === 0) {
    grid.classList.add('hidden');
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  grid.classList.remove('hidden');

  grid.innerHTML = items.map((item, i) => `
    <div class="wish-card" data-id="${item.id}" style="animation-delay:${i * 60}ms">
      <div class="wish-img-wrap">
        <img src="${item.img}" alt="${item.name}" loading="lazy"/>
        <div class="wish-actions">
          <button class="wish-action-btn wish-btn-cart" data-id="${item.id}">Move to Cart</button>
          <button class="wish-action-btn wish-btn-remove" data-id="${item.id}">Remove</button>
        </div>
      </div>
      <div class="wish-info">
        <p class="wish-name">${item.name}</p>
        <p class="wish-price">${item.price}</p>
      </div>
    </div>
  `).join('');

  // Bind wishlist actions
  grid.querySelectorAll('.wish-btn-remove').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      removeFromWishlist(btn.dataset.id);
    });
  });

  grid.querySelectorAll('.wish-btn-cart').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      moveToCart(btn.dataset.id);
    });
  });
}

function renderActivity(items) {
  const feed = el('activityFeed');
  feed.classList.remove('hidden');

  feed.innerHTML = items.map((item, i) => `
    <div class="activity-item" style="animation-delay:${i * 50}ms">
      <div class="act-icon ${item.type}">${activityIcon(item.type)}</div>
      <div class="act-body">
        <p class="act-title">${item.text}</p>
        <span class="act-time">${item.time}</span>
      </div>
    </div>
  `).join('');
}

// ── WISHLIST ACTIONS ────────────────────────────────────────

function removeFromWishlist(id) {
  STATE.wishlist = STATE.wishlist.filter(w => w.id !== id);

  const card = qs(`.wish-card[data-id="${id}"]`);
  if (card) {
    card.style.transition = 'opacity 0.3s, transform 0.3s';
    card.style.opacity    = '0';
    card.style.transform  = 'scale(0.92)';
    setTimeout(() => {
      renderWishlist(STATE.wishlist);
    }, 320);
  }
}

function moveToCart(id) {
  const item = STATE.wishlist.find(w => w.id === id);
  if (!item) return;
  showToast(el('cartToast'));

  // Add to activity
  STATE.activity.unshift({
    type: 'order',
    text: `${item.name} added to your cart.`,
    time: 'Just now',
  });
}

// ── INFO FORM ───────────────────────────────────────────────

function initInfoForm() {
  const editBtn    = el('editInfoBtn');
  const cancelBtn  = el('cancelInfoBtn');
  const saveBtn    = el('saveInfoBtn');
  const formActions = el('formActions');
  const inputs     = Array.from(qsa('#infoForm input'));

  let originalValues = {};

  if (!editBtn) return;

  editBtn.addEventListener('click', () => {
    STATE.editing = true;
    inputs.forEach(input => input.removeAttribute('disabled'));
    formActions.classList.remove('hidden');
    editBtn.style.display = 'none';
    inputs[0].focus();
    // Capture originals
    inputs.forEach(inp => { originalValues[inp.name] = inp.value; });
  });

  cancelBtn.addEventListener('click', () => {
    STATE.editing = false;
    // Restore
    inputs.forEach(inp => {
      inp.value = originalValues[inp.name] || '';
      inp.setAttribute('disabled', '');
    });
    formActions.classList.add('hidden');
    editBtn.style.display = '';
  });

  saveBtn.addEventListener('click', async () => {
    saveBtn.disabled = true;
    saveBtn.querySelector('span').textContent = 'Saving…';

    const newData = {
      ...STATE.user,
      name:    el('fieldName').value.trim(),
      email:   el('fieldEmail').value.trim(),
      phone:   el('fieldPhone').value.trim(),
      address: el('fieldAddress').value.trim(),
    };

    try {
      const res = await apiSaveUser(newData);
      if (res.success) {
        STATE.user = newData;
        renderUser(newData);

        inputs.forEach(inp => inp.setAttribute('disabled', ''));
        formActions.classList.add('hidden');
        editBtn.style.display = '';
        STATE.editing = false;

        // Show toast
        showToast(el('saveToast'));

        // Log activity
        STATE.activity.unshift({
          type: 'account',
          text: 'Your profile information was updated.',
          time: 'Just now',
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      saveBtn.disabled = false;
      saveBtn.querySelector('span').textContent = 'Save Changes';
    }
  });
}

// ── AVATAR UPLOAD ───────────────────────────────────────────

function initAvatarUpload() {
  const input  = el('avatarUpload');
  const imgEl  = el('avatarImg');

  input.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      imgEl.src = ev.target.result;
      if (STATE.user) STATE.user.avatar = ev.target.result;
      updateCompletionBar(STATE.user);
    };
    reader.readAsDataURL(file);
  });
}

// ── SECTION NAVIGATION ──────────────────────────────────────

function initNavigation() {
  const navItems = qsa('.side-nav-item');
  const sections = qsa('.content-section');

  navItems.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.section;

      // Update nav
      navItems.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Show section
      sections.forEach(s => {
        s.classList.remove('active');
        if (s.id === `section-${target}`) {
          s.classList.add('active');
          // Lazy render if needed
          if (target === 'activity' && STATE.activity.length > 0) {
            renderActivity(STATE.activity);
          }
        }
      });
    });
  });
}

// ── ORDER FILTER ─────────────────────────────────────────────

function initOrderFilters() {
  const tabs = qsa('.filter-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      STATE.orderFilter = tab.dataset.filter;
      renderOrders(STATE.orders, STATE.orderFilter);
    });
  });
}

// ── SETTINGS ────────────────────────────────────────────────

function initSettings() {
  // Password toggles
  qsa('.toggle-pass').forEach(btn => {
    btn.addEventListener('click', () => {
      const input = el(btn.dataset.target);
      if (!input) return;
      input.type = input.type === 'password' ? 'text' : 'password';
    });
  });

  // Update Name in Settings
  const updateNameBtn = el('updateNameBtn');
  if (updateNameBtn) {
    updateNameBtn.addEventListener('click', async () => {
      const newName = el('settingName').value.trim();
      if (!newName) {
        flashInput(el('settingName'), 'error');
        return;
      }

      updateNameBtn.disabled = true;
      const originalText = updateNameBtn.textContent;
      updateNameBtn.textContent = 'Updating…';

      try {
        const newData = { ...STATE.user, name: newName };
        const res = await apiSaveUser(newData);
        if (res.success) {
          STATE.user = newData;
          renderUser(newData);
          updateNameBtn.textContent = 'Updated ✓';
          STATE.activity.unshift({
            type: 'account',
            text: 'Your full name was updated in settings.',
            time: 'Just now',
          });
        }
      } catch (err) {
        updateNameBtn.textContent = 'Error';
      } finally {
        setTimeout(() => {
          updateNameBtn.disabled = false;
          updateNameBtn.textContent = originalText;
        }, 2500);
      }
    });
  }

  // Change password
  const changePassBtn = el('changePassBtn');
  if (changePassBtn) {
    changePassBtn.addEventListener('click', async () => {
      const current = el('currentPass').value;
      const newPass  = el('newPass').value;
      const confirm  = el('confirmPass').value;

      if (!current || !newPass || !confirm) {
        flashInput(el('currentPass'));
        return;
      }
      if (newPass !== confirm) {
        flashInput(el('confirmPass'), 'error');
        return;
      }

      changePassBtn.disabled = true;
      changePassBtn.textContent = 'Updating…';

      try {
        await apiSavePassword(current, newPass);
        el('currentPass').value = '';
        el('newPass').value     = '';
        el('confirmPass').value = '';
        changePassBtn.textContent = 'Updated ✓';
        setTimeout(() => {
          changePassBtn.disabled    = false;
          changePassBtn.textContent = 'Update Password';
        }, 2500);

        STATE.activity.unshift({
          type: 'account',
          text: 'Your password was changed successfully.',
          time: 'Just now',
        });
      } catch (err) {
        changePassBtn.textContent = err.message;
        setTimeout(() => {
          changePassBtn.disabled    = false;
          changePassBtn.textContent = 'Update Password';
        }, 2500);
      }
    });
  }

  // Notification toggles
  qsa('[data-pref]').forEach(input => {
    const pref = input.dataset.pref;
    // Load from localStorage
    const saved = localStorage.getItem(`outfique_pref_${pref}`);
    if (saved !== null) input.checked = saved === 'true';

    input.addEventListener('change', () => {
      STATE.prefs[pref] = input.checked;
      localStorage.setItem(`outfique_pref_${pref}`, input.checked);
    });
  });
}

function flashInput(input, type = 'glow') {
  input.style.borderColor = type === 'error' ? '#8b3a3a' : '#b8973e';
  input.style.boxShadow   = type === 'error'
    ? '0 0 0 3px rgba(139,58,58,0.12)'
    : '0 0 0 3px rgba(184,151,62,0.12)';
  setTimeout(() => {
    input.style.borderColor = '';
    input.style.boxShadow   = '';
  }, 1400);
}

// ── NAVBAR ──────────────────────────────────────────────────

function initNavbar() {
  const nav  = el('navbar');
  const ham  = el('hamburger');
  const menu = el('mobileMenu');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 20);
  });

  ham.addEventListener('click', () => {
    ham.classList.toggle('open');
    menu.classList.toggle('open');
  });
}

// ── SCROLL REVEAL ───────────────────────────────────────────

function initScrollReveal() {
  if (!('IntersectionObserver' in window)) return;

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity   = '1';
        entry.target.style.transform = 'translateY(0)';
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });

  // Observe order & wishlist cards once rendered
  const mutObs = new MutationObserver(() => {
    qsa('.order-card, .wish-card, .activity-item').forEach(el => {
      if (!el.dataset.observed) {
        el.dataset.observed = '1';
        el.style.opacity    = '0';
        el.style.transform  = 'translateY(14px)';
        el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
        obs.observe(el);
      }
    });
  });
  mutObs.observe(document.body, { childList: true, subtree: true });
}

// ── INIT ─────────────────────────────────────────────────────

async function init() {
  initNavbar();
  initNavigation();
  initOrderFilters();
  initInfoForm();
  initAvatarUpload();
  initScrollReveal();

  // ── Load user data ──
  try {
    const user = await apiFetchUser();
    hideSkeleton('infoSkeleton');
    el('infoForm').classList.remove('hidden');
    renderUser(user);
  } catch (err) {
    console.error('Failed to load user:', err);
  }

  // ── Load orders ──
  try {
    const orders = await apiFetchOrders();
    STATE.orders = orders;
    hideSkeleton('orderSkeleton');
    renderOrders(orders, 'all');
  } catch (err) {
    console.error('Failed to load orders:', err);
  }

  // ── Load wishlist ──
  try {
    const wishlist = await apiFetchWishlist();
    STATE.wishlist = wishlist;
    hideSkeleton('wishSkeleton');
    renderWishlist(wishlist);
  } catch (err) {
    console.error('Failed to load wishlist:', err);
  }

  // ── Load activity ──
  try {
    const activity = await apiFetchActivity();
    STATE.activity = activity;
    hideSkeleton('actSkeleton');
    // Activity only renders when section is visited
  } catch (err) {
    console.error('Failed to load activity:', err);
  }

  // ── Settings ──
  initSettings();
}

document.addEventListener('DOMContentLoaded', init);