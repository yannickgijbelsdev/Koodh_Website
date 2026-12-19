import type { MetadataRoute } from "next";
import { getNews } from "@/lib/clara";
import { href, langs } from "@/lib/i18n";
import { products, services, site } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["/", "/clara", ...products.map((p) => `/clara/${p.slug}`), "/services", ...services.map((s) => `/services/${s.slug}`), "/pricing", "/datacenters", "/terms", "/sla", "/cookies", "/work", "/nieuws", "/contact"];
  const abs = (l: "en" | "nl", p: string) => site.url + href(l, p);
  return [
    ...pages.flatMap((p) => langs.map((l) => ({ url: abs(l, p), alternates: { languages: { en: abs("en", p), nl: abs("nl", p) } } }))),
    ...(await getNews()).map((n) => ({ url: `${site.url}/nieuws/${n.slug}`, lastModified: n.published_at ? new Date(n.published_at) : undefined })),
  ];
}
