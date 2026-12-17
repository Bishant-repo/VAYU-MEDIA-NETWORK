# Vayu Media Network — Flagship Agency Website

**Creative Digital Growth Partner** — *"We Make Brands Impossible to Ignore."*

A static-first, dark cinematic creative agency website built with HTML5, CSS3, Vanilla JavaScript, GSAP + ScrollTrigger, Lenis smooth scrolling, and WebP-optimized editorial photography. Designed for zero-cost deployment on **Cloudflare Pages Free Tier**.

---

## Pages Included

- `index.html` — Full-screen cinematic hero, Who We Are, interactive 5-discipline Services stage, Why Vayu manifesto, animated 4-stage Approach timeline, asymmetrical Selected Work concept portfolio + case study drawer, 8-sector Industries matrix, Final CTA, and Footer.
- `about.html` — Editorial agency story, philosophy, mission & vision, creative approach, and editable team profile slots.
- `services.html` — Five distinct visual compositions for each service with deliverables, business value, and integrated digital presence partnership details.
- `work.html` — Filterable asymmetrical concept portfolio archive with full multi-image case study modal.
- `contact.html` — Validated project inquiry form configured for Cloudflare Pages Functions or external free static form endpoints.
- `404.html` — Custom cinematic 404 recovery page.

---

## Deploying to Cloudflare Pages (Free Tier)

1. Push this repository to GitHub (or upload the directory directly via Cloudflare Pages Direct Upload).
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages**, connect the repository.
3. Use these build settings:
   - **Framework preset**: `None`
   - **Build command**: *(leave empty)*
   - **Build output directory**: `/`
4. Deploy. Cloudflare Pages automatically serves all HTML pages, `404.html`, `_headers`, and the optional Pages Function in `/functions/api/contact.js`.

---

## Editing Agency Details & Contact Form Delivery

All contact details, social URLs, team slots, and form settings live in **`/data/site-config.js`**:

1. **Contact info & socials**: Update `contact.email`, `contact.phone`, `contact.location`, and `socials` in `/data/site-config.js`.
2. **Team placeholders**: Update `team` in `/data/site-config.js`.
3. **Activating live Contact Form submissions**:
   - **Option A — Cloudflare Pages Function (included at `/functions/api/contact.js`)**: In Cloudflare Pages → Settings → Environment Variables, set either:
     - `CONTACT_FORWARD_URL` (e.g. a Formspree/webhook URL), **or**
     - `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (using Resend's free tier).
   - **Option B — Direct External Static Form Service**: Edit `contactForm` in `/data/site-config.js` to set `mode: "external"` and `endpoint: "https://formspree.io/f/YOUR_FORM_ID"`.

---

*Powered by Vayu Technology Labs.*
