(function () {
  const root = document.querySelector("[data-tracks]");
  if (root) {
    const tabs = root.querySelectorAll(".track-tab");
    const panels = root.querySelectorAll(".track-panel");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const id = tab.getAttribute("data-tab");
        tabs.forEach((t) => {
          t.classList.toggle("is-active", t === tab);
          t.setAttribute("aria-selected", t === tab ? "true" : "false");
        });
        panels.forEach((p) => {
          const show = p.getAttribute("data-panel") === id;
          p.classList.toggle("is-active", show);
          p.hidden = !show;
        });
      });
    });
  }

  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("menu");
  if (toggle && menu) {
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        menu?.classList.remove("is-open");
      }
    });
  });

  /* Testimonial carousel */
  const carousel = document.querySelector("[data-carousel]");
  if (carousel) {
    const track = carousel.querySelector("[data-carousel-track]");
    const slides = carousel.querySelectorAll("[data-carousel-slide]");
    const prevBtn = carousel.querySelector("[data-carousel-prev]");
    const nextBtn = carousel.querySelector("[data-carousel-next]");
    const dots = carousel.querySelectorAll("[data-carousel-dot]");
    const n = slides.length;
    let index = 0;
    let autoplayTimer = null;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const intervalMs = 8000;

    function goTo(i) {
      index = (i + n) % n;
      track.style.transform = `translateX(-${index * 100}%)`;
      slides.forEach((slide, j) => {
        slide.setAttribute("aria-hidden", j !== index ? "true" : "false");
      });
      dots.forEach((dot, j) => {
        const active = j === index;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", active ? "true" : "false");
      });
    }

    function next() {
      goTo(index + 1);
    }
    function prev() {
      goTo(index - 1);
    }

    function startAutoplay() {
      if (prefersReducedMotion || n < 2) return;
      stopAutoplay();
      autoplayTimer = window.setInterval(next, intervalMs);
    }
    function stopAutoplay() {
      if (autoplayTimer) {
        window.clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    }

    prevBtn?.addEventListener("click", () => {
      prev();
      startAutoplay();
    });
    nextBtn?.addEventListener("click", () => {
      next();
      startAutoplay();
    });
    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        goTo(Number(dot.getAttribute("data-carousel-dot")));
        startAutoplay();
      });
    });

    carousel.addEventListener("mouseenter", stopAutoplay);
    carousel.addEventListener("mouseleave", startAutoplay);
    carousel.addEventListener("focusin", stopAutoplay);
    carousel.addEventListener("focusout", startAutoplay);

    carousel.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
        startAutoplay();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        next();
        startAutoplay();
      }
    });

    goTo(0);
    startAutoplay();
  }

  /* Floating book bar */
  const floater = document.getElementById("floating-book");
  const dismissBtn = document.getElementById("floating-book-dismiss");
  const hero = document.querySelector(".hero");
  const bookSection = document.getElementById("book");
  const storageKey = "floating-book-dismissed";

  if (floater && hero) {
    if (sessionStorage.getItem(storageKey) === "1") {
      floater.hidden = true;
    } else {
      const showBar = () => {
        const heroRect = hero.getBoundingClientRect();
        const pastHero = heroRect.bottom < 80;
        let atBooking = false;
        if (bookSection) {
          const bookRect = bookSection.getBoundingClientRect();
          atBooking = bookRect.top < window.innerHeight * 0.6;
        }
        const shouldShow = pastHero && !atBooking;
        floater.hidden = !shouldShow;
        floater.classList.toggle("is-visible", shouldShow);
        document.body.classList.toggle("chat-offset-launcher", shouldShow);
      };

      dismissBtn?.addEventListener("click", () => {
        floater.hidden = true;
        floater.classList.remove("is-visible");
        sessionStorage.setItem(storageKey, "1");
      });

      window.addEventListener("scroll", showBar, { passive: true });
      showBar();
    }
  }
})();