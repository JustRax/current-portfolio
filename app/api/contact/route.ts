import { NextResponse } from "next/server";
import { validateContact } from "@/lib/contact";
import { getEmailConfig, sendContactEmail } from "@/lib/email";
import { getClientKey, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 20_000;

function json(body: Record<string, unknown>, status: number, headers?: Record<string, string>) {
  return NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin) return true; // Non-browser clients; still subject to the other checks.
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return json({ ok: false, message: "Request not allowed." }, 403);
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ ok: false, message: "Unsupported content type." }, 415);
  }

  const limit = rateLimit(getClientKey(request));
  if (!limit.allowed) {
    return json(
      { ok: false, message: "Too many messages. Please try again in a few minutes." },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  let payload: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return json({ ok: false, message: "Message is too large." }, 413);
    }
    payload = JSON.parse(raw);
  } catch {
    return json({ ok: false, message: "Invalid request." }, 400);
  }

  // Honeypot: real visitors never fill this hidden field. Pretend success so bots move on.
  if (
    typeof payload === "object" &&
    payload !== null &&
    typeof (payload as Record<string, unknown>).website === "string" &&
    ((payload as Record<string, unknown>).website as string).trim() !== ""
  ) {
    return json({ ok: true, message: "Thanks! Your message has been sent." }, 200);
  }

  const result = validateContact(payload);
  if (!result.ok) {
    return json(
      { ok: false, message: "Please fix the highlighted fields.", errors: result.errors },
      422,
    );
  }

  const config = getEmailConfig();
  if (!config) {
    console.error("Contact form is not configured: missing RESEND_API_KEY or CONTACT_FROM_EMAIL.");
    return json(
      {
        ok: false,
        message: "The contact form is unavailable right now. Please email me directly instead.",
      },
      503,
    );
  }

  try {
    await sendContactEmail(config, result.values);
  } catch (error) {
    console.error(error instanceof Error ? error.message : "Contact email failed.");
    return json(
      {
        ok: false,
        message: "Your message could not be sent. Please try again or email me directly.",
      },
      502,
    );
  }

  return json({ ok: true, message: "Thanks! Your message has been sent." }, 200);
}
