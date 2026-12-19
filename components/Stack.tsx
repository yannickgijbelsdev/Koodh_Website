import type { Lang } from "@/lib/i18n";

const tx = {
  h: { en: "What we build with", nl: "Waarmee we bouwen" },
  lead: {
    en: "Every app we make has the same four layers. A request travels from the screen to the backend, and the answer comes straight back.",
    nl: "Elke app die we maken heeft dezelfde vier lagen. Een vraag reist van het scherm naar de backend, en het antwoord komt meteen terug.",
  },
};

const layers = [
  { role: { en: "Frontend", nl: "Frontend" }, tools: ["Next.js"], text: { en: "Fast pages that search engines can read in full.", nl: "Snelle pagina’s die zoekmachines volledig kunnen lezen." } },
  { role: { en: "APIs", nl: "API’s" }, tools: ["Clara API", "Clara Campaigns", "Clara Frames"], text: { en: "Site, newsletters and live graphics share one Clara.", nl: "Site, nieuwsbrieven en livegraphics delen één Clara." } },
  { role: { en: "Backend", nl: "Backend" }, tools: ["Python"], text: { en: "Your data, accounts and links to other software.", nl: "Je gegevens, accounts en koppelingen met andere software." } },
  { role: { en: "AI", nl: "AI" }, tools: ["Claude", "MCP"], text: { en: "Claude looks things up and prepares work in Microsoft 365 and Clara.", nl: "Claude zoekt op en bereidt werk voor in Microsoft 365 en Clara." } },
];

/** The four layers of a Koodh app as a flow: cards joined by wires with requests and answers moving along them. */
export default function Stack({ lang }: { lang: Lang }) {
  return (
    <section className="stack-sec">
      <div className="wrap">
        <div className="stack-head"><h2>{tx.h[lang]}</h2><p>{tx.lead[lang]}</p></div>
        <ol className="flow" data-in>
          {layers.map((l, n) => (
            <li key={l.role.en} style={{ ["--n" as string]: n }}>
              {n > 0 && <span className="wire" aria-hidden="true"><i /><i /></span>}
              <div className="layer">
                <p className="role"><span>{String(n + 1).padStart(2, "0")}</span>{l.role[lang]}</p>
                <ul className="tools">{l.tools.map((t) => <li key={t}>{t}</li>)}</ul>
                <p className="what">{l.text[lang]}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
