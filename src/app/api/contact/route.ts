import { NextResponse } from "next/server";
import { validateContactForm, type ContactFormInput } from "@/lib/validation";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const requestLog = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip")?.trim() || "local-client";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = requestLog.get(ip) ?? [];
  const recent = timestamps.filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    requestLog.set(ip, recent);
    return true;
  }

  recent.push(now);
  requestLog.set(ip, recent);
  return false;
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Too many messages sent recently. Please try again in a few minutes.",
      },
      { status: 429 },
    );
  }

  let body: Partial<ContactFormInput>;
  try {
    body = (await request.json()) as Partial<ContactFormInput>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  const result = validateContactForm(body);

  // Silent reject for automated honeypot submissions
  if (result.isSpam) {
    return NextResponse.json({
      ok: true,
      mode: "filtered",
      message: "Your message has been received.",
    });
  }

  if (!result.valid) {
    return NextResponse.json(
      {
        ok: false,
        error: "Please review the highlighted fields and try again.",
        errors: result.errors,
      },
      { status: 400 },
    );
  }

  const provider = (process.env.CONTACT_PROVIDER || "placeholder").trim();

  if (provider === "placeholder") {
    return NextResponse.json({
      ok: true,
      mode: "placeholder",
      message:
        "Message validated and accepted in placeholder mode. Live email provider delivery will be configured in deployment.",
    });
  }

  return NextResponse.json(
    {
      ok: false,
      error: `Contact provider "${provider}" is not configured yet.`,
    },
    { status: 503 },
  );
}
