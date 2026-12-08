/* ═══════════════════════════════════════════════════════════
   OUTFIQUE — shared site behaviour
   Used by index, product and single-product pages:
   · product card markup (same design as "This Season's Picks")
   · add to cart  → existing AddToCart servlet
   · live cart count + cart preview → existing LoadCartItems servlet
   · light / dark theme toggle
   ═══════════════════════════════════════════════════════════ */

const OFQ_FALLBACK_IMG = "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&q=80";
const OFQ_HEART_PATH = "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z";

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function formatPrice(value) {
  return "Rs. " + new Intl.NumberFormat("en-US", { minimumFractionDigits: 2 }).format(Number(value) || 0);
}

/* ── Product card: identical markup to the Season Picks card on index.html ── */
function productCardHTML(product, delay = 0) {
  const id = Number(product.id);
  const category = product.category ? escapeHTML(product.category.name) : "";
  return `
        <div class="product-card" style="animation-delay:${delay}s">
          <div class="product-img-wrap">
            <img src="product-images/${id}/Front View.png" alt="${escapeHTML(product.name)}" loading="lazy"
                 onerror="this.onerror=null;this.src='${OFQ_FALLBACK_IMG}';" />
            <div class="product-badge">New</div>
            <button class="product-fav" onclick="toggleFav(this, event)" aria-label="Add to wishlist">
              <svg viewBox="0 0 24 24" stroke-width="1.6"><path d="${OFQ_HEART_PATH}"/></svg>
            </button>
            <div class="product-actions">
              <button class="btn-cart magnetic" onclick="addProductToCart(${id}, this)">Add to Cart</button>
              <button class="btn-view magnetic" onclick="window.location='single-product.html?id=${id}'">View</button>
            </div>
          </div>
          <div class="product-info">
            <div class="product-cat">${category}</div>
            <div class="product-name">${escapeHTML(product.name)}</div>
            <div class="product-bottom">
              <div class="product-price">${formatPrice(product.price)}</div>
            </div>
          </div>
        </div>`;
}

/* ── Cart data (existing LoadCartItems / AddToCart servlets) ── */
async function fetchCartItems() {
  const response = await fetch("LoadCartItems");
  if (!response.ok) throw new Error("Cart request failed");
  const json = await response.json();
  return json.status ? (json.cartItem || []) : [];
}

function cartQty(item) {
  return parseInt(item.qty, 10) || 0;
}

function setCartBadge(count) {
  const badge = document.getElementById("cartBadge");
  if (!badge) return;
  badge.textContent = count;
  badge.hidden = count <= 0;
}

async function refreshCartCount() {
  try {
    const items = await fetchCartItems();
    setCartBadge(items.reduce((sum, item) => sum + cartQty(item), 0));
  } catch (e) {
    setCartBadge(0);
  }
}

async function addProductToCart(productId, btn, qty = 1) {
  const label = btn ? btn.textContent : "";
  if (btn) btn.disabled = true;
  try {
    const response = await fetch(`AddToCart?prId=${productId}&qty=${qty}`);
    const json = response.ok ? await response.json() : { status: false };
    if (json.status) {
      showToast(json.message || "Added to cart");
      await refreshCartCount();
      if (btn) {
        btn.textContent = "Added ✓";
        btn.classList.add("added");
        setTimeout(() => {
          btn.textContent = label;
          btn.classList.remove("added");
        }, 1800);
      }
    } else {
      showToast("Could not add this piece to your cart.");
    }
  } catch (e) {
    showToast("Could not add this piece to your cart.");
  } finally {
    if (btn) btn.disabled = false;
  }
}

/* ── Cart preview (dropdown from the bag icon) ── */
function renderCartPreview(items) {
  const body = document.getElementById("cpBody");
  const countEl = document.getElementById("cpCount");
  const totalEl = document.getElementById("cpTotal");
  if (!body) return;

  if (!items.length) {
    body.innerHTML = `<p class="cp-empty">Your bag is empty.</p>`;
    countEl.textContent = "0 pieces";
    totalEl.textContent = formatPrice(0);
    setCartBadge(0);
    return;
  }

  let total = 0;
  let count = 0;
  body.innerHTML = items.map((item) => {
    const p = item.product;
    const qty = cartQty(item);
    const line = (Number(p.price) || 0) * qty;
    total += line;
    count += qty;
    return `
      <div class="cp-item">
        <div class="cp-thumb"><img src="product-images/${Number(p.id)}/Front View.png" alt="${escapeHTML(p.name)}"
             onerror="this.style.visibility='hidden'" /></div>
        <div class="cp-info">
          <p class="cp-name">${escapeHTML(p.name)}</p>
          <p class="cp-meta">Qty ${qty} · ${formatPrice(p.price)}</p>
        </div>
        <p class="cp-line">${formatPrice(line)}</p>
      </div>`;
  }).join("");

  countEl.textContent = `${count} ${count === 1 ? "piece" : "pieces"}`;
  totalEl.textContent = formatPrice(total);
  setCartBadge(count);
}

function setCartPreviewOpen(open) {
  const panel = document.getElementById("cartPreview");
  const trigger = document.getElementById("cartBtn");
  if (!panel) return;
  panel.classList.toggle("open", open);
  if (trigger) trigger.setAttribute("aria-expanded", String(open));
}

async function toggleCartPreview(event) {
  if (event) event.stopPropagation();
  const panel = document.getElementById("cartPreview");
  if (!panel) return;
  if (panel.classList.contains("open")) {
    setCartPreviewOpen(false);
    return;
  }
  setCartPreviewOpen(true);
  document.getElementById("cpBody").innerHTML = `<p class="cp-empty">Loading your bag…</p>`;
  try {
    renderCartPreview(await fetchCartItems());
  } catch (e) {
    document.getElementById("cpBody").innerHTML = `<p class="cp-empty">Could not load your bag. Please try again.</p>`;
  }
}

/* ── Theme toggle (light / dark, remembered in localStorage) ── */
function updateThemeIcon() {
  const dark = document.body.classList.contains("dark-mode");
  const moon = document.getElementById("themeIconMoon");
  const sun = document.getElementById("themeIconSun");
  if (moon) moon.style.display = dark ? "none" : "block";
  if (sun) sun.style.display = dark ? "block" : "none";
}

function toggleTheme() {
  document.body.classList.toggle("dark-mode");
  const dark = document.body.classList.contains("dark-mode");
  localStorage.setItem("outfique-theme", dark ? "dark" : "light");
  updateThemeIcon();
  if (typeof showToast === "function") showToast(dark ? "Dark mode on" : "Light mode on");
}

/* ── Wiring ── */
document.addEventListener("click", (e) => {
  if (!e.target.closest("#cartWrap")) setCartPreviewOpen(false);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setCartPreviewOpen(false);
});

document.addEventListener("DOMContentLoaded", () => {
  updateThemeIcon();
  refreshCartCount();
});