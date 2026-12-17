/**
 * VAYU MEDIA NETWORK — Optional Cloudflare Pages Function (Workers Free Tier Compatible)
 * Endpoint: POST /api/contact
 *
 * Environment Variables (configure in Cloudflare Pages Dashboard -> Settings -> Environment Variables):
 *   - CONTACT_FORWARD_URL : Optional webhook / Formspree endpoint URL to forward JSON submissions.
 *   - RESEND_API_KEY      : Optional Resend free-tier API key for direct email delivery.
 *   - CONTACT_TO_EMAIL    : Destination agency email when using RESEND_API_KEY.
 *   - CONTACT_FROM_EMAIL  : Verified sender address when using RESEND_API_KEY.
 *
 * Strictly never fakes success: returns 503 if no delivery target is configured.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

export async function onRequestPost(context) {
  const { request, env } = context;

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON request body." }, 400);
  }

  // Honeypot anti-spam check (silently reject bots without triggering delivery)
  if (payload.website_hp && String(payload.website_hp).trim() !== "") {
    return jsonResponse({ ok: false, error: "Spam check rejected submission." }, 400);
  }

  const fullName = String(payload.fullName || "").trim();
  const company = String(payload.company || "").trim();
  const email = String(payload.email || "").trim();
  const phone = String(payload.phone || "").trim();
  const service = String(payload.service || "").trim();
  const budget = String(payload.budget || "").trim();
  const description = String(payload.description || "").trim();

  if (fullName.length < 2 || !company || !EMAIL_RE.test(email) || !service || description.length < 15) {
    return jsonResponse(
      { ok: false, error: "Please complete all required inquiry fields with valid details." },
      422
    );
  }

  // Option 1: Forward to an external free static form / webhook endpoint configured via env
  if (env && env.CONTACT_FORWARD_URL) {
    const forwardRes = await fetch(env.CONTACT_FORWARD_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: JSON.stringify({
        fullName,
        company,
        email,
        phone,
        service,
        budget,
        description,
        source: "Vayu Media Network Website"
      })
    });

    if (!forwardRes.ok) {
      return jsonResponse(
        { ok: false, error: "Upstream inquiry forwarding service returned an error." },
        502
      );
    }

    return jsonResponse({ ok: true, delivered: true }, 200);
  }

  // Option 2: Deliver via Resend API (free tier) if configured in Cloudflare Pages env
  if (env && env.RESEND_API_KEY && env.CONTACT_TO_EMAIL) {
    const fromAddr = env.CONTACT_FROM_EMAIL || "Vayu Inquiries <onboarding@resend.dev>";
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: fromAddr,
        to: [env.CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `New Project Inquiry — ${company} (${service})`,
        text: [
          `Name: ${fullName}`,
          `Company / Brand: ${company}`,
          `Email: ${email}`,
          `Phone: ${phone || "Not provided"}`,
          `Service: ${service}`,
          `Budget: ${budget || "Not specified"}`,
          "",
          "Project Description:",
          description
        ].join("\n")
      })
    });

    if (!resendRes.ok) {
      return jsonResponse({ ok: false, error: "Email delivery service rejected the request." }, 502);
    }

    return jsonResponse({ ok: true, delivered: true }, 200);
  }

  // No delivery credentials configured — report honestly (never fake 200 OK)
  return jsonResponse(
    {
      ok: false,
      error:
        "Live form delivery is not yet configured in Cloudflare Pages environment variables (set CONTACT_FORWARD_URL or RESEND_API_KEY + CONTACT_TO_EMAIL, or point /data/site-config.js to a free Formspree endpoint)."
    },
    503
  );
}
