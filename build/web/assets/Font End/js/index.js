
const defaultProducts = [
  { id:1, name:"Obsidian Blazer", price:289, category:"Women", image:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80", badge:"New" },
  { id:2, name:"Ivory Silk Blouse", price:165, category:"Women", image:"https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500&q=80", badge:"Sale" },
  { id:3, name:"Charcoal Overcoat", price:425, category:"Men", image:"https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=500&q=80", badge:"" },
  { id:4, name:"Heritage Loafer", price:198, category:"Footwear", image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", badge:"Limited" },
  { id:5, name:"Cashmere Knit", price:310, category:"Women", image:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500&q=80", badge:"" },
  { id:6, name:"Linen Wide-Leg", price:235, category:"Men", image:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&q=80", badge:"New" },
];

function initProducts() {
  if (!localStorage.getItem('outfique_products')) {
    localStorage.setItem('outfique_products', JSON.stringify(defaultProducts));
  }
}

function getProducts() {
  const saved = localStorage.getItem('outfique_products');
  return saved ? JSON.parse(saved) : defaultProducts;
}

// ── TIMERS ──
const timers = {};
function startTimer(id, endTime) {
  timers[id] = setInterval(() => {
    const now = Date.now();
    const diff = Math.max(0, endTime - now);
    const h = String(Math.floor(diff/3600000)).padStart(2,'0');
    const m = String(Math.floor((diff%3600000)/60000)).padStart(2,'0');
    const s = String(Math.floor((diff%60000)/1000)).padStart(2,'0');
    const el = document.getElementById('timer-'+id);
    if(el) {
      el.textContent = `Sale ends ${h}:${m}:${s}`;
      if(diff < 3600000) el.classList.add('urgent');
    }
    if(diff===0) clearInterval(timers[id]);
  },1000);
}

// ── RENDER PRODUCTS ──
function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if(!grid) return;
  const products = getProducts();
  grid.innerHTML = '';
  
  const saleEnd = Date.now() + (2*3600 + 23*60 + 10)*1000;

  products.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${i*0.1}s`;
    card.innerHTML = `
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy"/>
        ${p.badge ? `<div class="product-badge ${p.badge==='Sale'?'sale':''}">${p.badge}</div>` : ''}
        <div class="product-actions">
          <button class="btn-cart" onclick="addToCart(this, '${p.name}')">Add to Cart</button>
          <button class="btn-view" onclick="showToast('Viewing: ${p.name}')">View</button>
        </div>
      </div>
      <div class="product-info">
        <div class="product-cat">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-bottom">
          <div class="product-price">$${Number(p.price).toFixed(2)}</div>
          <div class="product-timer" id="timer-${p.id}">Loading…</div>
        </div>
      </div>`;
    grid.appendChild(card);
    startTimer(p.id, saleEnd + i * 7200000);
  });

  updateCounts();
}

// ── ADD TO CART ──
let cartCount = 0;
function addToCart(btn, name) {
  btn.textContent = 'Added!';
  btn.classList.add('added');
  cartCount++;
  document.getElementById('cartBadge').textContent = cartCount;
  showToast(`"${name}" added to cart`);
  setTimeout(()=>{ btn.textContent='Add to Cart'; btn.classList.remove('added'); }, 1800);
}

// ── COUNT UPDATE ──
function updateCounts() {
  const count = getProducts().length;
  document.getElementById('liveCountDisplay').textContent = count;
}

// ── COUNTER ANIMATION ──
function animateCounter(el, target, duration=1800) {
  let start = 0, step = target / (duration/16);
  const tick = () => {
    start = Math.min(start+step, target);
    el.textContent = Math.floor(start).toLocaleString();
    if(start < target) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// ── INTERSECTION OBSERVER FOR STATS ──
const statsObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if(e.isIntersecting) {
      document.querySelectorAll('[data-target]').forEach(el => {
        animateCounter(el, parseInt(el.dataset.target));
      });
      animateCounter(document.getElementById('liveProductCount'), getProducts().length);
      statsObserver.disconnect();
    }
  });
},{threshold:.3});
const statsEl = document.querySelector('.stats-bar');
if(statsEl) statsObserver.observe(statsEl);

// ── TOAST ──
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'), 2800);
}

// ── PANEL ──
function openPanel() {
  document.getElementById('sidePanel').classList.add('active');
  document.getElementById('overlay').classList.add('active');
  document.body.style.overflow='hidden';
}
function closePanel() {
  document.getElementById('sidePanel').classList.remove('active');
  document.getElementById('overlay').classList.remove('active');
  document.body.style.overflow='';
}

// ── NAVBAR SCROLL ──
window.addEventListener('scroll', ()=>{
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY>60);
});

// ── LOADER ──
window.addEventListener('load', ()=>{
  setTimeout(()=>{
    document.getElementById('loader').classList.add('hidden');
  }, 1200);
});

// ── INIT ──
initProducts();
renderProducts();