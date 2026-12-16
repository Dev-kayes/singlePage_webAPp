/* ============================================================
   SINPAGE — script.js
   Navbar + Hero interactions
   ============================================================ */
(function () {
  "use strict";

  const isTouch = window.matchMedia(
    "(hover: none) and (pointer: coarse)",
  ).matches;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  /* ============================================================
     PART A — NAVBAR
     ============================================================ */

  // ---------- Mobile Menu ----------
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const menuOverlay = document.getElementById("menuOverlay");
  const closeMenu = document.getElementById("closeMenu");

  function openMenu() {
    mobileMenu.classList.add("open");
    menuOverlay.classList.add("active");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMenuFunc() {
    mobileMenu.classList.remove("open");
    menuOverlay.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (menuToggle) {
    menuToggle.addEventListener("click", () => {
      if (mobileMenu.classList.contains("open")) closeMenuFunc();
      else openMenu();
    });
  }

  if (closeMenu) closeMenu.addEventListener("click", closeMenuFunc);
  if (menuOverlay) menuOverlay.addEventListener("click", closeMenuFunc);

  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      mobileMenu &&
      mobileMenu.classList.contains("open")
    ) {
      closeMenuFunc();
    }
  });

  // ---------- Search demo ----------
  const searchInputs = document.querySelectorAll(".search-input");
  searchInputs.forEach((input) => {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const query = input.value.trim();
        if (query) {
          console.log(`Searching for: ${query}`);
          input.style.borderColor = "#B6FF00";
          setTimeout(() => {
            input.style.borderColor = "";
          }, 600);
        }
      }
    });
  });

  /* ============================================================
     PART B — HERO SECTION
     ============================================================ */

  const hero = document.getElementById("hero");
  if (!hero) return;

  const isSmallScreen = window.innerWidth < 1024;

  /* ---------- 1. Background particles ---------- */
  const particleContainer = document.getElementById("heroParticles");
  if (particleContainer && !prefersReducedMotion) {
    for (let i = 0; i < 18; i++) {
      const p = document.createElement("span");
      p.className = "particle";
      p.style.left = Math.random() * 100 + "%";
      p.style.top = Math.random() * 100 + "%";
      p.style.opacity = (0.15 + Math.random() * 0.35).toFixed(2);
      p.style.animation = `driftParticle ${6 + Math.random() * 8}s ease-in-out ${Math.random() * 4}s infinite`;
      particleContainer.appendChild(p);
    }
  }

  /* ---------- 2. Product particles ---------- */
  const productParticleContainer = document.getElementById("productParticles");
  if (productParticleContainer && !prefersReducedMotion) {
    for (let i = 0; i < 8; i++) {
      const p = document.createElement("span");
      p.className = "product-particle";
      p.style.left = 15 + Math.random() * 70 + "%";
      p.style.top = 15 + Math.random() * 70 + "%";
      p.style.animationDelay = (Math.random() * 6).toFixed(2) + "s";
      p.style.animationDuration = (6 + Math.random() * 6).toFixed(2) + "s";
      productParticleContainer.appendChild(p);
    }
  }

  /* ---------- 3. Mouse-following glowing circle (hero only) ---------- */
  const heroCursor = document.getElementById("heroCursor");
  if (heroCursor && !isTouch && !prefersReducedMotion) {
    let mouseX = 0;
    let mouseY = 0;
    let circleX = 0;
    let circleY = 0;
    let cursorRaf = null;

    hero.addEventListener("mouseenter", () => {
      heroCursor.style.opacity = "1";
    });

    hero.addEventListener("mouseleave", () => {
      heroCursor.style.opacity = "0";
      heroCursor.classList.remove("active");
    });

    hero.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      const interactive = e.target.closest(
        "a, button, .interactive, .magnetic, .float-card",
      );
      if (interactive) {
        heroCursor.classList.add("active");
      } else {
        heroCursor.classList.remove("active");
      }
    });

    function animateHeroCursor() {
      circleX += (mouseX - circleX) * 0.18;
      circleY += (mouseY - circleY) * 0.18;
      heroCursor.style.transform = `translate(${circleX}px, ${circleY}px) translate(-50%, -50%)`;
      cursorRaf = requestAnimationFrame(animateHeroCursor);
    }
    animateHeroCursor();

    const rmQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    rmQuery.addEventListener("change", (e) => {
      if (e.matches) {
        cancelAnimationFrame(cursorRaf);
        heroCursor.style.opacity = "0";
      }
    });
  }

  /* ---------- 4. Radial glow follows mouse ---------- */
  const bgGlow = document.getElementById("heroBgGlow");
  if (bgGlow && !isTouch && !prefersReducedMotion) {
    let targetX = 50;
    let targetY = 50;
    let currentX = 50;
    let currentY = 50;

    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width) * 100;
      targetY = ((e.clientY - rect.top) / rect.height) * 100;
    });

    function updateGlow() {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      bgGlow.style.background = `radial-gradient(600px circle at ${currentX}% ${currentY}%, rgba(182, 255, 0, 0.12), transparent 60%)`;
      requestAnimationFrame(updateGlow);
    }
    updateGlow();
  }

  /* ---------- 5. 3D tilt on product ---------- */
  const tiltEl = document.getElementById("productTilt");
  const stage = document.getElementById("productStage");

  if (tiltEl && stage && !isTouch && !prefersReducedMotion && !isSmallScreen) {
    const MAX_ROTATE = 10;
    let targetRotX = 0;
    let targetRotY = 0;
    let currentRotX = 0;
    let currentRotY = 0;

    let floatY = 0;
    let floatPhase = 0;

    stage.addEventListener("mousemove", (e) => {
      const rect = stage.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const ox = (px - 0.5) * 2;
      const oy = (py - 0.5) * 2;
      targetRotY = ox * MAX_ROTATE;
      targetRotX = -oy * MAX_ROTATE;
    });

    stage.addEventListener("mouseleave", () => {
      targetRotX = 0;
      targetRotY = 0;
    });

    // Disable CSS float animation so tilt + float combine cleanly
    tiltEl.style.animation = "none";

    function updateTiltAndFloat() {
      currentRotX += (targetRotX - currentRotX) * 0.12;
      currentRotY += (targetRotY - currentRotY) * 0.12;

      floatPhase += 0.018;
      floatY = Math.sin(floatPhase) * 10;

      tiltEl.style.transform = `perspective(900px) rotateX(${currentRotX}deg) rotateY(${currentRotY}deg) translateY(${floatY}px)`;

      requestAnimationFrame(updateTiltAndFloat);
    }
    updateTiltAndFloat();
  }

  /* ---------- 6. Magnetic button effect ---------- */
  const magneticEls = document.querySelectorAll(".magnetic");
  if (!isTouch && !prefersReducedMotion) {
    magneticEls.forEach((el) => {
      let targetX = 0;
      let targetY = 0;
      let currentX = 0;
      let currentY = 0;

      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        targetX = (e.clientX - cx) * 0.18;
        targetY = (e.clientY - cy) * 0.18;
      });

      el.addEventListener("mouseleave", () => {
        targetX = 0;
        targetY = 0;
      });

      function animateMagnetic() {
        currentX += (targetX - currentX) * 0.15;
        currentY += (targetY - currentY) * 0.15;
        el.style.transform = `translate(${currentX}px, ${currentY}px)`;
        requestAnimationFrame(animateMagnetic);
      }
      animateMagnetic();
    });
  }
})();
/* ============================================================
   PRODUCT SHOWCASE CAROUSEL — SINPAGE
   Isolated IIFE — does not affect navbar/hero logic
   ============================================================ */
(function () {
  "use strict";

  const section = document.getElementById("productCarouselSection");
  if (!section) return;

  const track = document.getElementById("productCarouselTrack");
  const viewport = document.getElementById("productCarouselViewport");
  const prevBtn = document.getElementById("productCarouselPrev");
  const nextBtn = document.getElementById("productCarouselNext");
  const progressTrack = document.getElementById("productCarouselProgressTrack");
  const currentEl = document.getElementById("productCarouselCurrent");
  const totalEl = document.getElementById("productCarouselTotal");

  if (!track || !viewport || !prevBtn || !nextBtn || !progressTrack) return;

  /* ---------- Product Data ---------- */
  const PRODUCTS = [
    {
      id: 1,
      name: "Aero Flux Sneaker",
      category: "Footwear",
      price: 189,
      originalPrice: 249,
      rating: 4.9,
      ratingCount: 128,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
      alt: "Aero Flux Sneaker in neon lime lighting",
    },
    {
      id: 2,
      name: "Nebula Tech Jacket",
      category: "Outerwear",
      price: 299,
      originalPrice: null,
      rating: 4.8,
      ratingCount: 94,
      image:
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
      alt: "Nebula Tech Jacket in minimal studio lighting",
    },
    {
      id: 3,
      name: "Pulse Smart Watch",
      category: "Accessories",
      price: 349,
      originalPrice: 429,
      rating: 4.7,
      ratingCount: 210,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
      alt: "Pulse Smart Watch with sleek metallic finish",
    },
    {
      id: 4,
      name: "Orbit Backpack",
      category: "Bags",
      price: 159,
      originalPrice: 199,
      rating: 4.6,
      ratingCount: 76,
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
      alt: "Orbit Backpack in matte black finish",
    },
    {
      id: 5,
      name: "Vertex Sunglasses",
      category: "Eyewear",
      price: 129,
      originalPrice: null,
      rating: 4.8,
      ratingCount: 58,
      image:
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
      alt: "Vertex Sunglasses with dark reflective lenses",
    },
    {
      id: 6,
      name: "Lumen Headphones",
      category: "Audio",
      price: 279,
      originalPrice: 349,
      rating: 4.9,
      ratingCount: 163,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
      alt: "Lumen Headphones with premium over-ear design",
    },
  ];

  /* ---------- State ---------- */
  const isTouch = window.matchMedia(
    "(hover: none) and (pointer: coarse)",
  ).matches;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  let cardsPerView = 3;
  let currentIndex = 0;
  let maxIndex = 0;
  let autoplayTimer = null;
  let isPaused = false;
  let isTransitioning = false;
  const AUTOPLAY_DELAY = 4500;

  /* ---------- Build Cards ---------- */
  function createCardHTML(product) {
    const hasOriginal = product.originalPrice != null;
    const originalHTML = hasOriginal
      ? `<span class="product-carousel-price-original">$${product.originalPrice}</span>`
      : "";

    return `
      <article class="product-carousel-card" role="listitem" data-id="${product.id}">
        <div class="product-carousel-media">
          <button class="product-carousel-wish" type="button" aria-label="Add ${product.name} to wishlist" aria-pressed="false">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          <img src="${product.image}" alt="${product.alt}" loading="lazy" draggable="false">
        </div>
        <div class="product-carousel-body">
          <span class="product-carousel-category">${product.category}</span>
          <h3 class="product-carousel-name">${product.name}</h3>
          <div class="product-carousel-meta">
            <div class="product-carousel-price">
              <span class="product-carousel-price-current">$${product.price}</span>
              ${originalHTML}
            </div>
            <div class="product-carousel-rating" aria-label="Rated ${product.rating} out of 5">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
              </svg>
              <span>${product.rating}</span>
              <span class="product-carousel-rating-count">(${product.ratingCount})</span>
            </div>
          </div>
          <button class="product-carousel-cta" type="button">
            <span>VIEW DETAILS</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </button>
        </div>
      </article>
    `;
  }

  function renderCards() {
    track.innerHTML = PRODUCTS.map(createCardHTML).join("");
  }

  /* ---------- Progress Segments ---------- */
  function renderProgress() {
    progressTrack.innerHTML = "";
    PRODUCTS.forEach((product, idx) => {
      const seg = document.createElement("button");
      seg.type = "button";
      seg.className = "product-carousel-progress-seg";
      seg.setAttribute("role", "tab");
      seg.setAttribute("aria-label", `Go to ${product.name}`);
      seg.dataset.index = String(idx);
      progressTrack.appendChild(seg);
    });
    if (totalEl) {
      totalEl.textContent = String(PRODUCTS.length).padStart(2, "0");
    }
  }

  /* ---------- Layout math ---------- */
  function getCardWidth() {
    const firstCard = track.querySelector(".product-carousel-card");
    if (!firstCard) return 0;
    const style = window.getComputedStyle(track);
    const gap = parseFloat(style.gap) || 0;
    return firstCard.getBoundingClientRect().width + gap;
  }

  function getMaxIndex() {
    return Math.max(0, PRODUCTS.length - cardsPerView);
  }

  function updateCardsPerView() {
    const w = window.innerWidth;
    if (w <= 700) cardsPerView = 1;
    else if (w <= 1024) cardsPerView = 2;
    else cardsPerView = 3;
    maxIndex = getMaxIndex();
    if (currentIndex > maxIndex) currentIndex = maxIndex;
  }

  /* ---------- Slide ---------- */
  function updateTrack(animate = true) {
    const cardWidth = getCardWidth();
    if (cardWidth <= 0) {
      // layout not ready, retry next frame
      requestAnimationFrame(() => updateTrack(animate));
      return;
    }
    const offset = -currentIndex * cardWidth;
    track.style.transition =
      animate && !prefersReducedMotion
        ? "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)"
        : "none";
    track.style.transform = `translate3d(${offset}px, 0, 0)`;

    // Active card highlight
    const cards = track.querySelectorAll(".product-carousel-card");
    cards.forEach((card, idx) => {
      card.classList.toggle(
        "is-active",
        idx === currentIndex + Math.floor(cardsPerView / 2),
      );
    });

    updateProgressUI();
    updateButtons();
  }

  function updateProgressUI() {
    const segs = progressTrack.querySelectorAll(
      ".product-carousel-progress-seg",
    );
    segs.forEach((seg, idx) => {
      seg.classList.toggle("is-active", idx === currentIndex);
      seg.classList.toggle("is-paused", isPaused);
      seg.setAttribute(
        "aria-selected",
        idx === currentIndex ? "true" : "false",
      );
    });

    if (currentEl) {
      currentEl.textContent = String(currentIndex + 1).padStart(2, "0");
    }
  }

  function updateButtons() {
    prevBtn.disabled = currentIndex <= 0;
    nextBtn.disabled = currentIndex >= maxIndex;
  }

  /* ---------- Navigation ---------- */
  function goTo(index, userInitiated = false) {
    if (isTransitioning) return;
    const clamped = Math.max(0, Math.min(index, maxIndex));
    if (clamped === currentIndex && userInitiated) return;

    isTransitioning = true;
    currentIndex = clamped;
    updateTrack(true);

    // Reset transition lock
    setTimeout(() => {
      isTransitioning = false;
    }, 750);

    if (userInitiated) {
      resetAutoplay();
    }
  }

  function next() {
    if (currentIndex >= maxIndex) {
      goTo(0, true);
    } else {
      goTo(currentIndex + 1, true);
    }
  }

  function prev() {
    if (currentIndex <= 0) {
      goTo(maxIndex, true);
    } else {
      goTo(currentIndex - 1, true);
    }
  }

  /* ---------- Autoplay ---------- */
  function startAutoplay() {
    if (prefersReducedMotion || isPaused) return;
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      if (isTransitioning || isPaused) return;
      if (currentIndex >= maxIndex) {
        goTo(0, false);
      } else {
        goTo(currentIndex + 1, false);
      }
    }, AUTOPLAY_DELAY);

    // Restart progress animation
    const activeSeg = progressTrack.querySelector(
      ".product-carousel-progress-seg.is-active",
    );
    if (activeSeg) {
      activeSeg.classList.remove("is-active");
      void activeSeg.offsetWidth;
      activeSeg.classList.add("is-active");
    }
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  function resetAutoplay() {
    stopAutoplay();
    startAutoplay();
  }

  function pauseAutoplay() {
    isPaused = true;
    stopAutoplay();
    progressTrack
      .querySelectorAll(".product-carousel-progress-seg")
      .forEach((seg) => {
        seg.classList.add("is-paused");
      });
  }

  function resumeAutoplay() {
    isPaused = false;
    progressTrack
      .querySelectorAll(".product-carousel-progress-seg")
      .forEach((seg) => {
        seg.classList.remove("is-paused");
      });
    startAutoplay();
  }

  /* ---------- Wishlist toggle (event delegation) ---------- */
  track.addEventListener("click", (e) => {
    const wishBtn = e.target.closest(".product-carousel-wish");
    if (!wishBtn) return;
    e.stopPropagation();
    const isActive = wishBtn.classList.toggle("is-active");
    wishBtn.setAttribute("aria-pressed", isActive ? "true" : "false");
    const card = wishBtn.closest(".product-carousel-card");
    const name = card
      ? card.querySelector(".product-carousel-name")?.textContent
      : "";
    wishBtn.setAttribute(
      "aria-label",
      isActive ? `Remove ${name} from wishlist` : `Add ${name} to wishlist`,
    );
  });

  /* ---------- CTA demo ---------- */
  track.addEventListener("click", (e) => {
    const cta = e.target.closest(".product-carousel-cta");
    if (!cta) return;
    const card = cta.closest(".product-carousel-card");
    const name = card
      ? card.querySelector(".product-carousel-name")?.textContent
      : "";
    console.log(`View details: ${name}`);
  });

  /* ---------- Nav buttons ---------- */
  prevBtn.addEventListener("click", () => prev());
  nextBtn.addEventListener("click", () => next());

  /* ---------- Progress segs (event delegation) ---------- */
  progressTrack.addEventListener("click", (e) => {
    const seg = e.target.closest(".product-carousel-progress-seg");
    if (!seg) return;
    const idx = parseInt(seg.dataset.index, 10);
    if (!isNaN(idx)) goTo(idx, true);
  });

  /* ---------- Keyboard navigation ---------- */
  section.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  });

  // Make carousel focusable for keyboard
  viewport.setAttribute("tabindex", "0");
  viewport.setAttribute("aria-roledescription", "carousel");
  viewport.setAttribute("aria-label", "Product showcase carousel");

  /* ---------- Touch swipe ---------- */
  let touchStartX = 0;
  let touchStartY = 0;
  let touchStartTime = 0;
  let isSwiping = false;

  viewport.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchStartTime = Date.now();
      isSwiping = true;
      stopAutoplay();
    },
    { passive: true },
  );

  viewport.addEventListener(
    "touchmove",
    (e) => {
      if (!isSwiping) return;
      const dx = e.touches[0].clientX - touchStartX;
      const dy = e.touches[0].clientY - touchStartY;
      // Ignore vertical scroll
      if (Math.abs(dy) > Math.abs(dx)) {
        isSwiping = false;
      }
    },
    { passive: true },
  );

  viewport.addEventListener(
    "touchend",
    (e) => {
      if (!isSwiping) return;
      isSwiping = false;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dt = Date.now() - touchStartTime;
      const threshold = 50;

      if (dt < 500 && Math.abs(dx) > threshold) {
        if (dx < 0) next();
        else prev();
      }
      resetAutoplay();
    },
    { passive: true },
  );

  /* ---------- Hover pause ---------- */
  if (!isTouch) {
    const wrapper = section.querySelector(".product-carousel-wrapper");
    if (wrapper) {
      wrapper.addEventListener("mouseenter", pauseAutoplay);
      wrapper.addEventListener("mouseleave", resumeAutoplay);
    }
  }

  /* ---------- Page visibility ---------- */
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      pauseAutoplay();
    } else if (!isPaused) {
      resumeAutoplay();
    }
  });

  /* ---------- Resize handler (debounced) ---------- */
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const prevCPV = cardsPerView;
      updateCardsPerView();
      if (prevCPV !== cardsPerView) {
        // Recompute position without animation
        updateTrack(false);
        requestAnimationFrame(() => updateTrack(false));
      } else {
        updateTrack(false);
      }
    }, 150);
  });

  /* ---------- IntersectionObserver reveal ---------- */
  function setupReveal() {
    const revealEls = section.querySelectorAll(".product-carousel-reveal");
    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" },
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* ---------- Init ---------- */
  function init() {
    renderCards();
    renderProgress();
    updateCardsPerView();
    // Wait for layout
    requestAnimationFrame(() => {
      updateTrack(false);
      updateProgressUI();
      updateButtons();
    });

    setupReveal();

    if (!prefersReducedMotion) {
      startAutoplay();
    }

    // Re-evaluate autoplay on reduced-motion change
    const rmQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    rmQuery.addEventListener("change", (e) => {
      if (e.matches) {
        stopAutoplay();
      } else {
        startAutoplay();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
/* ============================================================
   SHOP / PRODUCT LISTING — SINPAGE
   Isolated IIFE — does not affect navbar/hero/carousel
   ============================================================ */
(function () {
  "use strict";

  const section = document.getElementById("shopSection");
  if (!section) return;

  const grid = document.getElementById("shopGrid");
  const emptyEl = document.getElementById("shopEmpty");
  const totalCountEl = document.getElementById("shopTotalCount");
  const searchInput = document.getElementById("shopSearchInput");
  const sortSelect = document.getElementById("shopSortSelect");
  const loadMoreBtn = document.getElementById("shopLoadMore");
  const loadMoreInfo = document.getElementById("shopLoadMoreInfo");
  const activeChipsEl = document.getElementById("shopActiveChips");
  const clearBtn = document.getElementById("shopClearFilters");
  const emptyResetBtn = document.getElementById("shopEmptyReset");

  const sidebar = document.getElementById("shopSidebar");
  const filterToggle = document.getElementById("shopFilterToggle");
  const drawerOverlay = document.getElementById("shopDrawerOverlay");

  const modalOverlay = document.getElementById("shopModalOverlay");
  const modalBody = document.getElementById("shopModalBody");
  const modalClose = document.getElementById("shopModalClose");

  const toastEl = document.getElementById("shopToast");

  const priceMinInput = document.getElementById("shopPriceMin");
  const priceMaxInput = document.getElementById("shopPriceMax");
  const priceMinLabel = document.getElementById("shopPriceMinLabel");
  const priceMaxLabel = document.getElementById("shopPriceMaxLabel");
  const rangeFill = document.getElementById("shopRangeFill");

  if (!grid) return;

  const isTouch = window.matchMedia(
    "(hover: none) and (pointer: coarse)",
  ).matches;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  /* ---------- Product Data ---------- */
  const PRODUCTS = [
    {
      id: "p1",
      name: "Aero Flux Sneaker",
      category: "Sneakers",
      brand: "Nike",
      price: 189,
      originalPrice: 249,
      rating: 4.9,
      reviews: 128,
      inStock: true,
      isNew: true,
      image:
        "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80",
      sizes: ["US 7", "US 8", "US 9", "US 10", "US 11"],
      desc: "Ultra-light performance sneaker with breathable mesh upper and responsive cushioning.",
    },
    {
      id: "p2",
      name: "Nebula Tech Jacket",
      category: "Clothing",
      brand: "Adidas",
      price: 299,
      originalPrice: null,
      rating: 4.8,
      reviews: 94,
      inStock: true,
      isNew: true,
      image:
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
      sizes: ["S", "M", "L", "XL"],
      desc: "Weather-resistant tech jacket with minimalist profile and hidden utility pockets.",
    },
    {
      id: "p3",
      name: "Pulse Smart Watch",
      category: "Watches",
      brand: "Apple",
      price: 349,
      originalPrice: 429,
      rating: 4.7,
      reviews: 210,
      inStock: true,
      isNew: false,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80",
      sizes: null,
      desc: "Advanced health tracking, always-on display, and seamless ecosystem integration.",
    },
    {
      id: "p4",
      name: "Orbit Backpack",
      category: "Accessories",
      brand: "Other",
      price: 159,
      originalPrice: 199,
      rating: 4.6,
      reviews: 76,
      inStock: true,
      isNew: false,
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80",
      sizes: null,
      desc: "Water-repellent commuter backpack with padded laptop sleeve and anti-theft pocket.",
    },
    {
      id: "p5",
      name: "Vertex Sunglasses",
      category: "Accessories",
      brand: "Other",
      price: 129,
      originalPrice: null,
      rating: 4.8,
      reviews: 58,
      inStock: true,
      isNew: true,
      image:
        "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
      sizes: null,
      desc: "Polarized lenses with UV400 protection and lightweight titanium frame.",
    },
    {
      id: "p6",
      name: "Lumen Headphones",
      category: "Electronics",
      brand: "Samsung",
      price: 279,
      originalPrice: 349,
      rating: 4.9,
      reviews: 163,
      inStock: true,
      isNew: false,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
      sizes: null,
      desc: "Studio-grade wireless headphones with active noise cancellation and 40h battery.",
    },
    {
      id: "p7",
      name: "Nova Runner Pro",
      category: "Sneakers",
      brand: "Adidas",
      price: 219,
      originalPrice: 269,
      rating: 4.7,
      reviews: 142,
      inStock: true,
      isNew: false,
      image:
        "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=600&q=80",
      sizes: ["US 8", "US 9", "US 10", "US 11"],
      desc: "Road-running shoe with carbon plate propulsion and adaptive foam midsole.",
    },
    {
      id: "p8",
      name: "Eclipse Hoodie",
      category: "Clothing",
      brand: "Adidas",
      price: 129,
      originalPrice: 159,
      rating: 4.5,
      reviews: 88,
      inStock: true,
      isNew: false,
      image:
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80",
      sizes: ["S", "M", "L", "XL"],
      desc: "Heavyweight oversized hoodie in premium brushed cotton fleece.",
    },
    {
      id: "p9",
      name: "Phantom Buds",
      category: "Electronics",
      brand: "Apple",
      price: 179,
      originalPrice: 219,
      rating: 4.8,
      reviews: 276,
      inStock: true,
      isNew: true,
      image:
        "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80",
      sizes: null,
      desc: "True wireless earbuds with spatial audio and adaptive transparency mode.",
    },
    {
      id: "p10",
      name: "Chrono Steel Watch",
      category: "Watches",
      brand: "Samsung",
      price: 299,
      originalPrice: null,
      rating: 4.6,
      reviews: 67,
      inStock: false,
      isNew: false,
      image:
        "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=600&q=80",
      sizes: null,
      desc: "Stainless steel smartwatch with sapphire crystal and 7-day battery.",
    },
    {
      id: "p11",
      name: "Terra Crossbody",
      category: "Accessories",
      brand: "Other",
      price: 89,
      originalPrice: 119,
      rating: 4.4,
      reviews: 53,
      inStock: true,
      isNew: false,
      image:
        "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=600&q=80",
      sizes: null,
      desc: "Compact crossbody bag with modular straps and recycled nylon construction.",
    },
    {
      id: "p12",
      name: "Zenith Cap",
      category: "Clothing",
      brand: "Nike",
      price: 39,
      originalPrice: null,
      rating: 4.5,
      reviews: 41,
      inStock: true,
      isNew: false,
      image:
        "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80",
      sizes: ["One Size"],
      desc: "Structured performance cap with quick-dry sweatband and adjustable strap.",
    },
    {
      id: "p13",
      name: "Volt Gaming Mouse",
      category: "Electronics",
      brand: "Other",
      price: 79,
      originalPrice: 99,
      rating: 4.7,
      reviews: 184,
      inStock: true,
      isNew: true,
      image:
        "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=600&q=80",
      sizes: null,
      desc: "Ultra-lightweight wireless gaming mouse with 26K DPI sensor and RGB accents.",
    },
    {
      id: "p14",
      name: "Flux Ankle Socks",
      category: "Clothing",
      brand: "Nike",
      price: 19,
      originalPrice: null,
      rating: 4.3,
      reviews: 112,
      inStock: true,
      isNew: false,
      image:
        "https://images.unsplash.com/photo-1586350977771-b3b0abd50c82?auto=format&fit=crop&w=600&q=80",
      sizes: ["S", "M", "L"],
      desc: "Breathable cushioned ankle socks with arch support. Pack of 3.",
    },
    {
      id: "p15",
      name: "Halo Smart Ring",
      category: "Watches",
      brand: "Samsung",
      price: 249,
      originalPrice: null,
      rating: 4.6,
      reviews: 39,
      inStock: false,
      isNew: true,
      image:
        "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80",
      sizes: ["Size 7", "Size 8", "Size 9", "Size 10"],
      desc: "Sleep and recovery tracking ring with titanium build and 5-day battery.",
    },
    {
      id: "p16",
      name: "Apex Trail Boot",
      category: "Sneakers",
      brand: "Adidas",
      price: 259,
      originalPrice: 319,
      rating: 4.8,
      reviews: 96,
      inStock: true,
      isNew: false,
      image:
        "https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=600&q=80",
      sizes: ["US 8", "US 9", "US 10", "US 11"],
      desc: "All-terrain trail boot with waterproof membrane and grippy outsole.",
    },
  ];

  const CATEGORIES = [
    "All Products",
    "Sneakers",
    "Clothing",
    "Accessories",
    "Electronics",
    "Watches",
  ];
  const BRANDS = ["Nike", "Adidas", "Apple", "Samsung", "Other"];
  const RATINGS = [
    { value: 5, label: "5 Stars" },
    { value: 4, label: "4 Stars & Above" },
    { value: 3, label: "3 Stars & Above" },
  ];
  const AVAILABILITY = [
    { value: "in", label: "In Stock" },
    { value: "out", label: "Out of Stock" },
  ];

  const PRICE_MIN = 0;
  const PRICE_MAX = 500;
  const PAGE_SIZE = 6;

  /* ---------- State ---------- */
  const state = {
    category: "All Products",
    brands: new Set(),
    rating: 0,
    availability: new Set(),
    priceMin: PRICE_MIN,
    priceMax: PRICE_MAX,
    search: "",
    sort: "featured",
    visibleCount: PAGE_SIZE,
  };

  let cart = loadCart();

  /* ---------- LocalStorage Cart ---------- */
  function loadCart() {
    try {
      const raw = localStorage.getItem("sinpage_cart");
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem("sinpage_cart", JSON.stringify(cart));
    } catch (e) {
      /* ignore */
    }
  }

  /* ---------- DOM builders for filter lists ---------- */
  function buildCategoryList() {
    const list = document.getElementById("shopCategoryList");
    if (!list) return;
    list.innerHTML = CATEGORIES.map((cat) => {
      const count =
        cat === "All Products"
          ? PRODUCTS.length
          : PRODUCTS.filter((p) => p.category === cat).length;
      const checked = state.category === cat ? "checked" : "";
      return `
        <li>
          <label class="shop-filter-item">
            <input type="radio" name="shop-category" value="${cat}" ${checked}>
            <span>${cat}</span>
            <span class="shop-filter-count">${count}</span>
          </label>
        </li>
      `;
    }).join("");
  }

  function buildBrandList() {
    const list = document.getElementById("shopBrandList");
    if (!list) return;
    list.innerHTML = BRANDS.map((brand) => {
      const count = PRODUCTS.filter((p) => p.brand === brand).length;
      const checked = state.brands.has(brand) ? "checked" : "";
      return `
        <li>
          <label class="shop-filter-item">
            <input type="checkbox" name="shop-brand" value="${brand}" ${checked}>
            <span>${brand}</span>
            <span class="shop-filter-count">${count}</span>
          </label>
        </li>
      `;
    }).join("");
  }

  function buildRatingList() {
    const list = document.getElementById("shopRatingList");
    if (!list) return;
    list.innerHTML = RATINGS.map((r) => {
      const checked = state.rating === r.value ? "checked" : "";
      return `
        <li>
          <label class="shop-filter-item">
            <input type="radio" name="shop-rating" value="${r.value}" ${checked}>
            <span>${r.label}</span>
          </label>
        </li>
      `;
    }).join("");
  }

  function buildAvailabilityList() {
    const list = document.getElementById("shopAvailabilityList");
    if (!list) return;
    list.innerHTML = AVAILABILITY.map((a) => {
      const checked = state.availability.has(a.value) ? "checked" : "";
      return `
        <li>
          <label class="shop-filter-item">
            <input type="checkbox" name="shop-availability" value="${a.value}" ${checked}>
            <span>${a.label}</span>
          </label>
        </li>
      `;
    }).join("");
  }

  /* ---------- Filtering + Sorting ---------- */
  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();

    let list = PRODUCTS.filter((p) => {
      // Category
      if (state.category !== "All Products" && p.category !== state.category)
        return false;

      // Brand
      if (state.brands.size > 0 && !state.brands.has(p.brand)) return false;

      // Rating
      if (state.rating > 0 && p.rating < state.rating) return false;

      // Availability
      if (state.availability.size > 0) {
        const wantIn = state.availability.has("in");
        const wantOut = state.availability.has("out");
        if (wantIn && !wantOut && !p.inStock) return false;
        if (wantOut && !wantIn && p.inStock) return false;
      }

      // Price
      if (p.price < state.priceMin || p.price > state.priceMax) return false;

      // Search
      if (q) {
        const hay = `${p.name} ${p.category} ${p.brand}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    // Sort
    switch (state.sort) {
      case "newest":
        list = list
          .slice()
          .sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case "price-asc":
        list = list.slice().sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = list.slice().sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list = list.slice().sort((a, b) => b.rating - a.rating);
        break;
      default:
        // featured: keep original order
        break;
    }

    return list;
  }

  /* ---------- Card rendering ---------- */
  function createCardHTML(p) {
    const discount = p.originalPrice
      ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
      : 0;
    const oldPriceHTML = p.originalPrice
      ? `<span class="shop-price-old">$${p.originalPrice}</span>`
      : "";
    const badgeHTML =
      discount > 0
        ? `<span class="shop-badge">-${discount}%</span>`
        : !p.inStock
          ? `<span class="shop-badge shop-badge-out">OUT OF STOCK</span>`
          : "";

    return `
      <article class="shop-card" role="listitem" data-id="${p.id}">
        <div class="shop-card-media">
          ${badgeHTML}
          <button class="shop-wish" type="button" aria-label="Add ${p.name} to wishlist" aria-pressed="false" data-wish="${p.id}">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
            </svg>
          </button>
          <img src="${p.image}" alt="${p.name}" loading="lazy" draggable="false">
          <button class="shop-quickview-btn" type="button" data-quickview="${p.id}">Quick View</button>
        </div>
        <div class="shop-card-body">
          <span class="shop-card-cat">${p.category}</span>
          <h3 class="shop-card-name">${p.name}</h3>
          <div class="shop-card-meta">
            <div class="shop-card-price">
              <span class="shop-price-now">$${p.price}</span>
              ${oldPriceHTML}
            </div>
            <div class="shop-card-rating" aria-label="Rated ${p.rating} out of 5">
              <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
              <span>${p.rating}</span>
              <span class="shop-card-rating-count">(${p.reviews})</span>
            </div>
          </div>
          <div class="shop-card-actions">
            <button class="shop-add-cart" type="button" data-add="${p.id}" ${!p.inStock ? "disabled" : ""}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span>${p.inStock ? "Add to Cart" : "Out of Stock"}</span>
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderProducts(reset = true) {
    const filtered = getFilteredProducts();
    const total = filtered.length;

    if (reset) state.visibleCount = PAGE_SIZE;
    const visible = filtered.slice(0, state.visibleCount);

    // Update count
    if (totalCountEl) totalCountEl.textContent = String(total).padStart(2, "0");

    // Empty state
    if (total === 0) {
      grid.innerHTML = "";
      emptyEl.hidden = false;
    } else {
      emptyEl.hidden = true;
      grid.innerHTML = visible.map(createCardHTML).join("");
    }

    // Load more
    if (loadMoreBtn) {
      if (total > state.visibleCount) {
        loadMoreBtn.hidden = false;
        loadMoreBtn.querySelector("span").textContent = "LOAD MORE PRODUCTS";
      } else {
        loadMoreBtn.hidden = true;
      }
    }
    if (loadMoreInfo) {
      if (total > 0) {
        loadMoreInfo.textContent = `Showing ${visible.length} of ${total} products`;
      } else {
        loadMoreInfo.textContent = "";
      }
    }

    // Restore wishlist state
    restoreWishlistUI();

    // Chips
    renderChips();
  }

  /* ---------- Chips ---------- */
  function renderChips() {
    if (!activeChipsEl) return;
    const chips = [];

    if (state.category !== "All Products") {
      chips.push({ key: "category", label: state.category });
    }
    state.brands.forEach((b) =>
      chips.push({ key: "brand", value: b, label: b }),
    );
    if (state.rating > 0) {
      const r = RATINGS.find((x) => x.value === state.rating);
      chips.push({
        key: "rating",
        label: r ? r.label : `${state.rating}+ Stars`,
      });
    }
    state.availability.forEach((a) => {
      const av = AVAILABILITY.find((x) => x.value === a);
      chips.push({ key: "availability", value: a, label: av ? av.label : a });
    });
    if (state.priceMin > PRICE_MIN || state.priceMax < PRICE_MAX) {
      chips.push({
        key: "price",
        label: `$${state.priceMin} – $${state.priceMax}`,
      });
    }
    if (state.search.trim()) {
      chips.push({ key: "search", label: `"${state.search.trim()}"` });
    }

    activeChipsEl.innerHTML = chips
      .map(
        (c) => `
      <span class="shop-chip">
        ${c.label}
        <button type="button" aria-label="Remove filter ${c.label}" data-chip-remove='${JSON.stringify(c)}'>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </span>
    `,
      )
      .join("");
  }

  activeChipsEl &&
    activeChipsEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-chip-remove]");
      if (!btn) return;
      try {
        const chip = JSON.parse(btn.dataset.chipRemove);
        removeChip(chip);
        syncControlsFromState();
        renderProducts(true);
      } catch (err) {
        /* ignore */
      }
    });

  function removeChip(chip) {
    switch (chip.key) {
      case "category":
        state.category = "All Products";
        break;
      case "brand":
        state.brands.delete(chip.value);
        break;
      case "rating":
        state.rating = 0;
        break;
      case "availability":
        state.availability.delete(chip.value);
        break;
      case "price":
        state.priceMin = PRICE_MIN;
        state.priceMax = PRICE_MAX;
        break;
      case "search":
        state.search = "";
        break;
    }
  }

  /* ---------- Price slider sync ---------- */
  function updatePriceUI() {
    if (priceMinLabel) priceMinLabel.textContent = `$${state.priceMin}`;
    if (priceMaxLabel) priceMaxLabel.textContent = `$${state.priceMax}`;
    if (priceMinInput) priceMinInput.value = state.priceMin;
    if (priceMaxInput) priceMaxInput.value = state.priceMax;
    if (rangeFill) {
      const total = PRICE_MAX - PRICE_MIN;
      const left = ((state.priceMin - PRICE_MIN) / total) * 100;
      const right = ((state.priceMax - PRICE_MIN) / total) * 100;
      rangeFill.style.left = left + "%";
      rangeFill.style.width = right - left + "%";
    }
  }

  function onPriceInput() {
    let min = parseInt(priceMinInput.value, 10);
    let max = parseInt(priceMaxInput.value, 10);
    if (min > max) {
      if (document.activeElement === priceMinInput) max = min;
      else min = max;
    }
    state.priceMin = Math.max(PRICE_MIN, Math.min(min, max));
    state.priceMax = Math.min(PRICE_MAX, Math.max(min, max));
    updatePriceUI();
    renderProducts(true);
  }

  /* ---------- Sync controls from state ---------- */
  function syncControlsFromState() {
    // Category radios
    document.querySelectorAll('input[name="shop-category"]').forEach((el) => {
      el.checked = el.value === state.category;
    });
    // Brand checkboxes
    document.querySelectorAll('input[name="shop-brand"]').forEach((el) => {
      el.checked = state.brands.has(el.value);
    });
    // Rating radios
    document.querySelectorAll('input[name="shop-rating"]').forEach((el) => {
      el.checked = parseInt(el.value, 10) === state.rating;
    });
    // Availability
    document
      .querySelectorAll('input[name="shop-availability"]')
      .forEach((el) => {
        el.checked = state.availability.has(el.value);
      });
    if (searchInput) searchInput.value = state.search;
    if (sortSelect) sortSelect.value = state.sort;
    updatePriceUI();
  }

  /* ---------- Clear all ---------- */
  function clearAllFilters() {
    state.category = "All Products";
    state.brands.clear();
    state.rating = 0;
    state.availability.clear();
    state.priceMin = PRICE_MIN;
    state.priceMax = PRICE_MAX;
    state.search = "";
    state.sort = "featured";
    state.visibleCount = PAGE_SIZE;
    syncControlsFromState();
    renderProducts(true);
  }

  /* ---------- Event listeners: filters ---------- */
  section.addEventListener("change", (e) => {
    const t = e.target;
    if (!(t instanceof HTMLInputElement || t instanceof HTMLSelectElement))
      return;

    if (t.name === "shop-category") {
      state.category = t.value;
      renderProducts(true);
    } else if (t.name === "shop-brand") {
      if (t.checked) state.brands.add(t.value);
      else state.brands.delete(t.value);
      renderProducts(true);
    } else if (t.name === "shop-rating") {
      state.rating = parseInt(t.value, 10);
      renderProducts(true);
    } else if (t.name === "shop-availability") {
      if (t.checked) state.availability.add(t.value);
      else state.availability.delete(t.value);
      renderProducts(true);
    } else if (t.id === "shopSortSelect") {
      state.sort = t.value;
      renderProducts(true);
    }
  });

  // Price sliders
  priceMinInput && priceMinInput.addEventListener("input", onPriceInput);
  priceMaxInput && priceMaxInput.addEventListener("input", onPriceInput);

  // Search (debounced)
  let searchTimer = null;
  searchInput &&
    searchInput.addEventListener("input", () => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.search = searchInput.value;
        renderProducts(true);
      }, 180);
    });

  // Clear all
  clearBtn && clearBtn.addEventListener("click", clearAllFilters);
  emptyResetBtn && emptyResetBtn.addEventListener("click", clearAllFilters);

  // Load more
  loadMoreBtn &&
    loadMoreBtn.addEventListener("click", () => {
      state.visibleCount += PAGE_SIZE;
      renderProducts(false);
    });

  /* ---------- Wishlist ---------- */
  function getWishlist() {
    try {
      return JSON.parse(localStorage.getItem("sinpage_wishlist") || "[]");
    } catch (e) {
      return [];
    }
  }
  function saveWishlist(arr) {
    try {
      localStorage.setItem("sinpage_wishlist", JSON.stringify(arr));
    } catch (e) {}
  }
  function restoreWishlistUI() {
    const wl = getWishlist();
    grid.querySelectorAll(".shop-wish").forEach((btn) => {
      const id = btn.dataset.wish;
      const active = wl.includes(id);
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  grid.addEventListener("click", (e) => {
    const wish = e.target.closest(".shop-wish");
    if (wish) {
      e.stopPropagation();
      const id = wish.dataset.wish;
      let wl = getWishlist();
      const active = wish.classList.toggle("is-active");
      if (active) {
        if (!wl.includes(id)) wl.push(id);
        wish.setAttribute("aria-pressed", "true");
      } else {
        wl = wl.filter((x) => x !== id);
        wish.setAttribute("aria-pressed", "false");
      }
      saveWishlist(wl);
      return;
    }

    const quick = e.target.closest("[data-quickview]");
    if (quick) {
      openQuickView(quick.dataset.quickview);
      return;
    }

    const add = e.target.closest("[data-add]");
    if (add) {
      addToCart(add.dataset.add, 1);
      add.classList.add("is-added");
      const span = add.querySelector("span");
      if (span) span.textContent = "Added ✓";
      setTimeout(() => {
        add.classList.remove("is-added");
        if (span) span.textContent = "Add to Cart";
      }, 1400);
      return;
    }
  });

  /* ---------- Cart ---------- */
  function addToCart(productId, qty = 1) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !product.inStock) return;
    const q = Math.max(1, Math.min(99, parseInt(qty, 10) || 1));

    const existing = cart.find((c) => c.id === productId);
    if (existing) {
      existing.qty = Math.min(99, existing.qty + q);
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        qty: q,
      });
    }
    saveCart();
    updateCartCount();
    showToast(`${product.name} added to cart`);
  }

  function updateCartCount() {
    // Optional: dispatch event so navbar can update if it listens
    const total = cart.reduce((sum, c) => sum + c.qty, 0);
    window.dispatchEvent(
      new CustomEvent("sinpage:cart-updated", { detail: { total } }),
    );
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      <span>${message}</span>
    `;
    toastEl.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  /* ---------- Quick View Modal ---------- */
  let modalState = { id: null, qty: 1, size: null };

  function openQuickView(productId) {
    const p = PRODUCTS.find((x) => x.id === productId);
    if (!p || !modalOverlay || !modalBody) return;

    modalState = { id: p.id, qty: 1, size: p.sizes ? p.sizes[0] : null };

    const discount = p.originalPrice
      ? Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100)
      : 0;

    const sizesHTML =
      p.sizes && p.sizes.length > 0
        ? `
      <div class="shop-modal-sizes">
        <span class="shop-modal-sizes-label">Size</span>
        <div class="shop-modal-size-list" id="shopModalSizes">
          ${p.sizes
            .map(
              (s, i) => `
            <button type="button" class="shop-modal-size ${i === 0 ? "is-selected" : ""}" data-size="${s}">${s}</button>
          `,
            )
            .join("")}
        </div>
      </div>
    `
        : "";

    modalBody.innerHTML = `
      <div class="shop-modal-media">
        <img src="${p.image}" alt="${p.name}">
      </div>
      <div class="shop-modal-info">
        <span class="shop-modal-cat">${p.category} · ${p.brand}</span>
        <h3 class="shop-modal-title" id="shopModalTitle">${p.name}</h3>
        <div class="shop-modal-rating" aria-label="Rated ${p.rating} out of 5">
          <svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
          <span>${p.rating}</span>
          <span class="shop-modal-rating-count">(${p.reviews} reviews)</span>
        </div>
        <div class="shop-modal-price">
          <span class="shop-modal-price-now">$${p.price}</span>
          ${p.originalPrice ? `<span class="shop-modal-price-old">$${p.originalPrice}</span>` : ""}
          ${discount > 0 ? `<span class="shop-badge" style="position:static">-${discount}%</span>` : ""}
        </div>
        <p class="shop-modal-desc">${p.desc}</p>
        ${sizesHTML}
        <div class="shop-modal-qty">
          <label for="shopQtyValue">Quantity</label>
          <div class="shop-qty-control">
            <button type="button" class="shop-qty-btn" id="shopQtyMinus" aria-label="Decrease quantity">−</button>
            <span class="shop-qty-value" id="shopQtyValue">1</span>
            <button type="button" class="shop-qty-btn" id="shopQtyPlus" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button type="button" class="shop-modal-add" id="shopModalAdd" ${!p.inStock ? "disabled" : ""}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
          </svg>
          <span>${p.inStock ? "ADD TO CART" : "OUT OF STOCK"}</span>
        </button>
      </div>
    `;

    // Wire modal internal controls
    const qtyVal = document.getElementById("shopQtyValue");
    const qtyMinus = document.getElementById("shopQtyMinus");
    const qtyPlus = document.getElementById("shopQtyPlus");
    const addBtn = document.getElementById("shopModalAdd");
    const sizeList = document.getElementById("shopModalSizes");

    qtyMinus &&
      qtyMinus.addEventListener("click", () => {
        modalState.qty = Math.max(1, modalState.qty - 1);
        qtyVal.textContent = String(modalState.qty);
      });
    qtyPlus &&
      qtyPlus.addEventListener("click", () => {
        modalState.qty = Math.min(99, modalState.qty + 1);
        qtyVal.textContent = String(modalState.qty);
      });
    sizeList &&
      sizeList.addEventListener("click", (e) => {
        const b = e.target.closest(".shop-modal-size");
        if (!b) return;
        sizeList
          .querySelectorAll(".shop-modal-size")
          .forEach((x) => x.classList.remove("is-selected"));
        b.classList.add("is-selected");
        modalState.size = b.dataset.size;
      });
    addBtn &&
      addBtn.addEventListener("click", () => {
        addToCart(modalState.id, modalState.qty);
        closeQuickView();
      });

    modalOverlay.classList.add("open");
    modalOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeQuickView() {
    if (!modalOverlay) return;
    modalOverlay.classList.remove("open");
    modalOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  modalClose && modalClose.addEventListener("click", closeQuickView);
  modalOverlay &&
    modalOverlay.addEventListener("click", (e) => {
      if (e.target === modalOverlay) closeQuickView();
    });
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      modalOverlay &&
      modalOverlay.classList.contains("open")
    ) {
      closeQuickView();
    }
  });

  /* ---------- Mobile filter drawer ---------- */
  function openDrawer() {
    sidebar && sidebar.classList.add("open");
    drawerOverlay && drawerOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    sidebar && sidebar.classList.remove("open");
    drawerOverlay && drawerOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  filterToggle && filterToggle.addEventListener("click", openDrawer);
  drawerOverlay && drawerOverlay.addEventListener("click", closeDrawer);

  /* ---------- IntersectionObserver reveal ---------- */
  function setupReveal() {
    const els = section.querySelectorAll(".shop-reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            o.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );

    els.forEach((el) => obs.observe(el));
  }

  /* ---------- Init ---------- */
  function init() {
    buildCategoryList();
    buildBrandList();
    buildRatingList();
    buildAvailabilityList();
    updatePriceUI();
    renderProducts(true);
    setupReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
/* ============================================================
   CONTACT & FAQ SECTION — SINPAGE
   Isolated IIFE — does not affect navbar/hero/carousel/shop
   ============================================================ */
(function () {
  "use strict";

  const section = document.getElementById("contactFaqSection");
  if (!section) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  /* ============================================================
     PART 1 — FAQ ACCORDION
     ============================================================ */
  const FAQ_DATA = [
    {
      q: "How can I place an order?",
      a: "Browse our collection, add your desired items to the cart, and proceed to checkout. You will receive an order confirmation email once your purchase is complete.",
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept all major credit and debit cards, mobile banking, and select digital wallets. Payment options are displayed at checkout for your convenience.",
    },
    {
      q: "How long does delivery take?",
      a: "Standard delivery within Bangladesh takes 2–4 business days. International delivery typically takes 7–14 business days depending on the destination.",
    },
    {
      q: "Can I track my order?",
      a: "Yes. Once your order is shipped, you will receive a tracking link via email. You can also track your order from your account dashboard.",
    },
    {
      q: "What is your return and refund policy?",
      a: "We offer a 7-day return policy for unused items in their original packaging. Refunds are processed within 5–7 business days after we receive the returned item.",
    },
    {
      q: "How can I contact customer support?",
      a: "You can reach our support team via email at support@sinpage.com, by phone during business hours, or by using the contact form on this page.",
    },
    {
      q: "Can I cancel or modify my order?",
      a: "Orders can be cancelled or modified within 2 hours of placement. After that, please contact our support team and we will do our best to assist you.",
    },
    {
      q: "Do you offer international shipping?",
      a: "Yes, we ship to most countries worldwide. Shipping costs and delivery times are calculated at checkout based on your location.",
    },
  ];

  const accordion = document.getElementById("contactFaqAccordion");

  function buildAccordion() {
    if (!accordion) return;
    accordion.innerHTML = FAQ_DATA.map(
      (item, i) => `
      <div class="contact-faq-item" data-index="${i}">
        <button
          type="button"
          class="contact-faq-q"
          id="cfQ${i}"
          aria-expanded="false"
          aria-controls="cfA${i}"
        >
          <span>${item.q}</span>
          <span class="contact-faq-q-icon" aria-hidden="true"></span>
        </button>
        <div class="contact-faq-a" id="cfA${i}" role="region" aria-labelledby="cfQ${i}">
          <div class="contact-faq-a-inner">
            <div class="contact-faq-a-content">${item.a}</div>
          </div>
        </div>
      </div>
    `,
    ).join("");
  }

  function openItem(item) {
    const btn = item.querySelector(".contact-faq-q");
    const panel = item.querySelector(".contact-faq-a");
    if (!btn || !panel) return;

    // Close others (one open at a time)
    accordion.querySelectorAll(".contact-faq-item.is-open").forEach((other) => {
      if (other !== item) {
        other.classList.remove("is-open");
        const b = other.querySelector(".contact-faq-q");
        if (b) b.setAttribute("aria-expanded", "false");
      }
    });

    item.classList.add("is-open");
    btn.setAttribute("aria-expanded", "true");
  }

  function closeItem(item) {
    const btn = item.querySelector(".contact-faq-q");
    item.classList.remove("is-open");
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  function toggleItem(item) {
    if (item.classList.contains("is-open")) closeItem(item);
    else openItem(item);
  }

  accordion &&
    accordion.addEventListener("click", (e) => {
      const q = e.target.closest(".contact-faq-q");
      if (!q) return;
      const item = q.closest(".contact-faq-item");
      if (item) toggleItem(item);
    });

  // Keyboard navigation (Arrow keys between questions)
  accordion &&
    accordion.addEventListener("keydown", (e) => {
      const q = e.target.closest(".contact-faq-q");
      if (!q) return;

      const items = Array.from(accordion.querySelectorAll(".contact-faq-item"));
      const idx = items.indexOf(q.closest(".contact-faq-item"));
      if (idx === -1) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        const next = items[(idx + 1) % items.length];
        next && next.querySelector(".contact-faq-q")?.focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        const prev = items[(idx - 1 + items.length) % items.length];
        prev && prev.querySelector(".contact-faq-q")?.focus();
      } else if (e.key === "Home") {
        e.preventDefault();
        items[0]?.querySelector(".contact-faq-q")?.focus();
      } else if (e.key === "End") {
        e.preventDefault();
        items[items.length - 1]?.querySelector(".contact-faq-q")?.focus();
      }
    });

  /* ============================================================
     PART 2 — CONTACT FORM VALIDATION
     ============================================================ */
  const form = document.getElementById("contactFaqForm");
  const submitBtn = document.getElementById("contactFaqSubmit");
  const statusEl = document.getElementById("cfFormStatus");
  const msgInput = document.getElementById("cfMessage");
  const msgCount = document.getElementById("cfMessageCount");

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const MESSAGE_MAX = 500;

  function setError(id, message) {
    const input = document.getElementById(id);
    const errorEl = document.getElementById(id + "Error");
    const field = input ? input.closest(".contact-faq-field") : null;
    if (!input || !errorEl) return;
    if (message) {
      errorEl.textContent = message;
      field && field.classList.add("has-error");
      input.setAttribute("aria-invalid", "true");
    } else {
      errorEl.textContent = "";
      field && field.classList.remove("has-error");
      input.removeAttribute("aria-invalid");
    }
  }

  function validateField(id) {
    const input = document.getElementById(id);
    if (!input) return true;
    const value = input.value.trim();

    if (id === "cfName") {
      if (!value) {
        setError(id, "Please enter your full name.");
        return false;
      }
      if (value.length < 2) {
        setError(id, "Name must be at least 2 characters.");
        return false;
      }
      setError(id, "");
      return true;
    }
    if (id === "cfEmail") {
      if (!value) {
        setError(id, "Please enter your email address.");
        return false;
      }
      if (!EMAIL_RE.test(value)) {
        setError(id, "Please enter a valid email address.");
        return false;
      }
      setError(id, "");
      return true;
    }
    if (id === "cfSubject") {
      if (!value) {
        setError(id, "Please enter a subject.");
        return false;
      }
      if (value.length < 3) {
        setError(id, "Subject must be at least 3 characters.");
        return false;
      }
      setError(id, "");
      return true;
    }
    if (id === "cfMessage") {
      if (!value) {
        setError(id, "Please write your message.");
        return false;
      }
      if (value.length < 10) {
        setError(id, "Message must be at least 10 characters.");
        return false;
      }
      if (value.length > MESSAGE_MAX) {
        setError(id, `Message must be ${MESSAGE_MAX} characters or less.`);
        return false;
      }
      setError(id, "");
      return true;
    }
    return true;
  }

  function validateForm() {
    const fields = ["cfName", "cfEmail", "cfSubject", "cfMessage"];
    let allValid = true;
    fields.forEach((id) => {
      if (!validateField(id)) allValid = false;
    });
    return allValid;
  }

  // Live character count
  msgInput &&
    msgInput.addEventListener("input", () => {
      const len = msgInput.value.length;
      if (msgCount) msgCount.textContent = `${len} / ${MESSAGE_MAX}`;
    });

  // Clear error on input
  form &&
    form.addEventListener("input", (e) => {
      const t = e.target;
      if (t && t.id) {
        // Only clear if field had an error
        const field = t.closest(".contact-faq-field");
        if (field && field.classList.contains("has-error")) {
          validateField(t.id);
        }
      }
    });

  // Blur validation
  form &&
    form.addEventListener("focusout", (e) => {
      const t = e.target;
      if (t && t.id && t.matches(".contact-faq-input, .contact-faq-textarea")) {
        validateField(t.id);
      }
    });

  // Submit
  form &&
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (!validateForm()) {
        if (statusEl) {
          statusEl.textContent =
            "Please fix the errors above before submitting.";
          statusEl.className = "contact-faq-form-status is-error";
        }
        // Focus first invalid field
        const firstError = form.querySelector(
          ".contact-faq-field.has-error input, .contact-faq-field.has-error textarea",
        );
        firstError && firstError.focus();
        return;
      }

      // Loading state
      submitBtn && submitBtn.classList.add("is-loading");
      submitBtn && (submitBtn.disabled = true);
      if (statusEl) {
        statusEl.textContent = "";
        statusEl.className = "contact-faq-form-status";
      }

      // ⚠️ No real backend — simulate delay and then inform user.
      // Replace this block with a real fetch() call to your API.
      const payload = {
        name: document.getElementById("cfName").value.trim(),
        email: document.getElementById("cfEmail").value.trim(),
        subject: document.getElementById("cfSubject").value.trim(),
        message: document.getElementById("cfMessage").value.trim(),
      };

      // Example real integration:
      // fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(payload)
      // }).then(...).catch(...);

      setTimeout(() => {
        submitBtn && submitBtn.classList.remove("is-loading");
        submitBtn && (submitBtn.disabled = false);

        if (statusEl) {
          statusEl.textContent =
            "This form is not connected to a backend yet. Your message was not sent.";
          statusEl.className = "contact-faq-form-status is-error";
        }
        // Log payload for now so it's visible in console
        console.info("Contact form payload (not sent — no backend):", payload);
      }, 900);
    });

  /* ============================================================
     PART 3 — SCROLL REVEAL
     ============================================================ */
  function setupReveal() {
    const els = section.querySelectorAll(".contact-faq-reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            o.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );

    els.forEach((el) => obs.observe(el));
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    buildAccordion();
    setupReveal();
    if (msgCount) msgCount.textContent = `0 / ${MESSAGE_MAX}`;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
/* ============================================================
   FOOTER SECTION — SINPAGE
   Isolated IIFE — does not affect other sections
   ============================================================ */
(function () {
  "use strict";

  const footer = document.getElementById("footerSection");
  if (!footer) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  /* ============================================================
     PART 1 — NEWSLETTER VALIDATION
     ============================================================ */
  const newsForm = document.getElementById("footerNewsForm");
  const newsEmail = document.getElementById("footerNewsEmail");
  const newsBtn = document.getElementById("footerNewsBtn");
  const newsError = document.getElementById("footerNewsError");
  const newsStatus = document.getElementById("footerNewsStatus");

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setNewsError(msg) {
    if (!newsError || !newsEmail) return;
    newsError.textContent = msg || "";
    const field = newsEmail.closest(".footer-news-field");
    if (msg) {
      field && field.classList.add("has-error");
      newsEmail.setAttribute("aria-invalid", "true");
    } else {
      field && field.classList.remove("has-error");
      newsEmail.removeAttribute("aria-invalid");
    }
  }

  function setNewsStatus(msg, type = "") {
    if (!newsStatus) return;
    newsStatus.textContent = msg || "";
    newsStatus.className = "footer-news-status" + (type ? ` is-${type}` : "");
  }

  function validateNewsEmail() {
    if (!newsEmail) return false;
    const value = newsEmail.value.trim();
    if (!value) {
      setNewsError("Please enter your email address.");
      return false;
    }
    if (!EMAIL_RE.test(value)) {
      setNewsError("Please enter a valid email address.");
      return false;
    }
    setNewsError("");
    return true;
  }

  // Live validation: clear error on input
  newsEmail &&
    newsEmail.addEventListener("input", () => {
      const field = newsEmail.closest(".footer-news-field");
      if (field && field.classList.contains("has-error")) {
        validateNewsEmail();
      }
    });

  newsEmail && newsEmail.addEventListener("blur", validateNewsEmail);

  newsForm &&
    newsForm.addEventListener("submit", (e) => {
      e.preventDefault();

      setNewsStatus("");
      if (!validateNewsEmail()) {
        newsEmail && newsEmail.focus();
        return;
      }

      // Loading state
      newsBtn && newsBtn.classList.add("is-loading");
      newsBtn && (newsBtn.disabled = true);

      const payload = { email: newsEmail.value.trim() };

      // ⚠️ No real backend — simulate delay and inform user honestly.
      // Replace this block with real fetch() to your API:
      // fetch('/api/newsletter', { method: 'POST', headers: {...}, body: JSON.stringify(payload) })
      //   .then(res => res.ok ? res.json() : Promise.reject())
      //   .then(() => { ... success ... })
      //   .catch(() => { ... error ... });

      setTimeout(() => {
        newsBtn && newsBtn.classList.remove("is-loading");
        newsBtn && (newsBtn.disabled = false);

        setNewsStatus(
          "Newsletter is not connected to a backend yet. Your email was not subscribed.",
          "error",
        );
        console.info("Newsletter payload (not sent — no backend):", payload);
      }, 800);
    });

  /* ============================================================
     PART 2 — BACK TO TOP
     ============================================================ */
  const backTop = document.getElementById("footerBackTop");
  if (backTop) {
    const SHOW_AFTER = 400;

    function updateBackTop() {
      if (window.scrollY > SHOW_AFTER) {
        backTop.classList.add("visible");
      } else {
        backTop.classList.remove("visible");
      }
    }

    // Throttle scroll updates with rAF
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          requestAnimationFrame(() => {
            updateBackTop();
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true },
    );

    // Initial state
    updateBackTop();

    backTop.addEventListener("click", () => {
      const behavior = prefersReducedMotion ? "auto" : "smooth";
      window.scrollTo({ top: 0, behavior });
    });
  }

  /* ============================================================
     PART 3 — SCROLL REVEAL
     ============================================================ */
  function setupReveal() {
    const els = footer.querySelectorAll(".footer-reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            o.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    els.forEach((el) => obs.observe(el));
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    setupReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
