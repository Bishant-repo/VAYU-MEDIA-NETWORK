/**
 * VAYU MEDIA NETWORK — Motion & GSAP ScrollTrigger Choreography
 * Inspired by air, flow, momentum, and creative precision.
 */
(function () {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  function revealFallbackImmediate() {
    document.documentElement.classList.remove("js-enabled");
    document.querySelectorAll(".timeline-step").forEach((el) => el.classList.add("is-lit"));
    const progress = document.querySelector(".timeline-track__progress");
    if (progress) progress.style.width = "100%";
  }

  function initDesktopCursor() {
    if (prefersReduced || isTouch) return;

    const dot = document.createElement("div");
    dot.className = "vayu-cursor-dot";
    dot.setAttribute("aria-hidden", "true");

    const ring = document.createElement("div");
    ring.className = "vayu-cursor-ring";
    ring.setAttribute("aria-hidden", "true");

    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;

    const move = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + "px";
      dot.style.top = mouseY + "px";

      if (!visible) {
        visible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
        ringX = mouseX;
        ringY = mouseY;
      }
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      ring.style.left = ringX + "px";
      ring.style.top = ringY + "px";
      requestAnimationFrame(tick);
    };

    document.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    });

    document.addEventListener("mouseover", (e) => {
      const viewTarget = e.target.closest("[data-cursor='view']");
      const interactive = e.target.closest("a, button, .service-row, input, select, textarea");

      if (viewTarget) {
        ring.classList.add("is-view");
        ring.classList.remove("is-hover");
        ring.textContent = "VIEW";
      } else if (interactive) {
        ring.classList.add("is-hover");
        ring.classList.remove("is-view");
        ring.textContent = "";
      } else {
        ring.classList.remove("is-hover", "is-view");
        ring.textContent = "";
      }
    });

    requestAnimationFrame(tick);
  }

  function initMagneticButtons() {
    if (prefersReduced || isTouch || typeof window.gsap === "undefined") return;

    document.querySelectorAll(".btn--magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
        window.gsap.to(btn, { x, y, duration: 0.35, ease: "power3.out" });
      });

      btn.addEventListener("mouseleave", () => {
        window.gsap.to(btn, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.5)" });
      });
    });
  }

  function initSmoothScroll() {
    if (prefersReduced || isTouch || typeof window.Lenis === "undefined") return null;

    try {
      const lenis = new window.Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        wheelMultiplier: 0.95
      });

      if (typeof window.ScrollTrigger !== "undefined") {
        lenis.on("scroll", window.ScrollTrigger.update);
      }

      if (typeof window.gsap !== "undefined") {
        window.gsap.ticker.add((time) => {
          lenis.raf(time * 1000);
        });
        window.gsap.ticker.lagSmoothing(0);
      }

      window.__vayuLenis = lenis;
      return lenis;
    } catch (_err) {
      return null;
    }
  }

  function initGSAPChoreography() {
    if (prefersReduced || typeof window.gsap === "undefined") {
      revealFallbackImmediate();
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    if (ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    // 1. Hero Entrance Sequence (Homepage)
    const heroLines = document.querySelectorAll(".hero [data-hero-line]");
    const heroFades = document.querySelectorAll(".hero [data-hero-fade]");
    const heroImg = document.querySelector(".hero__img");

    if (heroLines.length) {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      if (heroImg) {
        tl.fromTo(heroImg, { scale: 1.12 }, { scale: 1.02, duration: 1.8, ease: "power3.out" }, 0);
      }
      tl.to(heroLines, { y: "0%", duration: 1.05, stagger: 0.11 }, 0.12);
      if (heroFades.length) {
        tl.to(heroFades, { opacity: 1, y: 0, duration: 0.85, stagger: 0.08 }, 0.48);
      }
    }

    // Subtle Hero Parallax on Scroll
    if (heroImg && ScrollTrigger && !isTouch) {
      gsap.to(heroImg, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    }

    // 2. Fade-Up Reveals
    document.querySelectorAll('[data-reveal="fade-up"]').forEach((el) => {
      if (!ScrollTrigger) {
        gsap.set(el, { opacity: 1, y: 0 });
        return;
      }
      gsap.to(el, {
        opacity: 1,
        y: 0,
        duration: 0.72,
        ease: "power3.out",
        scrollTrigger: {
          trigger: el,
          start: "top 94%",
          once: true
        }
      });
    });

    // 3. Staggered Groups
    document.querySelectorAll('[data-reveal="stagger-group"]').forEach((group) => {
      const items = group.querySelectorAll('[data-reveal="stagger-item"]');
      if (!items.length) return;
      if (!ScrollTrigger) {
        gsap.set(items, { opacity: 1, y: 0 });
        return;
      }
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 0.68,
        stagger: 0.075,
        ease: "power3.out",
        scrollTrigger: {
          trigger: group,
          start: "top 94%",
          once: true
        }
      });
    });

    // 4. Mask-Based Editorial Image Reveals
    document.querySelectorAll('[data-reveal="mask"]').forEach((frame) => {
      const img = frame.querySelector("img");
      if (!ScrollTrigger) {
        gsap.set(frame, { clipPath: "inset(0 0 0% 0)" });
        return;
      }
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: frame,
          start: "top 94%",
          once: true
        }
      });
      tl.to(frame, {
        clipPath: "inset(0 0 0% 0)",
        duration: 0.9,
        ease: "power4.inOut"
      });
      if (img) {
        tl.fromTo(img, { scale: 1.1 }, { scale: 1, duration: 1.25, ease: "power3.out" }, 0.1);
      }
    });

    // 5. Parallax Editorial Images (Desktop)
    if (ScrollTrigger && !isTouch) {
      document.querySelectorAll("[data-parallax]").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -5 },
          {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: true
            }
          }
        );
      });
    }

    // 6. Connected Approach Timeline Animation
    const timelineWrap = document.querySelector(".timeline-wrapper");
    if (timelineWrap && ScrollTrigger) {
      const progress = timelineWrap.querySelector(".timeline-track__progress");
      const steps = timelineWrap.querySelectorAll(".timeline-step");

      ScrollTrigger.create({
        trigger: timelineWrap,
        start: "top 78%",
        once: true,
        onEnter: () => {
          if (progress) {
            gsap.to(progress, { width: "100%", duration: 1.4, ease: "power3.inOut" });
          }
          steps.forEach((step, idx) => {
            window.setTimeout(() => {
              step.classList.add("is-lit");
            }, idx * 260);
          });
        }
      });
    }
  }

  window.VayuAnimations = {
    init: function () {
      initSmoothScroll();
      initGSAPChoreography();
      initDesktopCursor();
      initMagneticButtons();
    },
    refresh: function () {
      if (typeof window.ScrollTrigger !== "undefined") {
        window.ScrollTrigger.refresh();
      }
    }
  };
})();
