import { NextResponse, type NextRequest } from "next/server";
import { text, validate } from "@/lib/contact";

/**
 * Receives the contact form and adds a row to the Google Sheet through its
 * Apps Script web app (see google-apps-script/contact-form.gs). The script URL
 * and secret stay on the server, so visitors never see them.
 */

export const dynamic = "force-dynamic";

/** Best effort only: each server instance keeps its own count. */
const recent = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function tooMany(ip: string): boolean {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear();
  return hits.length > MAX_PER_WINDOW;
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
    if (!body || typeof body !== "object") throw new Error();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Hidden field that people never see. Bots fill it in; pretend it worked.
  if (text(body.website, 200)) return NextResponse.json({ ok: true });

  const { data, errors } = validate(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (tooMany(ip)) {
    return NextResponse.json(
      { ok: false, error: "You’ve sent a few already. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  const secret = process.env.GOOGLE_SHEETS_SECRET;
  if (!url || !secret) {
    console.error("[contact] GOOGLE_SHEETS_WEBHOOK_URL or GOOGLE_SHEETS_SECRET is not set.");
    return NextResponse.json({ ok: false, error: "The form isn’t connected yet." }, { status: 503 });
  }

  try {
    // Apps Script answers with a redirect to the result, which fetch follows.
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        secret,
        ...data,
        services: data.services.join(", "),
        page: request.headers.get("referer") ?? "",
      }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;
    if (!response.ok || !result?.ok) throw new Error(result?.error ?? `HTTP ${response.status}`);
  } catch (error) {
    console.error("[contact] Could not save to Google Sheets:", error);
    return NextResponse.json({ ok: false, error: "We couldn’t send that just now." }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
