/**
 * VAYU MEDIA NETWORK — Main Application Bootstrapper
 */
(function () {
  "use strict";

  function initHomepageServicesStage() {
    const rows = document.querySelectorAll(".service-row[data-service-index]");
    const imgs = document.querySelectorAll(".services-preview__img[data-preview-index]");
    const captionEl = document.getElementById("service-preview-caption");
    const countEl = document.getElementById("service-preview-count");

    if (!rows.length || !imgs.length) return;

    const activate = (idx) => {
      rows.forEach((r) => {
        const match = r.getAttribute("data-service-index") === idx;
        r.classList.toggle("is-active", match);
      });

      imgs.forEach((img) => {
        const match = img.getAttribute("data-preview-index") === idx;
        img.classList.toggle("is-active", match);
      });

      const activeRow = document.querySelector(`.service-row[data-service-index="${idx}"]`);
      if (activeRow && captionEl) {
        captionEl.textContent = activeRow.getAttribute("data-service-label") || "";
      }
      if (countEl) {
        countEl.textContent = `${idx} / 05`;
      }
    };

    rows.forEach((row) => {
      const idx = row.getAttribute("data-service-index");
      row.addEventListener("mouseenter", () => activate(idx));
      row.addEventListener("focus", () => activate(idx));
      row.addEventListener("click", (e) => {
        if (e.target.closest("a")) return;
        activate(idx);
      });
    });
  }

  function hydrateTeamSlots() {
    const grid = document.getElementById("about-team-grid");
    const cfg = window.VAYU_CONFIG;
    if (!grid || !cfg || !Array.isArray(cfg.team)) return;

    grid.innerHTML = cfg.team
      .map(
        (member, idx) => `
        <article class="team-slot" data-reveal="stagger-item">
          <div class="team-slot__monogram">0${idx + 1}</div>
          <div>
            <div class="team-slot__role">${member.role}</div>
            <h3 class="team-slot__name">${member.namePlaceholder}</h3>
            <p class="team-slot__focus">${member.focus}</p>
          </div>
        </article>
      `
      )
      .join("");
  }

  function hydrateServicesPage() {
    const container = document.getElementById("services-detail-container");
    const services = window.VAYU_SERVICES;
    if (!container || !Array.isArray(services)) return;

    container.innerHTML = services
      .map((svc) => {
        const isWide = svc.layoutStyle === "cinematic-wide";
        const ctaHref = `contact.html?service=${encodeURIComponent(svc.shortTitle)}`;

        if (isWide) {
          return `
            <section class="service-detail service-detail--${svc.layoutStyle}" id="${svc.id}" aria-labelledby="heading-${svc.id}">
              <div class="container">
                <div class="service-detail__grid">
                  <div class="service-detail__media">
                    <div class="editorial-frame editorial-frame--wide reveal-mask" data-reveal="mask">
                      <img src="${svc.image}" alt="${svc.imageAlt}" loading="lazy" decoding="async" data-parallax />
                    </div>
                  </div>
                  <div class="service-detail__content">
                    <div class="service-detail__head" data-reveal="fade-up">
                      <div class="service-detail__num">${svc.number}</div>
                      <span class="eyebrow eyebrow--accent" style="margin-top:0.75rem;">${svc.title}</span>
                      <h2 class="display-lg" id="heading-${svc.id}" style="margin-top:1rem;">${svc.headline}</h2>
                      <div style="margin-top:2rem;">
                        <a href="${ctaHref}" class="btn btn--primary btn--magnetic">
                          Ask About ${svc.shortTitle}
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M7 7h10v10"/></svg>
                        </a>
                      </div>
                    </div>
                    <div class="service-detail__body-col" data-reveal="fade-up">
                      <p class="lead-copy">${svc.description}</p>
                      <ul class="service-detail__deliverables">
                        ${svc.deliverables.map((d) => `<li>${d}</li>`).join("")}
                      </ul>
                      <div class="service-detail__value">
                        <strong>How It Helps Your Business</strong>
                        ${svc.businessValue}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          `;
        }

        return `
          <section class="service-detail service-detail--${svc.layoutStyle}" id="${svc.id}" aria-labelledby="heading-${svc.id}">
            <div class="container">
              <div class="service-detail__grid">
                <div class="service-detail__content" data-reveal="fade-up">
                  <div class="service-detail__num">${svc.number}</div>
                  <span class="eyebrow eyebrow--accent" style="margin-top:0.75rem;">${svc.title}</span>
                  <h2 class="display-lg" id="heading-${svc.id}" style="margin-top:1rem;margin-bottom:1.25rem;">${svc.headline}</h2>
                  <p class="body-copy">${svc.description}</p>
                  <ul class="service-detail__deliverables">
                    ${svc.deliverables.map((d) => `<li>${d}</li>`).join("")}
                  </ul>
                  <div class="service-detail__value">
                    <strong>How It Helps Your Business</strong>
                    ${svc.businessValue}
                  </div>
                  <div style="margin-top:2rem;">
                    <a href="${ctaHref}" class="btn btn--outline btn--magnetic">
                      Get Started with ${svc.shortTitle}
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M7 7h10v10"/></svg>
                    </a>
                  </div>
                </div>
                <div class="service-detail__media">
                  <div class="editorial-frame reveal-mask" data-reveal="mask">
                    <img src="${svc.image}" alt="${svc.imageAlt}" loading="lazy" decoding="async" data-parallax />
                  </div>
                  <div class="editorial-caption">
                    <span>${svc.number} / ${svc.shortTitle}</span>
                    <span>Vayu Media Network</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        `;
      })
      .join("");
  }

  document.addEventListener("DOMContentLoaded", function () {
    // 1. Core Navigation & Editable Config
    if (window.VayuNav) window.VayuNav.init();

    // 2. Dynamic Data Sections (must run before GSAP ScrollTrigger scans DOM)
    initHomepageServicesStage();
    hydrateTeamSlots();
    hydrateServicesPage();
    if (window.VayuPortfolio) window.VayuPortfolio.init();

    // 3. Contact Form Validation & Real Submission
    if (window.VayuContact) window.VayuContact.init();

    // 4. GSAP + ScrollTrigger + Lenis + Cursor Choreography
    if (window.VayuAnimations) window.VayuAnimations.init();
  });
})();
