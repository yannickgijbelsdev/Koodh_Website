"use client";
import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const banners = [
  { k: "event", pick: { en: "Event", nl: "Evenement" }, text: { en: "Open day on Saturday. Come and have a look around.", nl: "Zaterdag opendeurdag. Kom gerust een kijkje nemen." } },
  { k: "job", pick: { en: "Vacancy", nl: "Vacature" }, text: { en: "We’re looking for a new colleague. Is it you?", nl: "We zoeken een nieuwe collega. Ben jij het?" } },
  { k: "offer", pick: { en: "Offer", nl: "Actie" }, text: { en: "Order before Friday and we deliver this month.", nl: "Bestel voor vrijdag en we leveren nog deze maand." } },
];
const tx = {
  h: { en: "Change the banner for everyone at once", nl: "Verander de banner voor iedereen tegelijk" },
  hi: { en: "Hi Sam, the documents are attached. Let me know if anything is missing.", nl: "Hoi Sam, de documenten zitten in de bijlage. Laat het weten als er iets ontbreekt." },
  hi2: { en: "Hi Robin, see you on Thursday at ten.", nl: "Hoi Robin, tot donderdag om tien uur." },
  r1: { en: "Sales", nl: "Verkoop" }, r2: { en: "Planning", nl: "Planning" },
};

export default function SignatureDemo({ lang }: { lang: Lang }) {
  const [k, setK] = useState("event");
  const b = banners.find((x) => x.k === k)!;
  const people = [["Noor Claes", tx.r1[lang], tx.hi[lang]], ["Jonas Maes", tx.r2[lang], tx.hi2[lang]]];
  return (
    <section className="sig" aria-labelledby="sig-h">
      <div className="wrap">
        <h2 id="sig-h">{tx.h[lang]}</h2>
        <div className="pick">{banners.map((x) => <button key={x.k} aria-pressed={x.k === k} onClick={() => setK(x.k)}>{x.pick[lang]}</button>)}</div>
        <div className="mails">
          {people.map(([n, r, t]) => (
            <div className="mail" key={n}><p>{t}</p><p className="who"><strong>{n}</strong><br />{r}</p><p key={k} className={`banner ${k}`}>{b.text[lang]}</p></div>
          ))}
        </div>
        <p className="small">{ui.example[lang]}</p>
      </div>
    </section>
  );
}
