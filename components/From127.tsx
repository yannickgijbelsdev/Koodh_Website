import Icon from "./Icon";
import Split from "./Split";
import type { Lang } from "@/lib/i18n";

const tx = {
  short: { en: "This tool comes from 127, Koodh’s own website with free online tools.", nl: "Deze tool komt van 127, de website van Koodh met gratis online tools." },
  h: { en: "What is 127?", nl: "Wat is 127?" },
  p1: {
    en: "127 is a website made by Koodh, with free tools for everyday jobs. You can edit a PDF, shrink a photo, make a QR code or check a domain name.",
    nl: "127 is een website van Koodh met gratis tools voor dagelijkse klussen. Je bewerkt er een pdf, verkleint een foto, maakt een QR-code of controleert een domeinnaam.",
  },
  p2: {
    en: "The website test and the security scan are two of those tools. You can use them here on koodh.com, but 127 does the checking. That is why the address you fill in goes to 127.be.",
    nl: "De websitetest en de beveiligingsscan zijn twee van die tools. Je gebruikt ze hier op koodh.com, maar 127 doet de controle. Daarom gaat het adres dat je invult naar 127.be.",
  },
  a: { en: "See all tools on 127.be", nl: "Bekijk alle tools op 127.be" },
};
const home = { en: "https://127.be/en/", nl: "https://127.be/" };

/** One line for under the title of a tool that runs on 127.be. */
export function From127Line({ lang }: { lang: Lang }) {
  return <p className="from127-line">{tx.short[lang]}</p>;
}

/** What 127 is, and why the tool runs there. */
export default function From127({ lang }: { lang: Lang }) {
  return (
    <section className="wrap split" data-testid="from-127">
      <Split text={tx.h[lang]} />
      <div className="from127" data-in>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/img/127.svg" alt="127" height={40} />
        <p>{tx.p1[lang]}</p>
        <p>{tx.p2[lang]}</p>
        <a className="btn" href={home[lang]}>{tx.a[lang]}<span className="btn-ic"><Icon name="arrow" /></span></a>
      </div>
    </section>
  );
}
