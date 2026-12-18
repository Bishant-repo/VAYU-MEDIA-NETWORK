/**
 * VAYU MEDIA NETWORK — Portfolio Grid, Filtering & Easy Project Details Modal
 */
(function () {
  "use strict";

  let activeModal = null;
  let lastFocused = null;

  function renderProjectCard(project, index) {
    return `
      <article
        class="project-card project-card--${index}"
        data-category="${project.category}"
        data-project-id="${project.id}"
        data-cursor="view"
        tabindex="0"
        role="button"
        aria-label="Open project details for ${project.name}"
      >
        <div class="project-card__media reveal-mask" data-reveal="mask">
          <span class="project-card__badge"><span>●</span> ${project.badge}</span>
          <img
            class="project-card__img"
            src="${project.heroImage}"
            alt="${project.heroAlt}"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div class="project-card__meta">
          <div>
            <h3 class="project-card__title">${project.name}</h3>
            <p class="project-card__subtitle">${project.subtitle}</p>
            <span class="project-card__cta">
              View Project Details
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7"/></svg>
            </span>
          </div>
          <div class="project-card__tags">
            <span>${project.industry}</span>
            <span>${project.index} / ${project.year}</span>
          </div>
        </div>
      </article>
    `;
  }

  function ensureModal() {
    if (activeModal) return activeModal;
    const modal = document.getElementById("project-modal");
    if (!modal) return null;
    activeModal = modal;

    const closeBtn = modal.querySelector("[data-modal-close]");
    const backdrop = modal.querySelector(".project-modal__backdrop");

    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (backdrop) backdrop.addEventListener("click", closeModal);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });

    return modal;
  }

  function openProjectModal(projectId) {
    const projects = window.VAYU_PORTFOLIO || [];
    const idx = projects.findIndex((p) => p.id === projectId);
    if (idx === -1) return;

    const project = projects[idx];
    const nextProject = projects[(idx + 1) % projects.length];
    const modal = ensureModal();
    if (!modal) return;

    lastFocused = document.activeElement;

    const body = modal.querySelector("#project-modal-body");
    const topLabel = modal.querySelector("#project-modal-label");

    if (topLabel) {
      topLabel.textContent = `${project.index} — ${project.badge}`;
    }

    if (body) {
      body.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:1.15rem;">
          <span class="eyebrow eyebrow--accent">${project.badge} · ${project.industry}</span>
          <h2 class="display-lg" id="project-modal-title">${project.name}</h2>
          <p class="lead-copy">${project.description}</p>
        </div>

        <div class="project-modal__specs">
          <div>
            <div class="spec-label">Industry</div>
            <div class="spec-val">${project.industry}</div>
          </div>
          <div>
            <div class="spec-label">Type</div>
            <div class="spec-val">${project.locationContext}</div>
          </div>
          <div>
            <div class="spec-label">Services Used</div>
            <div class="spec-val">${project.services.join(" · ")}</div>
          </div>
        </div>

        <div class="project-modal__gallery">
          ${project.gallery
            .map(
              (item) => `
              <figure class="project-modal__figure">
                <img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async" />
                <figcaption>${item.caption}</figcaption>
              </figure>
            `
            )
            .join("")}
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:2rem;padding-top:1.5rem;border-top:1px solid var(--border);">
          <div>
            <div class="spec-label">Creative Style</div>
            <p class="body-copy">${project.creativeDirection}</p>
          </div>
          <div>
            <div class="spec-label">Our Approach</div>
            <p class="body-copy">${project.approach}</p>
          </div>
        </div>

        <div style="padding-top:1.5rem;border-top:1px solid var(--border);">
          <div class="spec-label">What's Included</div>
          <ul class="service-detail__deliverables" style="margin-top:0.75rem;padding-top:0;border-top:none;">
            ${project.deliverables.map((d) => `<li>${d}</li>`).join("")}
          </ul>
        </div>

        <div class="concept-disclaimer" style="margin-bottom:0;">
          <strong>HONEST NOTE</strong>
          <span>This is a Vayu Media Network concept project made to show our creative style and quality. It is not a past client job.</span>
        </div>

        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:1.25rem;padding-top:1.5rem;border-top:1px solid var(--border);">
          <a href="contact.html?service=${encodeURIComponent(project.services[0])}" class="btn btn--primary">
            Start a Similar Project
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M7 7h10v10"/></svg>
          </a>
          <button type="button" class="btn btn--outline" data-next-project="${nextProject.id}">
            Next Project: ${nextProject.name}
          </button>
        </div>
      `;

      const nextBtn = body.querySelector("[data-next-project]");
      if (nextBtn) {
        nextBtn.addEventListener("click", () => {
          openProjectModal(nextBtn.getAttribute("data-next-project"));
          const panel = modal.querySelector(".project-modal__panel");
          if (panel) panel.scrollTop = 0;
        });
      }
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (window.__vayuLenis) window.__vayuLenis.stop();

    const closeBtn = modal.querySelector("[data-modal-close]");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!activeModal) return;
    activeModal.classList.remove("is-open");
    activeModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (window.__vayuLenis) window.__vayuLenis.start();
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  function bindCardInteractions(container) {
    container.addEventListener("click", (e) => {
      const card = e.target.closest("[data-project-id]");
      if (!card) return;
      openProjectModal(card.getAttribute("data-project-id"));
    });

    container.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest("[data-project-id]");
      if (!card) return;
      e.preventDefault();
      openProjectModal(card.getAttribute("data-project-id"));
    });
  }

  function initFiltering(container) {
    const filterBar = document.getElementById("portfolio-filters");
    const countEl = document.getElementById("portfolio-count");
    if (!filterBar) return;

    const buttons = filterBar.querySelectorAll(".filter-btn");
    const cards = container.querySelectorAll(".project-card");

    const updateCount = (visible) => {
      if (countEl) {
        countEl.textContent = `${visible} Concept ${visible === 1 ? "Project" : "Projects"}`;
      }
    };

    updateCount(cards.length);

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.getAttribute("data-filter");

        buttons.forEach((b) => {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });

        let visibleCount = 0;
        cards.forEach((card, i) => {
          const cat = card.getAttribute("data-category");
          const show = filter === "all" || cat === filter;
          card.classList.toggle("is-hidden", !show);

          if (filter !== "all" && show) {
            card.style.gridColumn = "span 6";
            card.style.marginTop = "0";
          } else {
            card.style.gridColumn = "";
            card.style.marginTop = "";
          }

          if (show) {
            visibleCount++;
            if (typeof window.gsap !== "undefined") {
              window.gsap.fromTo(
                card,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.5, delay: i * 0.04, ease: "power3.out" }
              );
            }
          }
        });

        updateCount(visibleCount);
        if (window.VayuAnimations) window.VayuAnimations.refresh();
      });
    });
  }

  window.VayuPortfolio = {
    init: function () {
      const projects = window.VAYU_PORTFOLIO || [];
      const homeGrid = document.getElementById("selected-work-grid");
      const archiveGrid = document.getElementById("portfolio-archive-grid");

      if (homeGrid) {
        homeGrid.innerHTML = projects.map((p, idx) => renderProjectCard(p, idx)).join("");
        bindCardInteractions(homeGrid);
      }

      if (archiveGrid) {
        archiveGrid.innerHTML = projects.map((p, idx) => renderProjectCard(p, idx)).join("");
        bindCardInteractions(archiveGrid);
        initFiltering(archiveGrid);

        const hashId = window.location.hash.replace("#", "");
        if (hashId && projects.some((p) => p.id === hashId)) {
          window.setTimeout(() => openProjectModal(hashId), 350);
        }
      }
    }
  };
})();
