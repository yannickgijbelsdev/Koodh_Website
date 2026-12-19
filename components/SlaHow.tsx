"use client";
import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { money, prices as p } from "@/lib/prices";
import { sla } from "@/lib/sla";

type Case = { key: string; tab: { en: string; nl: string }; what: { en: string; nl: string }; steps: { en: string; nl: string }[] };

const cases: Case[] = [
  {
    key: "site",
    tab: { en: "Your website", nl: "Je website" },
    what: { en: "Your site is offline, slow or shows an error.", nl: "Je site is offline, traag of toont een foutmelding." },
    steps: [
      { en: `Our monitoring sees it, or you mail ${sla.email}.`, nl: `Onze monitoring ziet het, of je mailt naar ${sla.email}.` },
      { en: "If the site is down, Belgium takes over with the reserve copy, so visitors can still reach you.", nl: "Ligt je site plat, dan neemt België het over met de reservekopie, zodat bezoekers je blijven vinden." },
      { en: `We are on it ${sla.incident.en}.`, nl: `We zijn er ${sla.incident.nl} mee bezig.` },
      { en: "We fix the cause, and your site runs from Veghel again.", nl: "We lossen de oorzaak op, en je site draait weer vanuit Veghel." },
    ],
  },
  {
    key: "m365",
    tab: { en: "Microsoft 365", nl: "Microsoft 365" },
    what: { en: "Mail does not arrive, signing in fails or Teams stops working.", nl: "Mail komt niet aan, aanmelden lukt niet of Teams werkt niet meer." },
    steps: [
      { en: `Mail ${sla.email} with what goes wrong. If your own mail is down, use another address or your phone.`, nl: `Mail naar ${sla.email} wat er misloopt. Werkt je eigen mail niet, gebruik dan een ander adres of je telefoon.` },
      { en: "We first check whether the problem is at Microsoft itself or in your own setup.", nl: "We kijken eerst of het probleem bij Microsoft zelf ligt of in jullie eigen omgeving." },
      { en: "We work on it remotely: settings, licences, sign-in and mail delivery.", nl: "We werken op afstand: instellingen, licenties, aanmelden en mailbezorging." },
      { en: "If it is at Microsoft, we keep you posted until it is solved.", nl: "Ligt het bij Microsoft, dan houden we je op de hoogte tot het opgelost is." },
    ],
  },
  {
    key: "sig",
    tab: { en: "E-mail signatures", nl: "Mailhandtekeningen" },
    what: { en: "Signatures are missing, show old details or the wrong banner.", nl: "Handtekeningen ontbreken, tonen oude gegevens of de verkeerde banner." },
    steps: [
      { en: `Mail ${sla.email} which mailboxes are affected.`, nl: `Mail naar ${sla.email} bij welke mailboxen het misgaat.` },
      { en: "We check the link between Xink and your Microsoft 365.", nl: "We controleren de koppeling tussen Xink en jullie Microsoft 365." },
      { en: "We correct the signature or banner in one place.", nl: "We passen de handtekening of banner op één plek aan." },
      { en: "It is right again for every colleague at once.", nl: "Ze klopt weer voor elke collega tegelijk." },
    ],
  },
];

const tx = {
  note: {
    en: `You pay for the hours we put in, at ${money(p.remoteHour, "en")} per hour. If we can’t fix it, you pay nothing.`,
    nl: `Je betaalt de uren die we erin steken, aan ${money(p.remoteHour, "nl")} per uur. Krijgen we het niet opgelost, dan betaal je niets.`,
  },
};

/** What we do during an outage, per kind of service. */
export default function SlaHow({ lang, title }: { lang: Lang; title: string }) {
  const [on, setOn] = useState(cases[0].key);
  const c = cases.find((x) => x.key === on)!;
  return (
    <div className="sla-how">
      <h3>{title}</h3>
      <div className="infra-tabs" role="tablist">
        {cases.map((x) => <button key={x.key} type="button" role="tab" aria-selected={x.key === on} aria-pressed={x.key === on} onClick={() => setOn(x.key)}>{x.tab[lang]}</button>)}
      </div>
      <p className="sla-what">{c.what[lang]}</p>
      <ol className="sla-steps" key={c.key}>{c.steps.map((s) => <li key={s.en}>{s[lang]}</li>)}</ol>
      <p className="sla-extra">{tx.note[lang]}</p>
    </div>
  );
}
