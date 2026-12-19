"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { ModeSwitch } from "./Mode";
import { href, type Lang } from "@/lib/i18n";
import { ui } from "@/lib/ui";

/** Same page in the other language. Plain links, because the language of the whole document changes. */
const bare = (path: string) => path.replace(/^\/(nl|en)(?=\/|$)/, "") || "/";

export function LangSwitch({ lang }: { lang: Lang }) {
  const path = bare(usePathname());
  return (
    <div className="lang" role="group" aria-label={ui.langLabel[lang]}>
      <a href={href("en", path)} hrefLang="en" lang="en" aria-label="English" aria-current={lang === "en" ? "true" : undefined}>EN</a>
      <a href={href("nl", path)} hrefLang="nl" lang="nl" aria-label="Nederlands" aria-current={lang === "nl" ? "true" : undefined}>NL</a>
    </div>
  );
}

export default function Header({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const here = bare(path);
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, []);
  const nav = [
    { to: "/clara", label: "Clara" },
    { to: "/services", label: ui.services[lang] },
    { to: "/work", label: ui.work[lang] },
    { to: "/pricing", label: ui.pricing[lang] },
    { to: "/nieuws", label: ui.news[lang] },
  ];
  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Link href={href(lang)} className="hdr-logo" aria-label={ui.home[lang]}><Logo /><span className="hdr-biz" aria-hidden="true">Business</span></Link>
        <button className="hdr-menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? ui.close[lang] : ui.menu[lang]}</button>
        <nav id="nav" className={open ? "hdr-nav is-open" : "hdr-nav"} aria-label={ui.menu[lang]}>
          {nav.map((n) => <Link key={n.to} href={href(lang, n.to)} aria-current={here.startsWith(n.to) ? "page" : undefined}>{n.label}</Link>)}
          <ModeSwitch lang={lang} note={false} className="mode-hdr" />
          <Link href={href(lang, "/contact")} className="btn btn-small">{ui.contact[lang]}</Link>
        </nav>
        <LangSwitch lang={lang} />
      </div>
    </header>
  );
}
