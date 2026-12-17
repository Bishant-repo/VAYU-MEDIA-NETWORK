/**
 * VAYU MEDIA NETWORK — Cloudflare Workers Static Assets Entry Point
 * Serves static files from Cloudflare's free unlimited Static Assets edge,
 * and handles POST /api/contact via the isolated contact handler.
 */
import { onRequestPost as handleContactPost } from "./functions/api/contact.js";

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      if (request.method === "POST") {
        return handleContactPost({ request, env, ctx });
      }
      return new Response(
        JSON.stringify({ ok: false, error: "Method not allowed." }),
        {
          status: 405,
          headers: {
            "Content-Type": "application/json; charset=utf-8",
            Allow: "POST"
          }
        }
      );
    }

    return env.ASSETS.fetch(request);
  }
};
