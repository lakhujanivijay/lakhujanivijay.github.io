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

  /* Hero typewriter */
  const twEl = document.querySelector("[data-typewriter]");
  const twData = document.getElementById("hero-typewriter-data");
  if (twEl && twData) {
    let lines = [];
    try {
      const parsed = JSON.parse(twData.textContent.trim());
      lines = Array.isArray(parsed)
        ? parsed
        : typeof parsed === "string"
          ? JSON.parse(parsed)
          : [];
    } catch (e) {
      lines = [];
    }
    if (!Array.isArray(lines)) lines = [];

    if (lines.length) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        twEl.textContent = lines[0];
      } else {
        let lineIndex = 0;
        let charIndex = 0;
        let deleting = false;
        let timer = null;

        const schedule = (fn, ms) => {
          if (timer) window.clearTimeout(timer);
          timer = window.setTimeout(fn, ms);
        };

        const step = () => {
          const line = String(lines[lineIndex] || "");
          if (!deleting) {
            charIndex = Math.min(charIndex + 1, line.length);
            twEl.textContent = line.slice(0, charIndex);
            if (charIndex >= line.length) {
              schedule(() => {
                deleting = true;
                step();
              }, 2000);
              return;
            }
            schedule(step, 45);
            return;
          }

          charIndex = Math.max(charIndex - 1, 0);
          twEl.textContent = line.slice(0, charIndex);
          if (charIndex <= 0) {
            deleting = false;
            lineIndex = (lineIndex + 1) % lines.length;
            schedule(step, 400);
            return;
          }
          schedule(step, 28);
        };

        step();
      }
    }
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

  /* Google Forms iframe → 403 on localhost; show fallback */
  if (/localhost|127\.0\.0\.1/.test(window.location.hostname)) {
    const iframe = document.getElementById("starter-pack-iframe");
    const fallback = document.getElementById("starter-pack-embed-fallback");
    if (iframe && fallback) {
      iframe.hidden = true;
      fallback.hidden = false;
    }
  }
})();