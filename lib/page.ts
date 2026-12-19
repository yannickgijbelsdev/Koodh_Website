import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { alternates, isLang, type Lang, type T } from "./i18n";

export type LangProps = { params: Promise<{ lang: string }> };

export async function getLang(params: Promise<{ lang: string }>): Promise<Lang> {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return lang;
}

/** Title, description, canonical and hreflang for one page. */
export function meta(lang: Lang, path: string, title: T | null, description: T): Metadata {
  const alt = alternates(lang, path);
  return {
    ...(title ? { title: title[lang] } : {}),
    description: description[lang],
    alternates: alt,
    openGraph: { ...(title ? { title: `${title[lang]} | Koodh` } : {}), description: description[lang], url: alt.canonical, siteName: "Koodh", locale: lang === "nl" ? "nl_NL" : "en_GB", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Koodh" }] },
  };
}
