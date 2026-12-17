/**
 * VAYU MEDIA NETWORK — Navigation, Config Hydration & Page Transitions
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

  function initHeaderScroll() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const onScroll = () => {
      if (window.scrollY > 28) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initMobileMenu() {
    const toggle = document.getElementById("nav-toggle");
    const menu = document.getElementById("mobile-menu");
    if (!toggle || !menu) return;

    let isOpen = false;

    const setMenuState = (open) => {
      isOpen = open;
      toggle.classList.toggle("is-open", open);
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-hidden", String(!open));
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
      }, 240);
    });
  }

  window.VayuNav = {
    init: function () {
      hydrateSiteConfig();
      initHeaderScroll();
      initMobileMenu();
      initActiveLinks();
      initPageTransitions();
    }
  };
})();
