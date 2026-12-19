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
  try {
    const res = await fetch(`${CLARA_BASE}/${path}`, {
      next: { revalidate: REVALIDATE, tags: ["clara"] },
      signal: AbortSignal.timeout(8000),
      headers: { accept: "application/json" },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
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
