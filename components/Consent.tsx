"use client";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { href, type Lang } from "@/lib/i18n";

/**
 * Cookie consent. The site itself only uses necessary storage; "all" also allows
 * external content (YouTube and Vimeo videos in news items). The choice is kept for 12 months.
 */
export type Consent = "necessary" | "all" | null;
const KEY = "koodh-consent";
const YEAR = 365 * 24 * 3600 * 1000;

export function readConsent(): Consent {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "null") as { v: Consent; at: number } | null;
    if (!v || Date.now() - v.at > YEAR) return null;
    return v.v;
  } catch { return null; }
}
export function setConsent(v: Exclude<Consent, null>) {
  try { localStorage.setItem(KEY, JSON.stringify({ v, at: Date.now() })); } catch {}
  dispatchEvent(new Event("koodh-consent"));
}
const listen = (cb: () => void) => { addEventListener("koodh-consent", cb); addEventListener("storage", cb); return () => { removeEventListener("koodh-consent", cb); removeEventListener("storage", cb); }; };
export const useConsent = () => useSyncExternalStore(listen, readConsent, () => "necessary" as Consent);

const tx = {
  h: { en: "Cookies", nl: "Cookies" },
  p: {
    en: "We only use what the site needs to work, such as your choice between private and business. No tracking, no ads. Videos from YouTube or Vimeo in our news only load if you allow it, because they place their own cookies.",
    nl: "We gebruiken alleen wat de site nodig heeft om te werken, zoals je keuze tussen particulier en bedrijf. Geen tracking, geen advertenties. Video’s van YouTube of Vimeo in ons nieuws laden pas als je dat toestaat, want die plaatsen eigen cookies.",
  },
  necessary: { en: "Only necessary", nl: "Alleen noodzakelijk" },
  all: { en: "Allow all", nl: "Alles toestaan" },
  policy: { en: "Cookie policy", nl: "Cookiebeleid" },
  settings: { en: "Cookie settings", nl: "Cookie-instellingen" },
  video: { en: "This video comes from {h}, which places its own cookies.", nl: "Deze video komt van {h}, dat eigen cookies plaatst." },
  show: { en: "Show video", nl: "Video tonen" },
};

/** The banner: shown until a choice is made, and again via "Cookie settings". */
export function CookieBanner({ lang }: { lang: Lang }) {
  const consent = useConsent();
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setReady(true);
    const o = () => setOpen(true);
    addEventListener("koodh-cookie-settings", o);
    return () => removeEventListener("koodh-cookie-settings", o);
  }, []);
  if (!ready || (consent && !open)) return null;
  const pick = (v: Exclude<Consent, null>) => { setConsent(v); setOpen(false); };
  return (
    <div className="cookie" role="dialog" aria-label={tx.h[lang]} aria-live="polite">
      <p className="cookie-h">{tx.h[lang]}</p>
      <p>{tx.p[lang]} <Link href={href(lang, "/cookies")}>{tx.policy[lang]}</Link></p>
      <div className="cookie-btns">
        <button type="button" className="btn btn-small" onClick={() => pick("necessary")}>{tx.necessary[lang]}</button>
        <button type="button" className="btn btn-small" onClick={() => pick("all")}>{tx.all[lang]}</button>
      </div>
    </div>
  );
}

/** Footer link that opens the banner again. */
export function CookieSettings({ lang }: { lang: Lang }) {
  return <button type="button" className="linkish" onClick={() => dispatchEvent(new Event("koodh-cookie-settings"))}>{tx.settings[lang]}</button>;
}

/** In a news item: videos only load with consent; otherwise a short note with a button. */
export function EmbedGate({ lang }: { lang: Lang }) {
  const consent = useConsent();
  useEffect(() => {
    document.querySelectorAll<HTMLIFrameElement>(".art-body iframe[data-src]").forEach((f) => {
      const src = f.dataset.src!;
      // Only https players from the allowed hosts are ever loaded
      if (!/^https:\/\/(www\.youtube-nocookie\.com|www\.youtube\.com|player\.vimeo\.com)\//.test(src)) { f.remove(); return; }
      const note = f.previousElementSibling?.classList.contains("embed-note") ? f.previousElementSibling as HTMLElement : null;
      if (consent === "all") {
        if (f.getAttribute("src") !== src) f.setAttribute("src", src);
        f.hidden = false; note?.remove();
        return;
      }
      f.hidden = true;
      if (note) return;
      const host = /vimeo/.test(src) ? "Vimeo" : "YouTube";
      const n = document.createElement("div");
      n.className = "embed-note";
      const p = document.createElement("p"); p.textContent = tx.video[lang].replace("{h}", host);
      const b = document.createElement("button"); b.type = "button"; b.className = "btn btn-small"; b.textContent = tx.show[lang];
      b.onclick = () => setConsent("all");
      n.append(p, b); f.before(n);
    });
  }, [consent, lang]);
  return null;
}
