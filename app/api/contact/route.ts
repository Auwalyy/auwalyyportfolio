import { NextResponse, type NextRequest } from "next/server";
import { MIN_FILL_MS, validateContact, type ContactResponse } from "@/lib/contact";
import { site } from "@/data/site";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT = { windowMs: 10 * 60 * 1000, max: 5 };

/**
 * Best-effort, per-instance rate limiting. Serverless instances don't share memory, so this slows
 * down casual abuse rather than guaranteeing a global limit. Swap for a shared store if needed.
 */
const hits = new Map<string, number[]>();

function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > RATE_LIMIT.max;
}

function json(body: ContactResponse, status = 200) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(req: NextRequest) {
  // Reject cross-site submissions.
  const origin = req.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.get("host")) {
        return json({ ok: false, error: "forbidden", message: "Cross-origin requests are not allowed." }, 403);
      }
    } catch {
      return json({ ok: false, error: "forbidden", message: "Invalid origin." }, 403);
    }
  }

  const length = Number(req.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) {
    return json({ ok: false, error: "bad_request", message: "Message is too large." }, 413);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, error: "bad_request", message: "Invalid request body." }, 400);
  }
  if (typeof body !== "object" || body === null) {
    return json({ ok: false, error: "bad_request", message: "Invalid request body." }, 400);
  }

  const b = body as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v : "");
  const input = { name: str(b.name), email: str(b.email), message: str(b.message) };

  // Spam traps: a hidden field humans never fill, and a minimum fill time.
  // Bots get a normal-looking success so they don't learn to adapt.
  const honeypot = str(b.website);
  const startedAt = typeof b.startedAt === "number" ? b.startedAt : 0;
  if (honeypot || !startedAt || Date.now() - startedAt < MIN_FILL_MS) {
    return json({ ok: true });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) {
    return json(
      { ok: false, error: "rate_limited", message: "Too many messages in a short time. Please try again later." },
      429,
    );
  }

  const fields = validateContact(input);
  if (Object.keys(fields).length > 0) {
    return json({ ok: false, error: "validation", fields }, 422);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL || site.email;
  if (!apiKey || !from) {
    return json(
      { ok: false, error: "not_configured", message: "Email delivery is not configured on this deployment." },
      503,
    );
  }

  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        html: `<p><strong>Name:</strong> ${escapeHtml(name)}<br/><strong>Email:</strong> ${escapeHtml(email)}</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Contact email failed", res.status, await res.text().catch(() => ""));
      return json({ ok: false, error: "server", message: "Your message couldn't be sent right now." }, 502);
    }
  } catch (err) {
    console.error("Contact email error", err);
    return json({ ok: false, error: "server", message: "Your message couldn't be sent right now." }, 502);
  }

  return json({ ok: true });
}
