/* =========================================================================
   نجوم الثريا | BONYSH — script.js
   Vanilla JS only. Sections:
   1. Header scroll state
   2. Mobile navigation
   3. Scroll reveal animations
   4. Hero image crossfade
   5. Gallery filtering
   6. Lightbox with keyboard + prev/next navigation
   7. Footer year
   ========================================================================= */
(function () {
  "use strict";

  /* -----------------------------------------------------------------------
     1. Header scroll state
     ----------------------------------------------------------------------- */
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    if (window.scrollY > 24) {
      header.classList.add("is-scrolled");
    } else {
      header.classList.remove("is-scrolled");
    }
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* -----------------------------------------------------------------------
     2. Mobile navigation
     ----------------------------------------------------------------------- */
  const navToggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");

  const closeNav = () => {
    nav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeNav();
  });

  /* -----------------------------------------------------------------------
     3. Scroll reveal animations
     ----------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* -----------------------------------------------------------------------
     4. Hero image crossfade
     ----------------------------------------------------------------------- */
  const heroImages = document.querySelectorAll("#heroStack img");
  if (heroImages.length > 1) {
    let heroIndex = 0;
    setInterval(() => {
      heroImages[heroIndex].classList.remove("is-active");
      heroIndex = (heroIndex + 1) % heroImages.length;
      heroImages[heroIndex].classList.add("is-active");
    }, 4800);
  }

  /* -----------------------------------------------------------------------
     5. Gallery filtering
     ----------------------------------------------------------------------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");

  function applyFilter(filter) {
    filterButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.filter === filter);
    });
    galleryItems.forEach((item) => {
      const match = filter === "all" || item.dataset.category === filter;
      item.classList.toggle("is-hidden", !match);
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
  });

  // Footer links that jump to the gallery pre-filtered by category
  document.querySelectorAll("[data-filter-link]").forEach((link) => {
    link.addEventListener("click", () => {
      applyFilter(link.dataset.filterLink);
    });
  });

  /* -----------------------------------------------------------------------
     6. Lightbox
     ----------------------------------------------------------------------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxTag = document.getElementById("lightboxTag");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  const galleryList = Array.from(galleryItems);
  let currentIndex = 0;

  function visibleGalleryList() {
    return galleryList.filter((item) => !item.classList.contains("is-hidden"));
  }

  function openLightbox(item) {
    const list = visibleGalleryList();
    currentIndex = list.indexOf(item);
    renderLightbox(list);
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function renderLightbox(list) {
    const item = list[currentIndex];
    if (!item) return;
    lightboxImage.src = item.dataset.src;
    lightboxImage.alt = item.dataset.title;
    lightboxTitle.textContent = item.dataset.title;
    lightboxTag.textContent = item.dataset.tag;
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  function stepLightbox(direction) {
    const list = visibleGalleryList();
    if (!list.length) return;
    currentIndex = (currentIndex + direction + list.length) % list.length;
    renderLightbox(list);
  }

  galleryItems.forEach((item) => {
    item.addEventListener("click", () => openLightbox(item));
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  lightboxNext.addEventListener("click", () => stepLightbox(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  /* -----------------------------------------------------------------------
     7. Footer year
     ----------------------------------------------------------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();

