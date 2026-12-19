/** Dutch lives at / (the default), English at /en. The visitor picks; the choice is simply the address. */
export const langs = ["en", "nl"] as const;
export type Lang = (typeof langs)[number];
export const isLang = (v: string): v is Lang => (langs as readonly string[]).includes(v);

/** A text in both languages. TypeScript refuses a text that misses one. */
export type T<V = string> = { en: V; nl: V };

export const href = (lang: Lang, path = "/") => (lang === "nl" ? path : path === "/" ? "/en" : path.startsWith("/#") ? `/en${path.slice(1)}` : `/en${path}`);

/** Canonical and hreflang addresses for one page. */
export const alternates = (lang: Lang, path: string) => ({
  canonical: href(lang, path),
  languages: { en: href("en", path), nl: href("nl", path), "x-default": href("nl", path) },
});
