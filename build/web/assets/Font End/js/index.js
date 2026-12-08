/* ════════════════════════════════════════════════
   OUTFIQUE — interactive layer
   ──────────────────────────────────────────────
   Walking Muse · Custom Cursor · Parallax
   Scroll Reveals · Magnetic Buttons · Counters
   ════════════════════════════════════════════════ */

const defaultProducts = [
  { id: 1, name: "Obsidian Blazer",   price: 289, category: "Women",     image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80", badge: "New" },
  { id: 2, name: "Ivory Silk Blouse", price: 165, category: "Women",     image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=500&q=80", badge: "Sale" },
  { id: 3, name: "Charcoal Overcoat", price: 425, category: "Men",       image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?w=500&q=80", badge: "" },
  { id: 4, name: "Heritage Loafer",   price: 198, category: "Footwear",  image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", badge: "Limited" },
  { id: 5, name: "Cashmere Knit",     price: 310, category: "Women",     image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500&q=80", badge: "" },
  { id: 6, name: "Linen Wide-Leg",    price: 235, category: "Men",       image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&q=80", badge: "New" },
  { id: 7, name: "Pearl Drop Earring",price: 145, category: "Accessories",image: "https://images.unsplash.com/photo-1535632787350-4e68ef0ac584?w=500&q=80", badge: "" },
  { id: 8, name: "Suede Crossbody",   price: 348, category: "Accessories",image: "https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500&q=80", badge: "New" },
];

function initProducts() {
  if (!localStorage.getItem("outfique_products")) {
    localStorage.setItem("outfique_products", JSON.stringify(defaultProducts));
  }
}
function getProducts() {
  const saved = localStorage.getItem("outfique_products");
  return saved ? JSON.parse(saved) : defaultProducts;
}

/* ── TIMERS ── */
const timers = {};
function startTimer(id, endTime) {
  timers[id] = setInterval(() => {
    const now = Date.now();
    const diff = Math.max(0, endTime - now);
    const h = String(Math.floor(diff / 3600000)).padStart(2, "0");
    const m = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
    const s = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
    const el = document.getElementById("timer-" + id);
    if (el) {
      el.textContent = `Sale ends ${h}:${m}:${s}`;
      if (diff < 3600000) el.classList.add("urgent");
    }
    if (diff === 0) clearInterval(timers[id]);
  }, 1000);
}

/* ── RENDER PRODUCTS ── */
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  if (!grid) return;
  const products = getProducts();
  grid.innerHTML = "";

  const saleEnd = Date.now() + (2 * 3600 + 23 * 60 + 10) * 1000;

  products.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.style.animationDelay = `${i * 0.08}s`;
    card.innerHTML = `
      <div class="product-img-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy"/>
        ${p.badge ? `<div class="product-badge ${p.badge === "Sale" ? "sale" : ""}">${p.badge}</div>` : ""}
        <button class="product-fav" onclick="toggleFav(this, event)" aria-label="Add to wishlist">
          <svg viewBox="0 0 24 24" stroke-width="1.6">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <div class="product-actions">
          <button class="btn-cart magnetic" onclick="addToCart(this, '${p.name}')">Add to Cart</button>
          <button class="btn-view magnetic" onclick="showToast('Viewing: ${p.name}')">View</button>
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
  hookMagnetic();
  hookCursorTargets();
}

/* ── WISHLIST FAV TOGGLE ── */
function toggleFav(btn, e) {
  e.stopPropagation();
  btn.classList.toggle("active");
  showToast(btn.classList.contains("active") ? "Added to wishlist" : "Removed from wishlist");
}

/* ── ADD TO CART ── */
let cartCount = 0;
function addToCart(btn, name) {
  btn.textContent = "Added ✓";
  btn.classList.add("added");
  cartCount++;
  document.getElementById("cartBadge").textContent = cartCount;
  showToast(`"${name}" added to cart`);
  setTimeout(() => {
    btn.textContent = "Add to Cart";
    btn.classList.remove("added");
  }, 1800);
}

/* ── COUNT UPDATE ── */
function updateCounts() {
  const count = getProducts().length;
  document.getElementById("liveCountDisplay").textContent = count;
}

/* ── COUNTER ANIMATION ── */
function animateCounter(el, target, duration = 1800) {
  let start = 0,
    step = target / (duration / 16);
  const tick = () => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start).toLocaleString();
    if (start < target) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        document.querySelectorAll("[data-target]").forEach((el) => {
          animateCounter(el, parseInt(el.dataset.target));
        });
        animateCounter(
          document.getElementById("liveProductCount"),
          getProducts().length
        );
        statsObserver.disconnect();
      }
    });
  },
  { threshold: 0.3 }
);
const statsEl = document.querySelector(".stats-bar");
if (statsEl) statsObserver.observe(statsEl);

/* ── SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        revealObserver.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ── TOAST ── */
function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2800);
}

/* ── PANEL ── */
function openPanel() {
  document.getElementById("sidePanel").classList.add("active");
  document.getElementById("overlay").classList.add("active");
  document.body.style.overflow = "hidden";
}
function closePanel() {
  document.getElementById("sidePanel").classList.remove("active");
  document.getElementById("overlay").classList.remove("active");
  document.body.style.overflow = "";
}

/* ── NAVBAR SCROLL ── */
window.addEventListener("scroll", () => {
  document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 60);
});

/* ── LOADER ── */
window.addEventListener("load", () => {
  setTimeout(() => {
    const loader = document.getElementById("loader");
    if (loader) loader.classList.add("hidden");
  }, 1400);
});

/* ════════════════════════════════════════════════════
   ✦ THE WALKING MUSE — scroll-triggered character ✦
   ────────────────────────────────────────────────────
   As the visitor scrolls, the muse:
   1. Travels down the page (smooth lerp follow)
   2. Cross-fades between 5 different outfits
   3. Updates her label to match each section
   4. Hides during hero (video already there) and footer
   ════════════════════════════════════════════════════ */
const muse = {
  el: document.getElementById("muse"),
  figure: document.getElementById("museFigure"),
  dot: document.getElementById("museDot"),
  progress: document.getElementById("museProgress"),
  step: document.getElementById("museStep"),
  label: document.getElementById("museLabel"),
  tagline: document.getElementById("museTagline"),
  imgs: document.querySelectorAll(".muse-img"),
  current: 0,
  // Smoothed scroll for buttery motion
  targetY: 0,
  smoothY: 0,
  // Outfit chapters – tied to scroll progress (0–1)
  chapters: [
    { at: 0.00, label: "The Edit",      tagline: "Curated for you" },
    { at: 0.20, label: "Categories",    tagline: "Find your world" },
    { at: 0.40, label: "Featured",      tagline: "This season's picks" },
    { at: 0.60, label: "Lookbook",      tagline: "A visual diary" },
    { at: 0.80, label: "The Atelier",   tagline: "Behind the craft" },
  ],
};

function setMuseChapter(idx) {
  if (idx === muse.current) return;
  muse.current = idx;
  muse.imgs.forEach((img, i) => {
    img.classList.toggle("active", parseInt(img.dataset.step) === idx);
  });
  const chap = muse.chapters[idx];
  if (chap) {
    // Soft fade out / fade in for label
    muse.label.style.opacity = "0";
    muse.label.style.transform = "translateY(8px)";
    setTimeout(() => {
      muse.step.textContent = `0${idx + 1} / 0${muse.chapters.length}`;
      muse.label.textContent = chap.label;
      muse.tagline.textContent = chap.tagline;
      muse.label.style.opacity = "1";
      muse.label.style.transform = "translateY(0)";
    }, 220);
  }
}

function updateMuse() {
  if (!muse.el) return;

  const scrollY = window.scrollY;
  const docH = document.body.scrollHeight - window.innerHeight;
  const progress = Math.max(0, Math.min(1, scrollY / docH));

  // Visibility — show after hero (~85vh), hide near footer
  const hero = document.querySelector(".hero");
  const heroH = hero ? hero.offsetHeight * 0.7 : 600;
  const footer = document.querySelector("footer");
  const footerTop = footer ? footer.offsetTop - window.innerHeight : Infinity;
  const visible = scrollY > heroH && scrollY < footerTop;
  muse.el.classList.toggle("visible", visible);

  // Vertical bob along the visible viewport — the muse "walks down" with you
  // As progress goes from 0→1, smoothY moves from -40 → 40 px (subtle drift)
  muse.targetY = (progress - 0.5) * 80;
  muse.smoothY += (muse.targetY - muse.smoothY) * 0.08;
  if (muse.figure) {
    muse.figure.style.transform = `translateY(${muse.smoothY}px)`;
  }

  // Track progress bar (golden line filling)
  muse.progress.style.height = `${progress * 100}%`;
  muse.dot.style.top = `${progress * 100}%`;

  // Outfit chapter switch
  let activeIdx = 0;
  for (let i = muse.chapters.length - 1; i >= 0; i--) {
    if (progress >= muse.chapters[i].at) { activeIdx = i; break; }
  }
  setMuseChapter(activeIdx);

  requestAnimationFrame(updateMuse);
}
requestAnimationFrame(updateMuse);

/* ════════════════════════════════════════════════════
   ✦ CUSTOM CURSOR ✦
   Gold dot follows mouse · ring lerps behind ·
   expands on hover targets
   ════════════════════════════════════════════════════ */
const cursorDot = document.getElementById("cursorDot");
const cursorRing = document.getElementById("cursorRing");
const cursorState = { x: 0, y: 0, rx: 0, ry: 0 };

window.addEventListener("mousemove", (e) => {
  cursorState.x = e.clientX;
  cursorState.y = e.clientY;
  if (cursorDot) {
    cursorDot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
  }
});

function loopCursor() {
  cursorState.rx += (cursorState.x - cursorState.rx) * 0.18;
  cursorState.ry += (cursorState.y - cursorState.ry) * 0.18;
  if (cursorRing) {
    cursorRing.style.transform = `translate(${cursorState.rx}px, ${cursorState.ry}px) translate(-50%, -50%)`;
  }
  requestAnimationFrame(loopCursor);
}
loopCursor();

function hookCursorTargets() {
  const targets = document.querySelectorAll(
    "a, button, .product-card, .cat-card, .look-card, .testi-card, .nav-icon"
  );
  targets.forEach((t) => {
    t.addEventListener("mouseenter", () => cursorRing && cursorRing.classList.add("hover"));
    t.addEventListener("mouseleave", () => cursorRing && cursorRing.classList.remove("hover"));
  });
}

/* ════════════════════════════════════════════════════
   ✦ MAGNETIC BUTTONS ✦
   Buttons gently pull toward the cursor on hover
   ════════════════════════════════════════════════════ */
function hookMagnetic() {
  const els = document.querySelectorAll(".magnetic");
  els.forEach((el) => {
    if (el.dataset.mag) return;
    el.dataset.mag = "1";
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.18}px, ${y * 0.22}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

/* ════════════════════════════════════════════════════
   ✦ PARALLAX BACKGROUNDS ✦
   Elements with [data-speed] drift at different rates
   ════════════════════════════════════════════════════ */
function updateParallax() {
  const els = document.querySelectorAll("[data-speed]");
  const scrollY = window.scrollY;
  els.forEach((el) => {
    const speed = parseFloat(el.dataset.speed);
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) return;
    const offset = (scrollY - el.offsetTop) * speed;
    el.style.transform = `translate3d(0, ${offset}px, 0)`;
  });
  requestAnimationFrame(updateParallax);
}
requestAnimationFrame(updateParallax);

/* ════════════════════════════════════════════════════
   ✦ LOOKBOOK DRAG-TO-SCROLL ✦
   ════════════════════════════════════════════════════ */
const rail = document.getElementById("lookbookRail");
if (rail) {
  let isDown = false, startX, scrollLeft;
  rail.addEventListener("mousedown", (e) => {
    isDown = true;
    rail.style.cursor = "grabbing";
    startX = e.pageX - rail.offsetLeft;
    scrollLeft = rail.scrollLeft;
  });
  rail.addEventListener("mouseleave", () => { isDown = false; rail.style.cursor = "grab"; });
  rail.addEventListener("mouseup", () => { isDown = false; rail.style.cursor = "grab"; });
  rail.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - rail.offsetLeft;
    const walk = (x - startX) * 1.5;
    rail.scrollLeft = scrollLeft - walk;
  });
  rail.style.cursor = "grab";
}

/* ── INIT ── */
hookMagnetic();
hookCursorTargets();