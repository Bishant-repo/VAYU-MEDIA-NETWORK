/**
 * VAYU MEDIA NETWORK — Navigation, Scroll Progress, Back-to-Top & Easy Anchors
 */
(function () {
  "use strict";

  function hydrateSiteConfig() {
    const cfg = window.VAYU_CONFIG;
    if (!cfg) return;

    document.querySelectorAll("[data-config-email]").forEach((el) => {
      el.textContent = cfg.contact.email;
      if (el.tagName === "A") {
        el.href = "mailto:" + cfg.contact.email;
      }
    });

    document.querySelectorAll("[data-config-phone]").forEach((el) => {
      el.textContent = cfg.contact.phone;
      if (el.tagName === "A") {
        el.href = cfg.contact.phoneHref;
      }
    });

    document.querySelectorAll("[data-config-location]").forEach((el) => {
      el.textContent = cfg.contact.location;
    });

    document.querySelectorAll("[data-config-availability]").forEach((el) => {
      el.textContent = cfg.contact.availability;
    });

    document.querySelectorAll("[data-config-year]").forEach((el) => {
      el.textContent = cfg.brand.copyrightYear;
    });

    document.querySelectorAll("[data-config-socials]").forEach((container) => {
      container.innerHTML = cfg.socials
        .map(
          (s) =>
            `<a class="social-chip" href="${s.url}" target="_blank" rel="noopener noreferrer" aria-label="${s.name} — ${cfg.brand.name}">${s.name}</a>`
        )
        .join("");
    });
  }

  function initHeaderAndScrollHelpers() {
    const header = document.querySelector(".site-header");
    let progressBar = null;

    if (header) {
      progressBar = document.createElement("div");
      progressBar.className = "scroll-progress";
      progressBar.setAttribute("aria-hidden", "true");
      header.appendChild(progressBar);
    }

    // Create floating Back-to-Top button for easy phone & laptop navigation
    const topBtn = document.createElement("button");
    topBtn.type = "button";
    topBtn.className = "back-to-top";
    topBtn.setAttribute("aria-label", "Back to top");
    topBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" width="16" height="16" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg><span>Top</span>`;
    document.body.appendChild(topBtn);

    topBtn.addEventListener("click", () => {
      if (window.__vayuLenis) {
        window.__vayuLenis.scrollTo(0, { duration: 0.9 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    const onScroll = () => {
      const y = window.scrollY;
      if (header) {
        header.classList.toggle("is-scrolled", y > 24);
      }
      if (progressBar) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0;
        progressBar.style.width = pct + "%";
      }
      topBtn.classList.toggle("is-visible", y > 420);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initSmoothAnchors() {
    document.addEventListener("click", (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;
      const target = document.querySelector(hash);
      if (!target) return;

      e.preventDefault();
      const headerHeight = document.querySelector(".site-header")?.offsetHeight || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;

      if (window.__vayuLenis) {
        window.__vayuLenis.scrollTo(top, { duration: 0.9 });
      } else {
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  }

  function initMobileMenu() {
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    const labelEl = toggle.querySelector(".nav-toggle__label");
    let isOpen = false;

    const setMenuState = (open) => {
      isOpen = open;
      toggle.classList.toggle("is-open", open);
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-hidden", String(!open));
      if (labelEl) {
        labelEl.textContent = open ? "Close" : "Menu";
      }
      document.body.style.overflow = open ? "hidden" : "";
    };

    toggle.addEventListener("click", () => setMenuState(!isOpen));

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen) {
        setMenuState(false);
        toggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 960 && isOpen) {
        setMenuState(false);
      }
    });
  }

  function initActiveLinks() {
    const path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-link, .mobile-menu__link").forEach((link) => {
      const href = (link.getAttribute("href") || "").split("#")[0];
      if (
        href === path ||
        (path === "" && href === "index.html") ||
        (path === "/" && href === "index.html")
      ) {
        link.classList.add("is-active");
        link.setAttribute("aria-current", "page");
      }
    });
  }

  function initPageTransitions() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const curtain = document.getElementById("page-transition");
    if (!curtain || prefersReduced) return;

    window.addEventListener("pageshow", () => {
      curtain.classList.remove("is-entering");
    });

    document.addEventListener("click", (e) => {
      const link = e.target.closest("a");
      if (!link) return;
      if (
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey ||
        link.target === "_blank" ||
        link.hasAttribute("download")
      ) {
        return;
      }

      const href = link.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:") ||
        href.startsWith("http")
      ) {
        return;
      }

      const currentFile = window.location.pathname.split("/").pop() || "index.html";
      if (href === currentFile) return;

      e.preventDefault();
      curtain.classList.add("is-entering");
      window.setTimeout(() => {
        window.location.href = href;
      }, 220);
    });
  }

  window.VayuNav = {
    init: function () {
      hydrateSiteConfig();
      initHeaderAndScrollHelpers();
      initSmoothAnchors();
      initMobileMenu();
      initActiveLinks();
      initPageTransitions();
    }
  };
})();
