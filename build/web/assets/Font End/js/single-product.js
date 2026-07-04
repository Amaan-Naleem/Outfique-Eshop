/* ============================================================
   OUTFIQUE — Single Product
   Frontend animation & interaction layer ONLY.
   No cart / wishlist / checkout / API logic.
   ============================================================ */
function selectVariant(btn) {
    btn.parentElement.querySelectorAll(".variant__btn").forEach(b => b.classList.remove("is-selected"));
    btn.classList.add("is-selected");
}
document.addEventListener("DOMContentLoaded", () => {

  /* ---------- 1. Gallery thumbnail switching (fade transition) ---------- */
  const mainImage = document.getElementById("mainImage");
  const thumbs = document.querySelectorAll(".thumb");

  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      if (thumb.classList.contains("is-active")) return;
      thumbs.forEach((t) => t.classList.remove("is-active"));
      thumb.classList.add("is-active");

      const thumbImg = thumb.querySelector("img");
      if (thumbImg && thumbImg.src) {
        mainImage.classList.remove("is-active");
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            mainImage.src = thumbImg.src;
            mainImage.classList.add("is-active");
          })
        );
      }
    });
  });

  /* ---------- 2. Scroll-triggered reveal (fade / blur up, staggered) ---------- */
  const reveals = document.querySelectorAll(".reveal");
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );
  reveals.forEach((el) => io.observe(el));

  /* ---------- 3. Quantity stepper (visual only) ---------- */
  const qtyValue = document.getElementById("add-to-cart-qty");
  document.querySelectorAll(".qty__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const step = parseInt(btn.dataset.step, 10);
      let val = parseInt(qtyValue.textContent, 10) + step;
      val = Math.max(1, Math.min(6, val));
      qtyValue.textContent = val;
      qtyValue.animate(
        [{ transform: "scale(1.25)" }, { transform: "scale(1)" }],
        { duration: 260, easing: "cubic-bezier(.22,.61,.36,1)" }
      );
    });
  });

  /* ---------- 4. Wishlist pulse micro-interaction ---------- */
  const wishBtn = document.getElementById("wishBtn");
  if (wishBtn) {
    wishBtn.addEventListener("click", () => {
      wishBtn.classList.toggle("is-active");
      wishBtn.classList.add("pulse");
      wishBtn.addEventListener(
        "animationend",
        () => wishBtn.classList.remove("pulse"),
        { once: true }
      );
    });
  }

  /* ---------- 5. Button ripple effect ---------- */
  document.querySelectorAll(".ripple").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const circle = document.createElement("span");
      circle.className = "ink";
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      circle.style.width = circle.style.height = size + "px";
      circle.style.left = e.clientX - rect.left - size / 2 + "px";
      circle.style.top = e.clientY - rect.top - size / 2 + "px";
      btn.appendChild(circle);
      circle.addEventListener("animationend", () => circle.remove());
    });
  });

  /* ---------- 6. (image parallax removed — placeholder has no detail) ---------- */

  /* ---------- 7. Recently-viewed slider: drag to scroll ---------- */
  const slider = document.getElementById("slider");
  if (slider) {
    let down = false, startX, scrollLeft;
    slider.addEventListener("mousedown", (e) => {
      down = true; slider.classList.add("dragging");
      startX = e.pageX - slider.offsetLeft; scrollLeft = slider.scrollLeft;
    });
    ["mouseleave", "mouseup"].forEach((ev) =>
      slider.addEventListener(ev, () => { down = false; slider.classList.remove("dragging"); })
    );
    slider.addEventListener("mousemove", (e) => {
      if (!down) return;
      e.preventDefault();
      const x = e.pageX - slider.offsetLeft;
      slider.scrollLeft = scrollLeft - (x - startX) * 1.4;
    });
  }

  /* ---------- 8. Soft parallax drift on ambient blobs ---------- */
  const blobs = document.querySelectorAll(".blob");
  if (blobs.length && window.matchMedia("(pointer:fine)").matches) {
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      blobs.forEach((b, i) => {
        b.style.transform = `translateY(${y * (0.03 + i * 0.015)}px)`;
      });
    }, { passive: true });
  }
});

