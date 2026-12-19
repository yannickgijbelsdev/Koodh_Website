import type { Lang } from "@/lib/i18n";
import { money, prices as p } from "@/lib/prices";
import { sla } from "@/lib/sla";
import SlaHow from "./SlaHow";

const tx = {
  h: { en: "Our SLA: you only pay for what gets fixed", nl: "Onze SLA: je betaalt alleen als het opgelost is" },
  lead: {
    en: "You pay for the time we put in, at one fixed hourly rate. If we can’t fix it, you pay nothing.",
    nl: "Je betaalt voor de tijd die we erin steken, aan één vaste prijs per uur. Krijgen we het niet opgelost, dan betaal je niets.",
  },
  rate: { en: "Fixed rate", nl: "Vaste prijs" },
  perHour: { en: "per hour", nl: "per uur" },
  unsolved: { en: "Not fixed", nl: "Niet opgelost" },
  incident: { en: "Response to an outage", nl: "Reactie bij een storing" },
  question: { en: "Answer to a question", nl: "Antwoord op een vraag" },
  billH: { en: "How we bill", nl: "Zo rekenen we af" },
  bill: [
    { en: `You mail ${sla.email} with what goes wrong.`, nl: `Je mailt naar ${sla.email} wat er misloopt.` },
    { en: "We get to work and keep track of the time we spend.", nl: "We gaan aan de slag en houden de tijd bij die we erin steken." },
    { en: `Fixed? You get an invoice for those hours at ${money(p.remoteHour, "en")} per hour.`, nl: `Opgelost? Dan krijg je een factuur voor die uren, aan ${money(p.remoteHour, "nl")} per uur.` },
    { en: "Not fixed? Then you pay nothing for it.", nl: "Niet opgelost? Dan betaal je er niets voor." },
  ],
  incl: { en: "Koodh Plus includes the website support contract for the first year, Koodh Signature for 3 years. Both also at the weekend.", nl: "Bij Koodh Plus zit het supportcontract website het eerste jaar erbij, bij Koodh Signature drie jaar. Bij allebei ook in het weekend." },
  howH: { en: "What we do when something breaks", nl: "Wat we doen bij een storing" },
  mail: { en: "Support by e-mail", nl: "Support via mail" },
};

/** Our SLA: a fixed hourly rate, nothing to pay if it isn't fixed, response times, and what we do per service. */
export default function Sla({ lang }: { lang: Lang }) {
  return (
    <section className="sla" id="sla">
      <div className="wrap">
        <div className="sla-head"><h2>{tx.h[lang]}</h2><p>{tx.lead[lang]}</p></div>
        <dl className="sla-stats">
          <div data-in><dt>{tx.rate[lang]}</dt><dd>{money(p.remoteHour, lang)} <small>{tx.perHour[lang]}</small></dd></div>
          <div data-in className="zero"><dt>{tx.unsolved[lang]}</dt><dd>{money(0, lang)}</dd></div>
          <div data-in><dt>{tx.incident[lang]}</dt><dd>{sla.incident[lang]}</dd></div>
          <div data-in><dt>{tx.question[lang]}</dt><dd>{sla.question[lang]}</dd></div>
        </dl>
        <div className="sla-grid">
          <div>
            <h3>{tx.billH[lang]}</h3>
            <ol className="sla-steps">{tx.bill.map((s) => <li key={s.en}>{s[lang]}</li>)}</ol>
            <p className="sla-incl">{tx.incl[lang]}</p>
            <p className="sla-extra"><span>{tx.mail[lang]}:</span> <a href={`mailto:${sla.email}`}>{sla.email}</a></p>
          </div>
          <SlaHow lang={lang} title={tx.howH[lang]} />
        </div>
      </div>
    </section>
  );
}
