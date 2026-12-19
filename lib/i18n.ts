/** English lives at /, Dutch at /nl. The visitor picks; the choice is simply the address. */
export const langs = ["en", "nl"] as const;
export type Lang = (typeof langs)[number];
export const isLang = (v: string): v is Lang => (langs as readonly string[]).includes(v);

/** A text in both languages. TypeScript refuses a text that misses one. */
export type T = { en: string; nl: string };

export const href = (lang: Lang, path = "/") => (lang === "en" ? path : path === "/" ? "/nl" : path.startsWith("/#") ? `/nl${path.slice(1)}` : `/nl${path}`);

/** Canonical and hreflang addresses for one page. */
export const alternates = (lang: Lang, path: string) => ({
  canonical: href(lang, path),
  languages: { en: href("en", path), nl: href("nl", path), "x-default": href("en", path) },
});
