import type { MetadataRoute } from "next";
import { getNews } from "@/lib/clara";
import { href, langs } from "@/lib/i18n";
import { products, services, site } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["/", "/clara", ...products.map((p) => `/clara/${p.slug}`), "/services", ...services.map((s) => `/services/${s.slug}`), "/pricing", "/website-test", "/security-scan", "/datacenters", "/terms", "/sla", "/cookies", "/work", "/nieuws", "/contact"];
  const now = new Date();
  const abs = (l: "en" | "nl", p: string) => site.url + href(l, p);
  return [
    ...pages.flatMap((p) => langs.map((l) => ({
      url: abs(l, p), lastModified: now, changeFrequency: p === "/nieuws" ? ("daily" as const) : ("weekly" as const),
      // Dutch is the main language; the home page and the pages that sell come first.
      priority: (p === "/" ? 1 : /^\/(services|pricing|clara)/.test(p) ? 0.9 : /^\/(terms|sla|cookies)/.test(p) ? 0.3 : 0.7) * (l === "nl" ? 1 : 0.8),
      alternates: { languages: { nl: abs("nl", p), en: abs("en", p), "x-default": abs("nl", p) } },
    }))),
    ...(await getNews()).map((n) => ({ url: `${site.url}/nieuws/${n.slug}`, lastModified: n.published_at ? new Date(n.published_at) : undefined, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
