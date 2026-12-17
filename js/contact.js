/**
 * VAYU MEDIA NETWORK — Contact Form Validation & Real Submission Handler
 * Never displays a fake success state unless the configured endpoint actually responds 2xx.
 */
(function () {
  "use strict";

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(fieldWrap, message) {
    if (!fieldWrap) return;
    const errorEl = fieldWrap.querySelector(".form-error");
    const input = fieldWrap.querySelector("input, select, textarea");

    if (message) {
      fieldWrap.classList.add("has-error");
      if (errorEl) errorEl.textContent = message;
      if (input) input.setAttribute("aria-invalid", "true");
    } else {
      fieldWrap.classList.remove("has-error");
      if (errorEl) errorEl.textContent = "";
      if (input) input.setAttribute("aria-invalid", "false");
    }
  }

  function showStatus(statusEl, type, htmlContent) {
    if (!statusEl) return;
    statusEl.className = `form-status is-visible form-status--${type}`;
    statusEl.innerHTML = htmlContent;
  }

  function prefillServiceFromQuery(form) {
    const params = new URLSearchParams(window.location.search);
    const serviceParam = params.get("service");
    if (!serviceParam) return;

    const select = form.querySelector("#service");
    if (!select) return;

    const match = Array.from(select.options).find(
      (opt) =>
        opt.value.toLowerCase() === serviceParam.toLowerCase() ||
        opt.textContent.toLowerCase().includes(serviceParam.toLowerCase())
    );
    if (match) {
      select.value = match.value;
    }
  }

  function validateForm(form) {
    let valid = true;

    const fullName = form.querySelector("#full-name");
    const company = form.querySelector("#company");
    const email = form.querySelector("#email");
    const phone = form.querySelector("#phone");
    const service = form.querySelector("#service");
    const description = form.querySelector("#project-description");

    if (!fullName.value.trim() || fullName.value.trim().length < 2) {
      setFieldError(fullName.closest(".form-field"), "Please enter your full name.");
      valid = false;
    } else {
      setFieldError(fullName.closest(".form-field"), "");
    }

    if (!company.value.trim()) {
      setFieldError(company.closest(".form-field"), "Please enter your company or brand name.");
      valid = false;
    } else {
      setFieldError(company.closest(".form-field"), "");
    }

    if (!email.value.trim() || !EMAIL_REGEX.test(email.value.trim())) {
      setFieldError(email.closest(".form-field"), "Please enter a valid work or personal email address.");
      valid = false;
    } else {
      setFieldError(email.closest(".form-field"), "");
    }

    if (phone.value.trim() && phone.value.trim().length < 7) {
      setFieldError(phone.closest(".form-field"), "If provided, please enter a valid phone number.");
      valid = false;
    } else {
      setFieldError(phone.closest(".form-field"), "");
    }

    if (!service.value) {
      setFieldError(service.closest(".form-field"), "Please select the service you are interested in.");
      valid = false;
    } else {
      setFieldError(service.closest(".form-field"), "");
    }

    if (!description.value.trim() || description.value.trim().length < 15) {
      setFieldError(
        description.closest(".form-field"),
        "Please share a brief overview of your project (at least 15 characters)."
      );
      valid = false;
    } else {
      setFieldError(description.closest(".form-field"), "");
    }

    return valid;
  }

  window.VayuContact = {
    init: function () {
      const form = document.getElementById("project-inquiry-form");
      if (!form) return;

      prefillServiceFromQuery(form);

      const statusEl = document.getElementById("form-status");
      const submitBtn = document.getElementById("contact-submit-btn");
      const defaultBtnHTML = submitBtn ? submitBtn.innerHTML : "Send Inquiry";

      // Clear individual errors as user edits
      form.querySelectorAll("input, select, textarea").forEach((input) => {
        input.addEventListener("input", () => {
          setFieldError(input.closest(".form-field"), "");
        });
      });

      form.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!validateForm(form)) {
          showStatus(
            statusEl,
            "error",
            "<strong>Please review the highlighted fields</strong> before submitting your inquiry."
          );
          const firstError = form.querySelector(".has-error input, .has-error select, .has-error textarea");
          if (firstError) firstError.focus();
          return;
        }

        const cfg = window.VAYU_CONFIG || {};
        const formCfg = cfg.contactForm || {};
        const endpoint = formCfg.endpoint;
        const contactEmail = (cfg.contact && cfg.contact.email) || "hello@vayumedianetwork.com";

        if (!endpoint) {
          showStatus(
            statusEl,
            "error",
            `<strong>Form endpoint not configured yet.</strong> Please email us directly at <a href="mailto:${contactEmail}" style="text-decoration:underline;color:#fff;">${contactEmail}</a>.`
          );
          return;
        }

        const payload = {
          fullName: form.querySelector("#full-name").value.trim(),
          company: form.querySelector("#company").value.trim(),
          email: form.querySelector("#email").value.trim(),
          phone: form.querySelector("#phone").value.trim(),
          service: form.querySelector("#service").value,
          budget: form.querySelector("#budget").value,
          description: form.querySelector("#project-description").value.trim(),
          website_hp: (form.querySelector("#website-hp") || { value: "" }).value,
          submittedAt: new Date().toISOString()
        };

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Sending Inquiry...";
        }
        showStatus(statusEl, "info", "Transmitting your project brief securely...");

        try {
          const response = await fetch(endpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify(payload)
          });

          let data = null;
          try {
            data = await response.json();
          } catch (_jsonErr) {
            data = null;
          }

          if (response.ok && (!data || data.ok !== false)) {
            showStatus(
              statusEl,
              "success",
              `<strong>Inquiry received.</strong> Thank you, ${payload.fullName}. Our team at Vayu Media Network will review your brief and follow up at ${payload.email}.`
            );
            form.reset();
          } else {
            const serverMsg =
              (data && (data.error || data.message)) ||
              `Server responded with status ${response.status}.`;
            showStatus(
              statusEl,
              "error",
              `<strong>Submission could not be completed.</strong> ${serverMsg}<br/>You can reach us directly at <a href="mailto:${contactEmail}" style="text-decoration:underline;color:#fff;">${contactEmail}</a>.`
            );
          }
        } catch (_networkErr) {
          showStatus(
            statusEl,
            "error",
            `<strong>Delivery endpoint unreachable in this environment.</strong> ${formCfg.externalFallbackHint || ""}<br/>In the meantime, send your brief directly to <a href="mailto:${contactEmail}" style="text-decoration:underline;color:#fff;">${contactEmail}</a>.`
          );
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = defaultBtnHTML;
          }
        }
      });
    }
  };
})();
