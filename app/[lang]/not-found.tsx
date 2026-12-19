"use client";
import Link from "next/link";
import PageBg from "@/components/PageBg";
import { usePathname } from "next/navigation";
import { href, type Lang } from "@/lib/i18n";

const tx = {
  h: { en: "This page doesn’t exist", nl: "Deze pagina bestaat niet" },
  p: { en: "The link may be old or mistyped.", nl: "De link is misschien verouderd of verkeerd getypt." },
  go: { en: "Go to the homepage", nl: "Naar de homepage" },
};
export default function NotFound() {
  const lang: Lang = /^\/en(\/|$)/.test(usePathname()) ? "en" : "nl";
  return <section className="hero hero-tall"><PageBg /><div className="wrap hero-plain"><h1>{tx.h[lang]}</h1><p className="lead">{tx.p[lang]}</p><Link className="btn" href={href(lang)}>{tx.go[lang]}</Link></div></section>;
}
