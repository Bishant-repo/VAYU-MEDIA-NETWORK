/**
 * VAYU MEDIA NETWORK — Editable Site Settings
 * Update your contact details, social links, team slots, and form endpoint here.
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

  // Replace these placeholders with your real contact details
  contact: {
    email: "hello@vayumedianetwork.com",
    emailNote: "Update your email in /data/site-config.js",
    phone: "+977 01-000-0000",
    phoneHref: "tel:+977010000000",
    phoneNote: "Update your phone number in /data/site-config.js",
    location: "Kathmandu, Nepal",
    locationSubtext: "Working with businesses in Nepal and worldwide",
    availability: "Sun – Fri, 10:00 AM – 6:00 PM (Nepal Time)"
  },

  // Replace these links with your real social media pages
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

  contactForm: {
    mode: "cloudflare",
    endpoint: "/api/contact",
    externalFallbackHint:
      "To turn on live email delivery, add your email service key in Cloudflare settings or set a free Formspree URL in /data/site-config.js."
  },

  // Editable Team Slots for the About Page
  team: [
    {
      role: "Creative Direction & Design",
      namePlaceholder: "Creative Director — Open Slot",
      focus: "Leads brand look, visual style, and creative ideas for every project."
    },
    {
      role: "Strategy & Digital Growth",
      namePlaceholder: "Strategy Lead — Open Slot",
      focus: "Plans marketing goals, target audiences, and smart ways to grow your brand."
    },
    {
      role: "Photo & Video Production",
      namePlaceholder: "Lead Producer — Open Slot",
      focus: "Directs commercial photos, brand videos, reels, and studio shoots."
    },
    {
      role: "Social Media & Content",
      namePlaceholder: "Content & Social Lead — Open Slot",
      focus: "Manages posting plans, writing, captions, and daily social media pages."
    }
  ]
};
