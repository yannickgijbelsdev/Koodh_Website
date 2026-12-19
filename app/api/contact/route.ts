import { noxdockPost, noxdockReady, pageUrl } from "@/lib/noxdock";
import nodemailer from "nodemailer";
import { site } from "@/lib/site";

export const runtime = "nodejs";

// At most five messages per visitor per ten minutes (per running container).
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

export async function POST(req: Request) {
  // nginx appends the real visitor as the last address, so earlier ones can't be trusted
  const ip = req.headers.get("x-forwarded-for")?.split(",").pop()?.trim() || "unknown";
  if (tooMany(ip)) return reply(429);
  if (Number(req.headers.get("content-length") ?? 0) > 20_000) return reply(413);
  const b = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!b) return reply(400);
  if (text(b.company, 200)) return reply(200); // hidden field, only bots fill it in

  const name = text(b.name, 100).replace(/[\r\n]+/g, " ");
  const email = text(b.email, 200);
  const message = text(b.message, 4000);
  if (!name || !message || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email)) return reply(400);

  // First choice: a ticket in Noxdock (Koodh Support), answered from info@. Mail is the fallback.
  const lang = b.lang === "en" ? "en" : "nl";
  if (noxdockReady() && (await noxdockPost("/api/integrations/contact-messages", { name, email, message, lang, page_url: pageUrl(b.page_url) }))) return reply(200);

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_FROM, CONTACT_TO } = process.env;
  if (!SMTP_HOST || !CONTACT_FROM) return reply(noxdockReady() ? 502 : 503); // the form then offers a normal e-mail
  try {
    const port = Number(SMTP_PORT ?? 587);
    const mail = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, requireTLS: port !== 465, auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined });
    await mail.sendMail({ from: CONTACT_FROM, to: CONTACT_TO ?? site.email, replyTo: { name, address: email }, subject: `koodh.com: ${name}`, text: `${message}\n\n${name}\n${email}\n(${b.lang === "nl" ? "Nederlands" : "English"})` });
    return reply(200);
  } catch (e) {
    console.error("contact mail failed", e instanceof Error ? e.message : e);
    return reply(502);
  }
}
