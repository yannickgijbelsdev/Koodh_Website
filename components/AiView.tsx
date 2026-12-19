import Link from "next/link";
import Icon from "./Icon";
import { href, type Lang } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const tx = {
  h: { en: "AI is a tool. We use it where it makes your site safer and your day easier", nl: "AI is gereedschap. We zetten het in waar het je site veiliger en je dag makkelijker maakt" },
  lead: {
    en: "We don’t put AI on everything. We use it where it clearly helps: finding weak spots before someone else does, building sites that AI can read, and connections you can use from your phone.",
    nl: "We plakken geen AI op alles. We gebruiken het waar het echt helpt: zwakke plekken vinden voor iemand anders dat doet, sites bouwen die AI goed kan lezen, en koppelingen die je ook vanaf je telefoon gebruikt.",
  },
  more: { en: "Claude at Koodh", nl: "Claude bij Koodh" },
  you: { en: "You", nl: "Jij" },
  ask: { en: "Put the news about Saturday’s opening on the site as a draft", nl: "Zet het nieuws over de opening van zaterdag als concept op de site" },
  done: { en: "Done. The draft is in Clara Content, ready for you to check.", nl: "Klaar. Het concept staat in Clara Content, klaar om na te kijken." },
  via: { en: "via the Clara connector", nl: "via de Clara-koppeling" },
};

const points = [
  {
    icon: "screen",
    h: { en: "Penetration testing", nl: "Pentesten" },
    p: { en: "We use AI to search your website or app for weak spots, so we can close them before anyone misuses them.", nl: "We laten AI je website of app afzoeken naar zwakke plekken, zodat we ze dichten voor iemand ze misbruikt." },
  },
  {
    icon: "globe",
    h: { en: "Built AI-ready", nl: "AI-ready gebouwd" },
    p: { en: "Clear structure and structured data, so AI assistants and search engines understand your site. With Clara, Claude can also change it for you.", nl: "Een heldere opbouw en gestructureerde gegevens, zodat AI-assistenten en zoekmachines je site begrijpen. Met Clara kan Claude hem ook voor je aanpassen." },
  },
  {
    icon: "cloud",
    h: { en: "Well-secured MCP connectors", nl: "Goed beveiligde MCP-koppelingen" },
    p: { en: "We connect Claude to Microsoft 365 and Clara only, with connectors that reach only what they need, sign in with your own account and are simple to use.", nl: "We koppelen Claude alleen aan Microsoft 365 en Clara, met koppelingen die alleen aan wat nodig is kunnen, aanmelden met je eigen account en eenvoudig te gebruiken zijn." },
  },
  {
    icon: "phone",
    h: { en: "On the go", nl: "Onderweg" },
    p: { en: "Away from your PC? With the Claude app on your phone you change your site through Clara or look something up in Microsoft 365.", nl: "Even niet achter je pc? Met de Claude-app op je telefoon pas je via Clara je site aan of zoek je iets op in Microsoft 365." },
  },
];

/** What we think about AI and what we use it for, with a small example of a request from a phone. */
export default function AiView({ lang }: { lang: Lang }) {
  return (
    <section className="wrap ai">
      <div className="ai-copy">
        <h2>{tx.h[lang]}</h2>
        <p className="lead">{tx.lead[lang]}</p>
        <ul className="ai-points">
          {points.map((x) => (
            <li key={x.h.en} data-in><Icon name={x.icon} /><div><h3>{x.h[lang]}</h3><p>{x.p[lang]}</p></div></li>
          ))}
        </ul>
        <Link className="btn" href={href(lang, "/services/claude")}>{tx.more[lang]}<span className="btn-ic"><Icon name="arrow" /></span></Link>
      </div>
      <figure className="ai-phone" data-in>
        <div className="ai-screen">
          <p className="ai-msg me"><b>{tx.you[lang]}</b>{tx.ask[lang]}</p>
          <p className="ai-tool"><Icon name="spark" />{tx.via[lang]}</p>
          <p className="ai-msg">{tx.done[lang]}</p>
        </div>
        <figcaption className="small">{ui.example[lang]}</figcaption>
      </figure>
    </section>
  );
}
