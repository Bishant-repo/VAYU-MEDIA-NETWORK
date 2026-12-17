/**
 * VAYU MEDIA NETWORK — Editable Site Configuration
 * ------------------------------------------------
 * Update contact details, social URLs, team placeholders, and contact form endpoint here.
 * All pages read from this single configuration source so updates apply site-wide.
 */
window.VAYU_CONFIG = {
  brand: {
    name: "Vayu Media Network",
    shortName: "VAYU",
    positioning: "Creative Digital Growth Partner",
    tagline: "WE MAKE BRANDS IMPOSSIBLE TO IGNORE.",
    siteUrl: "https://vayumedianetwork.com",
    copyrightYear: "2026",
    poweredBy: {
      label: "Powered by",
      name: "Vayu Technology Labs",
      tagline: "Intelligence in Motion",
      url: "#vayu-technology-labs"
    }
  },

  // Replace placeholder values below with your official agency contact information
  contact: {
    email: "hello@vayumedianetwork.com",
    emailNote: "Editable placeholder — update in /data/site-config.js",
    phone: "+977 01-000-0000",
    phoneHref: "tel:+977010000000",
    phoneNote: "Editable placeholder — update in /data/site-config.js",
    location: "Kathmandu, Nepal",
    locationSubtext: "Partnering with ambitious brands across Nepal & worldwide",
    availability: "Sun – Fri, 10:00 – 18:00 NPT (UTC+5:45)"
  },

  // Replace placeholder profile URLs with official Vayu Media Network social links
  socials: [
    {
      name: "Instagram",
      handle: "@vayumedianetwork",
      url: "https://instagram.com/vayumedianetwork"
    },
    {
      name: "Facebook",
      handle: "Vayu Media Network",
      url: "https://facebook.com/vayumedianetwork"
    },
    {
      name: "LinkedIn",
      handle: "Vayu Media Network",
      url: "https://linkedin.com/company/vayumedianetwork"
    },
    {
      name: "TikTok",
      handle: "@vayumedianetwork",
      url: "https://tiktok.com/@vayumedianetwork"
    }
  ],

  /**
   * Contact Form Submission Configuration (Cloudflare Pages Free Tier Compatible)
   * -----------------------------------------------------------------------------
   * Option A (Recommended for zero-backend static hosting):
   *   Set `mode: "external"` and provide a free Formspree or Web3Forms endpoint URL.
   *   Example Formspree: "https://formspree.io/f/YOUR_FORM_ID"
   *   Example Web3Forms: "https://api.web3forms.com/submit" (requires public access_key)
   *
   * Option B (Cloudflare Pages Function included at /functions/api/contact.js):
   *   Set `mode: "cloudflare"` and `endpoint: "/api/contact"`.
   *   Configure CONTACT_FORWARD_URL or RESEND_API_KEY in Cloudflare Pages environment variables.
   *
   * NOTE: The form will NEVER display a false success confirmation unless an actual HTTP 2xx
   * response is received from the configured endpoint.
   */
  contactForm: {
    mode: "cloudflare",
    endpoint: "/api/contact",
    externalFallbackHint:
      "To activate live email delivery on Cloudflare Pages Free tier, set a free Formspree/Web3Forms endpoint in /data/site-config.js or configure environment variables for /functions/api/contact.js."
  },

  // Editable Team Placeholders for the About Page (replace with real team profiles)
  team: [
    {
      role: "Creative Direction & Brand Systems",
      namePlaceholder: "Creative Director — Profile Slot",
      focus: "Brand positioning, visual identity architecture, and campaign art direction."
    },
    {
      role: "Strategy & Digital Growth",
      namePlaceholder: "Strategy Lead — Profile Slot",
      focus: "Audience research, digital campaign architecture, and performance optimization."
    },
    {
      role: "Production & Cinematography",
      namePlaceholder: "Lead Producer / Director — Profile Slot",
      focus: "Commercial photography, brand films, short-form motion, and studio lighting."
    },
    {
      role: "Social & Editorial Systems",
      namePlaceholder: "Content & Community Lead — Profile Slot",
      focus: "Editorial calendars, platform storytelling, copywriting, and channel management."
    }
  ]
};
