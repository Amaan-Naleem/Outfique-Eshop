/* ═══════════════════════════════════════════════════
   OUTFIQUE — Products Page
   Animations & visual interactions ONLY.
   No filtering / search / backend logic — that is
   handled server-side (servlet + JSON).
   ═══════════════════════════════════════════════════ */

document.addEventListener("DOMContentLoaded", () => {

  /* ── Scroll Reveal (IntersectionObserver) ─────────── */

  const revealEls = document.querySelectorAll(".ofq-reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  /* Stagger product cards */
  document.querySelectorAll(".ofq-card.ofq-reveal").forEach((card, i) => {
    card.style.setProperty("--d", `${(i % 6) * 0.08}s`);
  });

  /* Sidebar reveal also triggers filter-group stagger via .in */
  const sidebar = document.getElementById("ofqSidebar");

  /* ── Search Bar Focus Glow ────────────────────────── */

  const search = document.getElementById("ofqSearch");
  const searchInput = document.getElementById("ofqSearchInput");

  if (search && searchInput) {
    searchInput.addEventListener("focus", () => search.classList.add("ofq-search--focus"));
    searchInput.addEventListener("blur", () => search.classList.remove("ofq-search--focus"));
  }

  /* ── Search Button Ripple ─────────────────────────── */

  const searchBtn = document.getElementById("ofqSearchBtn");

  if (searchBtn) {
    searchBtn.addEventListener("click", (e) => {
      const rect = searchBtn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement("span");

      ripple.className = "ofq-ripple";
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

      searchBtn.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });
  }

  /* ── Sort Dropdown ────────────────────────────────── */

  const sort = document.getElementById("ofqSort");
  const sortBtn = document.getElementById("ofqSortBtn");
  const sortMenu = document.getElementById("ofqSortMenu");
  const sortLabel = document.getElementById("ofqSortLabel");

  if (sort && sortBtn && sortMenu) {
    sortBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      sort.classList.toggle("ofq-sort--open");
    });

    sortMenu.querySelectorAll(".ofq-sort-item").forEach((item) => {
      item.addEventListener("click", () => {
        sortMenu
          .querySelectorAll(".ofq-sort-item")
          .forEach((el) => el.classList.remove("ofq-sort-item--active"));
        item.classList.add("ofq-sort-item--active");
        if (sortLabel) sortLabel.textContent = `Sort · ${item.textContent.trim()}`;
        sort.classList.remove("ofq-sort--open");
      });
    });

    document.addEventListener("click", (e) => {
      if (!sort.contains(e.target)) sort.classList.remove("ofq-sort--open");
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") sort.classList.remove("ofq-sort--open");
    });
  }

  /* ── Filter Accordions (delegated — survives re-render) ── */

  document.addEventListener("click", (e) => {
    const head = e.target.closest(".ofq-filter-head");
    if (!head) return;
    head.closest(".ofq-filter").classList.toggle("ofq-filter--open");
  });

  /* ── Colour Swatch Selection (single-select per group) ──── */

  document.addEventListener("click", (e) => {
    const swatch = e.target.closest(".ofq-swatch");
    if (!swatch) return;

    const group = swatch.closest(".ofq-swatches") || document;
    const wasActive = swatch.classList.contains("ofq-swatch--active");

    group.querySelectorAll(".ofq-swatch").forEach((el) => {
      el.classList.remove("ofq-swatch--active", "choosen");
    });

    if (!wasActive) {
      swatch.classList.add("ofq-swatch--active", "choosen");
    }
  });

  /* ── Chip Selection (single-select per group) ──────────── */

  document.addEventListener("click", (e) => {
    const chip = e.target.closest(".ofq-chip");
    if (!chip) return;

    const group = chip.closest(".ofq-chips") || document;
    const wasActive = chip.classList.contains("ofq-chip--active");

    group.querySelectorAll(".ofq-chip").forEach((el) => {
      el.classList.remove("ofq-chip--active", "choosen");
    });

    if (!wasActive) {
      chip.classList.add("ofq-chip--active", "choosen");
    }
  });

  /* ── Price Range Slider ───────────────────────────── */

  const PRICE_MIN = 120;
  const PRICE_MAX = 4800;

  window.ofqPriceRange = { start: PRICE_MIN, end: PRICE_MAX };

  const rangeTrack = document.getElementById("ofqRangeTrack");
  const rangeFill = document.getElementById("ofqRangeFill");
  const thumbMin = document.getElementById("ofqThumbMin");
  const thumbMax = document.getElementById("ofqThumbMax");
  const priceMinLabel = document.getElementById("ofqPriceMin");
  const priceMaxLabel = document.getElementById("ofqPriceMax");

  if (rangeTrack && rangeFill && thumbMin && thumbMax) {
    const state = { min: 0, max: 100 }; // percentages

    const toPrice = (pct) =>
      Math.round(PRICE_MIN + ((PRICE_MAX - PRICE_MIN) * pct) / 100);

    const paint = () => {
      thumbMin.style.left = `${state.min}%`;
      thumbMax.style.left = `${state.max}%`;
      rangeFill.style.left = `${state.min}%`;
      rangeFill.style.right = `${100 - state.max}%`;

      window.ofqPriceRange.start = toPrice(state.min);
      window.ofqPriceRange.end = toPrice(state.max);

      if (priceMinLabel) priceMinLabel.textContent = "Rs " + window.ofqPriceRange.start.toLocaleString();
      if (priceMaxLabel) priceMaxLabel.textContent = "Rs " + window.ofqPriceRange.end.toLocaleString();
    };

    window.ofqResetPriceRange = () => {
      state.min = 0;
      state.max = 100;
      paint();
    };

    const startDrag = (thumb, key) => (downEvent) => {
      downEvent.preventDefault();

      const move = (moveEvent) => {
        const clientX = moveEvent.touches
          ? moveEvent.touches[0].clientX
          : moveEvent.clientX;
        const rect = rangeTrack.getBoundingClientRect();
        let pct = ((clientX - rect.left) / rect.width) * 100;
        pct = Math.max(0, Math.min(100, pct));

        if (key === "min") state.min = Math.min(pct, state.max - 6);
        else state.max = Math.max(pct, state.min + 6);

        paint();
      };

      const stop = () => {
        window.removeEventListener("mousemove", move);
        window.removeEventListener("mouseup", stop);
        window.removeEventListener("touchmove", move);
        window.removeEventListener("touchend", stop);
      };

      window.addEventListener("mousemove", move);
      window.addEventListener("mouseup", stop);
      window.addEventListener("touchmove", move, { passive: true });
      window.addEventListener("touchend", stop);
    };

    thumbMin.addEventListener("mousedown", startDrag(thumbMin, "min"));
    thumbMax.addEventListener("mousedown", startDrag(thumbMax, "max"));
    thumbMin.addEventListener("touchstart", startDrag(thumbMin, "min"), { passive: false });
    thumbMax.addEventListener("touchstart", startDrag(thumbMax, "max"), { passive: false });

    paint();
  }

  /* ── Wishlist Toggle (visual state only) ─────────── */

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".ofq-wish");
    if (!btn) return;
    btn.classList.toggle("ofq-wish--active");
    const icon = btn.querySelector("i");
    if (icon) {
      icon.classList.toggle("fa-regular");
      icon.classList.toggle("fa-solid");
    }
  });

  /* ── Mobile Sidebar Drawer ────────────────────────── */

  const fab = document.getElementById("ofqFilterFab");
  const scrim = document.getElementById("ofqScrim");
  const sidebarClose = document.getElementById("ofqSidebarClose");

  const openSidebar = () => {
    if (!sidebar) return;
    sidebar.classList.add("ofq-sidebar--open");
    if (scrim) scrim.classList.add("ofq-scrim--show");
    document.body.style.overflow = "hidden";
  };

  const closeSidebar = () => {
    if (!sidebar) return;
    sidebar.classList.remove("ofq-sidebar--open");
    if (scrim) scrim.classList.remove("ofq-scrim--show");
    document.body.style.overflow = "";
  };

  if (fab) fab.addEventListener("click", openSidebar);
  if (scrim) scrim.addEventListener("click", closeSidebar);
  if (sidebarClose) sidebarClose.addEventListener("click", closeSidebar);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeSidebar();
  });

  /* ── Subtle Background Parallax ───────────────────── */

  const shapes = document.querySelectorAll(".ofq-bg-shape");
  let ticking = false;

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;

      requestAnimationFrame(() => {
        const y = window.scrollY;
        shapes.forEach((shape, i) => {
          const speed = 0.03 + i * 0.02;
          shape.style.translate = `0 ${y * speed}px`;
        });
        ticking = false;
      });
    },
    { passive: true }
  );

});