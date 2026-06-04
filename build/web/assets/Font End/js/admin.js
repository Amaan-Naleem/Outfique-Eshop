
const DEFAULT_PRODUCTS = [
  { id:1, name:"Obsidian Blazer",   price:289, category:"Women",      image:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80", badge:"New",     type:"default", brand:"Outfique",   model:"Tailored",         colors:["#1a1a1a"], quantity:14 },
  { id:2, name:"Ivory Silk Blouse", price:165, category:"Women",      image:"https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500&q=80", badge:"Sale",    type:"default", brand:"Outfique",   model:"Classic Cut",      colors:["#f5f0e8"], quantity:22 },
  { id:3, name:"Charcoal Overcoat", price:425, category:"Men",        image:"https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=500&q=80", badge:"",        type:"default", brand:"Burberry",   model:"Heritage Collection", colors:["#3a3a3a"], quantity:6 },
  { id:4, name:"Heritage Loafer",   price:198, category:"Footwear",   image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", badge:"Limited", type:"default", brand:"Outfique",   model:"Limited Edition",  colors:["#5a3825"], quantity:8 },
  { id:5, name:"Cashmere Knit",     price:310, category:"Women",      image:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500&q=80", badge:"",        type:"default", brand:"Prada",      model:"Oversized",        colors:["#cbb89c"], quantity:11 },
  { id:6, name:"Linen Wide-Leg",    price:235, category:"Men",        image:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&q=80", badge:"New",     type:"default", brand:"Outfique",   model:"Relaxed",          colors:["#d6c9af"], quantity:18 },
];

const BRANDS = ["Outfique", "Gucci", "Prada", "Versace", "Dior", "Chanel", "Burberry", "Louis Vuitton", "Saint Laurent", "Balenciaga", "Tom Ford", "Hermès", "Other"];

const COLORS = [
  { name:"Black",     hex:"#1a1a1a", light:0 },
  { name:"Charcoal",  hex:"#3a3a3a", light:0 },
  { name:"Grey",      hex:"#9b9b9b", light:0 },
  { name:"White",     hex:"#ffffff", light:1 },
  { name:"Cream",     hex:"#f5f0e8", light:1 },
  { name:"Beige",     hex:"#d6c9af", light:1 },
  { name:"Camel",     hex:"#c19a6b", light:0 },
  { name:"Brown",     hex:"#5a3825", light:0 },
  { name:"Burgundy",  hex:"#800020", light:0 },
  { name:"Navy",      hex:"#1a2a44", light:0 },
  { name:"Olive",     hex:"#5b6336", light:0 },
  { name:"Gold",      hex:"#c9a84c", light:0 },
];

/* ──────────────── STORAGE ──────────────── */
function initProducts() {
  if (!localStorage.getItem('outfique_products')) {
    localStorage.setItem('outfique_products', JSON.stringify(DEFAULT_PRODUCTS));
  }
}
function getAllProducts() {
  try {
    const s = localStorage.getItem('outfique_products');
    return s ? JSON.parse(s) : DEFAULT_PRODUCTS;
  } catch { return DEFAULT_PRODUCTS; }
}
function saveProducts(arr) {
  try {
    localStorage.setItem('outfique_products', JSON.stringify(arr));
  } catch (e) {
    showToast('⚠ Storage full — try smaller images');
    console.warn('Storage error:', e);
  }
}

/* ──────────────── THEME TOGGLE ──────────────── */
function initTheme() {
  const saved = localStorage.getItem('outfique_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
}
function toggleTheme() {
  const cur = document.documentElement.getAttribute('data-theme') || 'dark';
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('outfique_theme', next);
  showToast(next === 'light' ? '☀ Light mode' : '☾ Dark mode');
}

/* ──────────────── NAVIGATION ──────────────── */
function showPanel(id, btn) {
  document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
  const panel = document.getElementById('panel-' + id);
  panel.classList.add('active');
  if (btn) btn.classList.add('active');

  const titles = { dashboard: 'Dashboard', add: 'Add Product', manage: 'Manage Products' };
  document.getElementById('topbarTitle').textContent = titles[id] || id;

  if (id === 'dashboard') renderDashboard();
  if (id === 'manage') renderTable(getAllProducts());

  setTimeout(() => observeReveal(), 100);

  if (window.innerWidth <= 768) {
    document.getElementById('sidebar').classList.remove('active');
    document.getElementById('sidebarOverlay').classList.remove('active');
  }
}
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('active');
  document.getElementById('sidebarOverlay').classList.toggle('active');
}

/* ──────────────── ANIMATED COUNTER ──────────────── */
function animateNumber(el, target, prefix = '', duration = 1100) {
  const start = 0;
  const startTime = performance.now();
  function step(now) {
    const t = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    const value = Math.round(start + (target - start) * eased);
    el.textContent = prefix + value.toLocaleString();
    if (t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

/* ──────────────── DASHBOARD ──────────────── */
function renderDashboard() {
  const all = getAllProducts();
  const totalPrice = all.reduce((s, p) => s + Number(p.price), 0);
  const avg = all.length ? Math.round(totalPrice / all.length) : 0;
  const customCount = all.filter(p => !p.type || p.type !== 'default').length;

  animateNumber(document.getElementById('dashTotal'), all.length);
  animateNumber(document.getElementById('dashCustom'), customCount);
  animateNumber(document.getElementById('dashAvg'), avg, '$');
  updateCount();

  const list = document.getElementById('dashRecentList');
  const recent = [...all].reverse().slice(0, 4);
  if (!recent.length) {
    list.innerHTML = '<p style="color:var(--text-muted);font-size:.75rem;padding:1rem 0">No products yet.</p>';
    return;
  }
  list.innerHTML = recent.map((p, i) => `
    <div class="recent-row reveal reveal-delay-${Math.min(i + 1, 4)}">
      <img src="${p.image}" alt="${escapeHtml(p.name)}" onerror="this.src='https://via.placeholder.com/48x48/2a2826/c9a84c?text=?'"/>
      <div style="flex:1">
        <div class="recent-name">${escapeHtml(p.name)}</div>
        <div class="recent-cat">${escapeHtml(p.category)} ${p.brand ? '· ' + escapeHtml(p.brand) : ''}</div>
      </div>
      <div class="recent-price">$${Number(p.price).toFixed(2)}</div>
    </div>`).join('');
  observeReveal();
}

/* ──────────────── PRODUCT TABLE ──────────────── */
let searchQuery = '';
function renderTable(products) {
  const body = document.getElementById('productTableBody');
  const empty = document.getElementById('emptyState');
  const wrap = document.querySelector('.product-table-wrap');
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (p.brand || '').toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!filtered.length) {
    body.innerHTML = '';
    empty.style.display = 'block';
    wrap.querySelector('table').style.display = 'none';
    return;
  }
  empty.style.display = 'none';
  wrap.querySelector('table').style.display = '';

  body.innerHTML = filtered.map((p, i) => `
    <tr style="animation: panelIn .4s var(--ease) ${i * 40}ms both">
      <td>
        <img src="${p.image}" class="prod-img-thumb" alt="${escapeHtml(p.name)}" onerror="this.src='https://via.placeholder.com/48x48/2a2826/c9a84c?text=?'"/>
      </td>
      <td class="prod-name-cell">${escapeHtml(p.name)}${p.brand ? `<div style="font-size:.55rem;color:var(--text-muted);margin-top:.3rem;letter-spacing:.2em;text-transform:uppercase">${escapeHtml(p.brand)}${p.model ? ' · ' + escapeHtml(p.model) : ''}</div>` : ''}</td>
      <td class="prod-price-cell">$${Number(p.price).toFixed(2)}</td>
      <td><span class="prod-cat-pill">${escapeHtml(p.category)}</span></td>
      <td><span class="prod-type-pill">${(p.quantity ?? 0) > 0 ? 'In Stock · ' + p.quantity : 'Out of Stock'}</span></td>
      <td><button class="btn-delete" onclick="confirmDelete('${p.id}')">Delete</button></td>
    </tr>`).join('');
}
function filterProducts(val) {
  searchQuery = val;
  renderTable(getAllProducts());
}

/* ──────────────── BRAND DROPDOWN ──────────────── */


/* ──────────────── CUSTOM COMBO BOX (Colors) ──────────────── */
let selectedColors = [];

function renderColorOptions() {
  const menu = document.getElementById('colorComboMenu');
  menu.innerHTML = COLORS.map(c => `
    <div class="combo-option ${selectedColors.includes(c.hex) ? 'selected' : ''}"
         data-hex="${c.hex}"
         onclick="pickColor('${c.hex}', event)">
      <span class="combo-option-dot" style="background:${c.hex}"></span>
      <span class="combo-option-name">${c.name}</span>
      <span class="combo-option-check">${selectedColors.includes(c.hex) ? '✓' : ''}</span>
    </div>
  `).join('');
}

function paintColorChips() {
  const field = document.getElementById('colorComboField');
  const combo = document.getElementById('colorCombo');
  // Remove any existing chips
  field.querySelectorAll('.chip').forEach(el => el.remove());
  // Append chips
  selectedColors.forEach(hex => {
    const colorObj = COLORS.find(c => c.hex === hex) || { name: hex, hex };
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.innerHTML = `
      <span class="chip-dot" style="background:${hex}"></span>
      <span>${colorObj.name}</span>
      <button type="button" class="chip-x" aria-label="Remove">×</button>
    `;
    chip.querySelector('.chip-x').addEventListener('click', (e) => {
      e.stopPropagation();
      removeColor(hex);
    });
    field.insertBefore(chip, field.querySelector('.combo-placeholder'));
  });
  // Toggle has-selection class
  if (selectedColors.length) combo.classList.add('has-selection');
  else combo.classList.remove('has-selection');
}

function pickColor(hex, e) {
  if (e) e.stopPropagation();
  if (selectedColors.includes(hex)) {
    selectedColors = selectedColors.filter(c => c !== hex);
  } else {
    selectedColors.push(hex);
  }
  renderColorOptions();
  paintColorChips();
}

function removeColor(hex) {
  selectedColors = selectedColors.filter(c => c !== hex);
  renderColorOptions();
  paintColorChips();
}

function toggleCombo(e) {
  e.stopPropagation();
  document.getElementById('colorCombo').classList.toggle('open');
}
function closeCombo() {
  document.getElementById('colorCombo').classList.remove('open');
}

/* ──────────────── QUANTITY ──────────────── */
function setQty(v) {
  const n = Math.max(0, Math.min(9999, parseInt(v, 10) || 0));
  document.getElementById('qtyInput').value = n;
  highlightQtyChip(n);
}
function onQtyInput() {
  const n = parseInt(document.getElementById('qtyInput').value, 10) || 0;
  highlightQtyChip(n);
}
function highlightQtyChip(n) {
  document.querySelectorAll('.qty-chip').forEach(chip => {
    chip.classList.toggle('active', parseInt(chip.textContent, 10) === n);
  });
}

/* ──────────────── IMAGE UPLOADERS ──────────────── */
const uploadedImages = { main: '', alt1: '', alt2: '' };

function handleFileUpload(slot, fileInput) {
  const file = fileInput.files && fileInput.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) { showToast('⚠ Please choose an image file'); return; }
  if (file.size > 4 * 1024 * 1024) { showToast('⚠ Image too large (max 4MB)'); return; }

  const reader = new FileReader();
  reader.onload = e => {
    uploadedImages[slot] = e.target.result;
    paintUploader(slot, e.target.result);
  };
  reader.readAsDataURL(file);
}

function paintUploader(slot, src) {
  const box = document.getElementById('uploader-' + slot);
  box.classList.add('has-image');
  const oldImg = box.querySelector('img');
  if (oldImg) oldImg.remove();
  const img = document.createElement('img');
  img.src = src;
  box.insertBefore(img, box.firstChild);
}

function clearUploader(slot, e) {
  if (e) { e.stopPropagation(); e.preventDefault(); }
  uploadedImages[slot] = '';
  const box = document.getElementById('uploader-' + slot);
  box.classList.remove('has-image');
  const img = box.querySelector('img');
  if (img) img.remove();
  const input = box.querySelector('input[type="file"]');
  if (input) input.value = '';
}

function setupDragAndDrop() {
  document.querySelectorAll('.uploader').forEach(box => {
    const slot = box.dataset.slot;
    const input = box.querySelector('input[type="file"]');
    ['dragenter', 'dragover'].forEach(ev =>
      box.addEventListener(ev, e => { e.preventDefault(); box.classList.add('dragging'); })
    );
    ['dragleave', 'drop'].forEach(ev =>
      box.addEventListener(ev, e => { e.preventDefault(); box.classList.remove('dragging'); })
    );
    box.addEventListener('drop', e => {
      const dt = e.dataTransfer;
      if (dt && dt.files && dt.files.length) {
        input.files = dt.files;
        handleFileUpload(slot, input);
      }
    });
  });
}

/* ──────────────── ADD PRODUCT ──────────────── */
function addProduct() {
  const name = document.getElementById('pName').value.trim();
  const price = document.getElementById('pPrice').value.trim();
  const category = document.getElementById('pCategory').value;
  const brand = document.getElementById('pBrand').value;
  const model = document.getElementById('pModel').value.trim();
  const badge = document.getElementById('pBadge').value;
  const quantity = parseInt(document.getElementById('qtyInput').value, 10) || 0;

  if (!name)                                            { showToast('⚠ Product name is required'); return; }
  if (!price || isNaN(price) || Number(price) <= 0)    { showToast('⚠ Enter a valid price');       return; }
  if (!category)                                        { showToast('⚠ Please select a category'); return; }
  if (!brand)                                           { showToast('⚠ Please select a brand');    return; }
  if (!uploadedImages.main)                             { showToast('⚠ Main image is required');   return; }
  if (!selectedColors.length)                           { showToast('⚠ Pick at least one color');  return; }

  const all = getAllProducts();
  all.push({
    id: Date.now(),
    name, price: Number(price), category, brand, model, badge,
    image: uploadedImages.main,
    altImages: [uploadedImages.alt1, uploadedImages.alt2].filter(Boolean),
    colors: [...selectedColors],
    quantity
  });
  saveProducts(all);

  showToast('✓ Product added');
  document.getElementById('formSuccess').classList.add('show');
  setTimeout(() => document.getElementById('formSuccess').classList.remove('show'), 3500);
  updateCount();
  resetForm();
}

function resetForm() {
  ['pName', 'pPrice', 'pModel'].forEach(id => document.getElementById(id).value = '');
  document.getElementById('pCategory').value = '';
  document.getElementById('pBrand').value = '';
  document.getElementById('pBadge').value = '';
  ['main', 'alt1', 'alt2'].forEach(s => clearUploader(s));
  selectedColors = [];
  renderColorOptions();
  paintColorChips();
  setQty(1);
}

/* ──────────────── DELETE ──────────────── */
function deleteProduct(id) {
  const updated = getAllProducts().filter(p => String(p.id) !== String(id));
  saveProducts(updated);
  renderTable(updated);
  updateCount();
  showToast('Product deleted');
  if (document.getElementById('panel-dashboard').classList.contains('active')) renderDashboard();
}

/* ──────────────── COUNT ──────────────── */
function updateCount() {
  const count = getAllProducts().length;
  document.getElementById('topbarCount').textContent = count + ' Products';
}

/* ──────────────── TOAST ──────────────── */
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

/* ──────────────── SCROLL REVEAL ──────────────── */
let revealObserver;
function observeReveal() {
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
  }
  document.querySelectorAll('.reveal:not(.in)').forEach(el => revealObserver.observe(el));
}

/* ──────────────── MAGNETIC HOVER ──────────────── */
function attachCardHover() {
  document.querySelectorAll('.dash-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      card.style.setProperty('--mx', x + '%');
      card.style.setProperty('--my', y + '%');
    });
  });
}

/* ──────────────── UTIL ──────────────── */
function escapeHtml(s) {
  return String(s ?? '').replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
  );
}

/* ──────────────── DELETE MODAL ──────────────── */
let productToDelete = null;
window.confirmDelete = function (id) {
  productToDelete = id;
  document.getElementById('deleteConfirmModal').classList.add('active');
};
window.closeDeleteModal = function () {
  document.getElementById('deleteConfirmModal').classList.remove('active');
  productToDelete = null;
};

/* ──────────────── INIT ──────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initProducts();

  renderColorOptions();
  paintColorChips();
  setupDragAndDrop();
  setQty(1);

  renderDashboard();
  updateCount();
  attachCardHover();
  observeReveal();

  // Theme toggle
  const tt = document.getElementById('themeToggle');
  if (tt) tt.addEventListener('click', toggleTheme);

  // Confirm delete
  const cdb = document.getElementById('confirmDeleteBtn');
  if (cdb) cdb.addEventListener('click', () => {
    if (productToDelete != null) deleteProduct(productToDelete);
    closeDeleteModal();
  });

  // Close modal on backdrop click
  document.getElementById('deleteConfirmModal').addEventListener('click', e => {
    if (e.target.id === 'deleteConfirmModal') closeDeleteModal();
  });

  // Close color combo on outside click
  document.addEventListener('click', e => {
    const combo = document.getElementById('colorCombo');
    if (combo && !combo.contains(e.target)) closeCombo();
  });

  // ESC closes modal & combo
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeDeleteModal(); closeCombo(); }
  });
});