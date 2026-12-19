import "server-only";

/**
 * Server-side client for the Clara news API (clr.koodh.com).
 * Fetched during rendering and cached for 60 seconds (ISR), so pages are
 * delivered as finished HTML that search engines can index directly.
 */

const CLARA_BASE = process.env.CLARA_API_BASE ?? "https://clr.koodh.com/api/news";
const SITE = process.env.CLARA_SITE ?? "koodh";
const CATEGORY = process.env.CLARA_CATEGORY ?? "koodh";
const REVALIDATE = 60;

export type ClaraItem = {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  image_url?: string | null;
  image_caption_html?: string | null;
  published_at?: string;
  tags?: (string | { name?: string })[];
  category?: { name?: string; slug?: string };
};

export type ClaraArticle = ClaraItem & { body?: string };

// Slugs and ids are only letters, digits and dashes. Anything else is rejected
// before it reaches Clara, so no path or query can be injected upstream.
const SAFE_KEY = /^[a-z0-9][a-z0-9-]{0,199}$/i;
export const isSafeKey = (key: string) => SAFE_KEY.test(key);

async function get<T>(path: string): Promise<T | null> {
  const url = `${CLARA_BASE}/${path}`;
  try {
    const res = await fetch(url, {
      next: { revalidate: REVALIDATE, tags: ["clara"] },
      signal: AbortSignal.timeout(6000),
      headers: { accept: "application/json" },
    });
    if (res.status === 404) return null;
    if (res.ok) return (await res.json()) as T;
    console.error("clara news", res.status, url);
  } catch (e) {
    console.error("clara news unreachable, trying via the host", url, e instanceof Error ? e.message : e);
  }
  return viaHost<T>(url);
}

/**
 * Hairpin NAT: on our own servers clr.koodh.com resolves to the host's public address, which a
 * container cannot reach. Then we connect to the host itself (the container's default gateway,
 * where Traefik listens on 443) and still ask for clr.koodh.com, with its own TLS name.
 */
async function viaHost<T>(url: string): Promise<T | null> {
  const u = new URL(url);
  if (u.protocol !== "https:" || /^[\d.]+$/.test(u.hostname)) return null;
  // The default gateway of the container's own network first, then docker0, which VDC's
  // backend containers already use (host-gateway).
  const hosts = [...new Set([await gateway(), "172.17.0.1"].filter(Boolean) as string[])];
  for (const ip of hosts) {
    const r = await askHost<T>(u, ip);
    if (r !== undefined) return r;
  }
  return null;
}

/** One attempt via the given host address. undefined = not reachable there, try the next one. */
let lastHostError = "";
async function askHost<T>(u: URL, ip: string): Promise<T | null | undefined> {
  const { request } = await import("node:https");
  return new Promise((resolve) => {
    const req = request({
      host: u.hostname, port: Number(u.port) || 443, servername: u.hostname, path: u.pathname + u.search, method: "GET", timeout: 4000,
      headers: { accept: "application/json", host: u.hostname },
      lookup: (_h: string, _o: unknown, cb: (err: Error | null, address: string, family: number) => void) => cb(null, ip, 4),
    }, (res) => {
      let body = "";
      res.setEncoding("utf8");
      res.on("data", (c) => { if (body.length < 5_000_000) body += c; });
      res.on("end", () => {
        if (res.statusCode === 404) return resolve(null);
        if (res.statusCode !== 200) { lastHostError = `HTTP ${res.statusCode}`; console.error("clara news via", ip, res.statusCode, u.pathname); return resolve(undefined); }
        try { resolve(JSON.parse(body) as T); } catch { resolve(undefined); }
      });
    });
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", (e) => { lastHostError = e.message; console.error("clara news via", ip, "failed", e.message); resolve(undefined); });
    req.end();
  });
}

/** The container's default gateway (the Docker host), read from /proc/net/route. */
async function gateway(): Promise<string | null> {
  try {
    const { readFile } = await import("node:fs/promises");
    for (const line of (await readFile("/proc/net/route", "utf8")).split("\n").slice(1)) {
      const f = line.trim().split(/\s+/);
      if (f[1] === "00000000" && f[2] && f[2] !== "00000000") {
        const h = f[2];
        return [6, 4, 2, 0].map((i) => parseInt(h.slice(i, i + 2), 16)).join(".");
      }
    }
  } catch {}
  return null;
}

export async function getNews(): Promise<ClaraItem[]> {
  const data = await get<{ items?: ClaraItem[] }>(`${SITE}/${CATEGORY}`);
  return (data?.items ?? []).filter((i) => i && i.title && i.slug && isSafeKey(i.slug));
}

export async function getArticle(key: string): Promise<ClaraArticle | null> {
  if (!isSafeKey(key)) return null;
  const a = await get<ClaraArticle>(`articles/${encodeURIComponent(key)}`);
  return a && a.title ? a : null;
}

export function isSafeImage(url?: string | null): url is string {
  if (!url) return false;
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
}

export function plainText(html: string, max = 160) {
  const t = html
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&rsquo;|&lsquo;/g, "'")
    .replace(/&rdquo;|&ldquo;|&quot;/g, '"')
    .replace(/&#?\w+;/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return t.length > max ? t.slice(0, max - 1).replace(/\s\S*$/, "") + "…" : t;
}

/** For /api/news-status: try each route to Clara once and report how far it gets. */
export async function claraDiagnose() {
  const url = `${CLARA_BASE}/${SITE}/${CATEGORY}`;
  const out: Record<string, string> = {};
  try {
    const r = await fetch(url, { cache: "no-store", signal: AbortSignal.timeout(6000), headers: { accept: "application/json" } });
    out.direct = `HTTP ${r.status} ${r.headers.get("content-type") ?? ""} ${r.headers.get("server") ?? ""}`.trim();
  } catch (e) {
    const c = e instanceof Error && (e as Error & { cause?: { code?: string; message?: string } }).cause;
    out.direct = `error ${e instanceof Error ? e.message : String(e)}${c ? ` (${c.code ?? ""} ${c.message ?? ""})` : ""}`;
  }
  const u = new URL(url);
  for (const ip of [...new Set([await gateway(), "172.17.0.1"].filter(Boolean) as string[])]) {
    const r = await askHost<{ items?: unknown[] }>(u, ip);
    out[`via ${ip}`] = r === undefined ? `failed: ${lastHostError}` : r === null ? "404" : `ok, ${r.items?.length ?? 0} items`;
  }
  return out;
}
