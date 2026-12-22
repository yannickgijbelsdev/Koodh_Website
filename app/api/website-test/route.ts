export const runtime = "nodejs";

/**
 * The website test itself runs on 127.be (repo 127_BE_KDH, backend/site_test.py), so both sites give the same score.
 * It answers with one JSON event per line; this route passes them on as they come.
 */
const TEST_URL = process.env.SITE_TEST_URL ?? "https://127.be/api/site-test";

// At most eight tests per visitor per ten minutes (per running container).
const seen = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  if (seen.size > 5000) seen.clear();
  const hits = (seen.get(ip) ?? []).filter((t) => now - t < 600_000);
  hits.push(now);
  seen.set(ip, hits);
  return hits.length > 8;
}

export async function POST(req: Request) {
  // nginx appends the real visitor as the last address, so earlier ones can't be trusted
  const ip = req.headers.get("x-forwarded-for")?.split(",").pop()?.trim() || "unknown";
  if (Number(req.headers.get("content-length") ?? 0) > 5_000) return new Response(null, { status: 413 });
  const b = (await req.json().catch(() => null)) as { url?: unknown; lang?: unknown } | null;
  const url = typeof b?.url === "string" ? b.url.trim().slice(0, 2000) : "";
  if (!url) return new Response(null, { status: 400 });
  if (tooMany(ip)) return new Response(null, { status: 429 });
  try {
    const r = await fetch(TEST_URL, {
      method: "POST",
      headers: { "content-type": "application/json", "x-forwarded-for": ip },
      body: JSON.stringify({ url, lang: b?.lang === "en" ? "en" : "nl" }),
      cache: "no-store",
      signal: AbortSignal.any([req.signal, AbortSignal.timeout(90_000)]), // stops the test when the visitor leaves
    });
    if (!r.ok || !r.body) return new Response(null, { status: r.status === 429 ? 429 : 502 });
    // no-transform and X-Accel-Buffering: compressing or collecting the lines would hide the progress
    return new Response(r.body, { headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store, no-transform", "x-accel-buffering": "no" } });
  } catch {
    return new Response(null, { status: 502 });
  }
}
