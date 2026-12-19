"use client";
import { photos } from "@/lib/photos";
import Link from "next/link";
import { useEffect, useState } from "react";
import PageBg from "./PageBg";
import { href, type Lang } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const items = [
  { at: "16:00", en: "News and weather", nl: "Nieuws en weer" },
  { at: "16:04", en: "Opening record", nl: "Openingsplaat" },
  { at: "16:08", en: "Welcome, what’s coming up", nl: "Welkom, wat komt er straks" },
  { at: "16:11", en: "Interview with the fair’s organiser", nl: "Interview met de organisator van de kermis" },
  { at: "16:20", en: "Ad break", nl: "Reclameblok" },
  { at: "16:23", en: "Listener request", nl: "Verzoekplaat" },
];
const tx = {
  label: { en: "Type your station’s name", nl: "Typ de naam van je zender" },
  ph: { en: "Your station", nl: "Jouw zender" },
  cta: { en: "See Clara with your own station", nl: "Bekijk Clara met je eigen zender" },
  site: { en: "Your website", nl: "Je website" },
  show: { en: "The Afternoon Show", nl: "De Middagshow" },
  now: { en: "On air now", nl: "Nu op antenne" },
  news: { en: "The fair returns to the market square this weekend", nl: "De kermis staat dit weekend weer op de markt" },
  run: { en: "Your rundown", nl: "Je draaiboek" },
  next: { en: "Next item", nl: "Volgend item" },
  pause: { en: "Pause", nl: "Pauze" },
  play: { en: "Play", nl: "Afspelen" },
  guest: { en: "Live in the studio", nl: "Live in de studio" },
};

/** Type a name and the same hour of radio appears on your website, in your rundown and on screen. */
export default function StationDemo({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const [name, setName] = useState("");
  const [i, setI] = useState(1);
  const [run, setRun] = useState(false);
  const shown = name.trim() ? name : tx.ph[lang];
  const query = name.trim() ? `?topic=radio&station=${encodeURIComponent(name.trim())}` : "?topic=radio";

  useEffect(() => { if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setRun(true); }, []);
  useEffect(() => {
    if (!run) return;
    const t = setTimeout(() => setI((n) => (n + 1) % items.length), 3400);
    return () => clearTimeout(t);
  }, [run, i]);

  return (
    <>
      <PageBg src={photos.radio} />
      <div className="wrap hero-in">
        <div className="hero-text">
          {children}
          <div className="try">
            <label htmlFor="station">{tx.label[lang]}</label>
            <input id="station" value={name} onChange={(e) => setName(e.target.value)} placeholder={tx.ph[lang]} maxLength={28} autoComplete="off" />
            <Link className="btn" href={href(lang, `/contact${query}`)}>{tx.cta[lang]}</Link>
          </div>
        </div>
        <div className="stage" data-tilt>
          <div className="demo">
            <section className="d-site" aria-label={tx.site[lang]}>
              <p className="d-name" aria-label={shown}>{[...shown].map((c, n) => <span aria-hidden="true" key={`${n}${c}`} className="ch">{c === " " ? "\u00a0" : c}</span>)}</p>
              <div className="d-air">
                <p><span className="dot" aria-hidden="true" />{tx.now[lang]}<span className={run ? "eq on" : "eq"} aria-hidden="true"><i /><i /><i /><i /><i /></span></p>
                <p className="d-show">{tx.show[lang]}</p>
                <p key={i} className="d-now">{items[i][lang]}</p>
              </div>
              <p className="d-news">{tx.news[lang]}</p>
            </section>
            <section className="d-run" aria-label={tx.run[lang]}>
              <div className="d-head"><h2>{tx.run[lang]}</h2>
                <div><button onClick={() => setRun(!run)}>{run ? tx.pause[lang] : tx.play[lang]}</button><button onClick={() => setI((i + 1) % items.length)}>{tx.next[lang]}</button></div>
              </div>
              <ol style={{ ["--at" as string]: i }}>
                <li className={run ? "bar run" : "bar"} key={`bar${run}`} aria-hidden="true"><i key={i} /></li>
                {items.map((x, n) => <li key={x.at} className={n < i ? "past" : n === i ? "now" : undefined} aria-current={n === i ? "step" : undefined}><time>{x.at}</time>{x[lang]}</li>)}
              </ol>
            </section>
            <div className="d-third" aria-hidden="true"><strong>{shown}</strong><span>{tx.guest[lang]}</span></div>
          </div>
          <p className="d-note">{ui.example[lang]}</p>
        </div>
      </div>
    </>
  );
}
