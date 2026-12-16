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
      lines = JSON.parse(twData.textContent);
    } catch (e) {
      lines = [];
    }
  if (lines.length) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      twEl.textContent = lines[0];
    } else {
      let lineIndex = 0;
      let charIndex = 0;
      let deleting = false;
      const typeMs = 42;
      const deleteMs = 24;
      const pauseMs = 2200;

      const tick = () => {
        const line = lines[lineIndex];
        if (!deleting) {
          charIndex += 1;
          twEl.textContent = line.slice(0, charIndex);
          if (charIndex >= line.length) {
            window.setTimeout(() => {
              deleting = true;
              tick();
            }, pauseMs);
            return;
          }
          window.setTimeout(tick, typeMs);
        } else {
          charIndex -= 1;
          twEl.textContent = line.slice(0, charIndex);
          if (charIndex <= 0) {
            deleting = false;
            lineIndex = (lineIndex + 1) % lines.length;
            window.setTimeout(tick, typeMs);
            return;
          }
          window.setTimeout(tick, deleteMs);
        }
      };
      tick();
    }
  }
  }

  /* Mermaid (roadmap diagram on home) */
  const mermaidEl = document.querySelector(".mermaid");
  if (mermaidEl) {
    import("https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs")
      .then(({ default: mermaid }) => {
        const htmlTheme = document.documentElement.getAttribute("data-theme");
        const theme = htmlTheme === "light" ? "default" : "dark";
        mermaid.initialize({ startOnLoad: false, theme, securityLevel: "loose" });
        return mermaid.run({ nodes: [mermaidEl] });
      })
      .catch(() => {
        mermaidEl.classList.add("mermaid-fallback");
      });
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
})();