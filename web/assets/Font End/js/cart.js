/* Outfique — Cart (design animations only, no data) */
const $ = (s, r = document) => r.querySelector(s);

/* remove animation: call from your own remove logic, or click .remove */
$("#cart-item-container").addEventListener("click", e => {
  const el = e.target.closest(".item");
  if (!el || !e.target.closest(".remove")) return;
  el.style.maxHeight = el.offsetHeight + "px";
  el.classList.add("removing");
  setTimeout(() => { el.classList.add("collapse"); setTimeout(() => el.remove(), 450); }, 350);
});

/* toast: toast("message") */
let tt;
function toast(m) { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2200); }

/* ripple */
document.addEventListener("click", e => {
  const b = e.target.closest(".ripple"); if (!b) return;
  const r = b.getBoundingClientRect(), s = Math.max(r.width, r.height), i = document.createElement("span");
  i.className = "ink"; i.style.cssText = `width:${s}px;height:${s}px;left:${e.clientX - r.left - s / 2}px;top:${e.clientY - r.top - s / 2}px`;
  b.appendChild(i); setTimeout(() => i.remove(), 600);
});

/* empty cart state: shows "Your cart is empty" whenever #items has no rows */
const cartWrap = $("#cartWrap"), emptyState = $("#emptyState"), shipBox = $("#shipBox"), itemsEl = $("#cart-item-container");
function syncEmpty() {
  const n = itemsEl.querySelectorAll(".item:not(.removing)").length;
  const empty = n === 0;
  cartWrap.style.display = empty ? "none" : "";
  shipBox.style.display = empty ? "none" : "";
  emptyState.classList.toggle("show", empty);
  $("#itemCount").textContent = empty ? "" : "(" + n + (n === 1 ? " item)" : " items)");
  $("#bagCount").textContent = n;
  itemsEl.querySelectorAll(".item").forEach((it, i) => it.style.setProperty("--i", i));
}
new MutationObserver(() => setTimeout(syncEmpty, 0)).observe(itemsEl, { childList: true });
syncEmpty();

/* clear shopping cart: staggered slide-out */
$("#clearCart").addEventListener("click", () => {
  const rows = [...itemsEl.querySelectorAll(".item")];
  if (!rows.length) return;
  rows.forEach((el, i) => setTimeout(() => {
    el.style.maxHeight = el.offsetHeight + "px";
    el.classList.add("removing");
    setTimeout(() => { el.classList.add("collapse"); setTimeout(() => { el.remove(); syncEmpty(); }, 450); }, 350);
  }, i * 120));
});