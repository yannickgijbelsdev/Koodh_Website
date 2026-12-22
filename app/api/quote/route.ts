import { noxdockPost, noxdockReady, pageUrl } from "@/lib/noxdock";

export const runtime = "nodejs";

/**
 * A quote request from the price calculator goes straight to Noxdock (Koodh Support's queue), as a request signed
 * with the "website" platform secret. Set NOXDOCK_URL (https://noxdock.com) and NOXDOCK_SECRET (the secret Noxdock
 * showed when the platform "website" was added under Platforms).
 */
const seen = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  if (seen.size > 5000) seen.clear();
  const hits = (seen.get(ip) ?? []).filter((t) => now - t < 600_000);
  hits.push(now);
  seen.set(ip, hits);
  return hits.length > 5;
}
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const reply = (status: number) => Response.json({ ok: status === 200 }, { status });
const PATH = "/api/integrations/quote-requests";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",").pop()?.trim() || "unknown";
  if (tooMany(ip)) return reply(429);
  if (Number(req.headers.get("content-length") ?? 0) > 30_000) return reply(413);
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return reply(400);
  if (text(b.website, 200)) return reply(200); // hidden field, only bots fill it in

  const name = text(b.name, 120).replace(/[\r\n]+/g, " ");
  const email = text(b.email, 254);
  const kind = b.kind === "business" ? "business" : b.kind === "private" ? "private" : "";
  if (name.length < 2 || !kind || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) return reply(400);
  const lines = (Array.isArray(b.lines) ? b.lines : []).slice(0, 40).map((l) => {
    const x = (l ?? {}) as Record<string, unknown>;
    return { label: text(x.label, 200), amount: text(x.amount, 60) };
  }).filter((l) => l.label);
  const payload = {
    name, email, kind, lang: b.lang === "en" ? "en" : "nl",
    phone: text(b.phone, 40), company: text(b.company, 160), message: text(b.message, 4000), combo: text(b.combo, 120),
    once: text(b.once, 40), month: text(b.month, 40), year: text(b.year, 40), lines, page_url: pageUrl(b.page_url),
  };

  if (!noxdockReady()) return reply(503); // the form then offers a normal e-mail
  return reply((await noxdockPost(PATH, payload)) ? 200 : 502);
}
