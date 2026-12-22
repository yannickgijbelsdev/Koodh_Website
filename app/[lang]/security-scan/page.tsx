import type { Metadata } from "next";
import { Dual } from "@/components/Dual";
import From127, { From127Line } from "@/components/From127";
import JsonLd from "@/components/JsonLd";
import PageBg from "@/components/PageBg";
import SecurityScan from "@/components/SecurityScan";
import Split from "@/components/Split";
import Testers from "@/components/Testers";
import { href } from "@/lib/i18n";
import { getLang, meta, type LangProps } from "@/lib/page";
import { site } from "@/lib/site";

const tx = {
  title: { en: "Scan your website for leaks", nl: "Scan je website op lekken" },
  h: { en: "How secure is your website?", nl: "Hoe veilig is je website?" },
  lead: {
    en: "Fill in your address. You see what is open that should be closed, and how to solve it.",
    nl: "Vul je adres in. Je ziet wat openstaat en dicht hoort te zijn, en hoe je het oplost.",
  },
  leadBiz: {
    en: "Fill in the address of your business website. You see what puts your customer data at risk, and how to solve it.",
    nl: "Vul het adres van je bedrijfswebsite in. Je ziet wat je klantgegevens in gevaar brengt en hoe je het oplost.",
  },
  seoText: {
    en: "Scan your website for free for security problems: open files, leaked keys, backups, open ports and outdated scripts.",
    nl: "Scan je website gratis op beveiligingsproblemen: openstaande bestanden, gelekte sleutels, back-ups, open poorten en verouderde scripts.",
  },
  what: { en: "What we look for", nl: "Waar we naar zoeken" },
};
const points = [
  { title: { en: "Connection and settings", nl: "Verbinding en instellingen" }, text: { en: "Your certificate, old encryption, cookies and the settings that protect visitors.", nl: "Je certificaat, oude versleuteling, cookies en de instellingen die bezoekers beschermen." } },
  { title: { en: "Outdated scripts", nl: "Verouderde scripts" }, text: { en: "Libraries on your page with known security problems.", nl: "Bibliotheken op je pagina met bekende beveiligingsproblemen." } },
  { title: { en: "Open files and leaked keys", nl: "Openstaande bestanden en gelekte sleutels" }, text: { en: "Passwords, backups, source code and admin pages that everyone can open. Only in the full scan of your own website.", nl: "Wachtwoorden, back-ups, broncode en beheerpagina’s die iedereen kan openen. Alleen in de volledige scan van je eigen website." } },
  { title: { en: "Open ports", nl: "Open poorten" }, text: { en: "Databases and remote access that can be reached from the internet. Only in the full scan, with the code as a file.", nl: "Databases en beheer op afstand die vanaf het internet bereikbaar zijn. Alleen in de volledige scan, met de code als bestand." } },
  { title: { en: "Safe to run", nl: "Veilig om te doen" }, text: { en: "The scan only reads. It guesses no passwords and changes nothing. We do not keep the address or the result.", nl: "De scan leest alleen. Hij raadt geen wachtwoorden en verandert niets. We bewaren het adres en het resultaat niet." } },
];

export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/security-scan", tx.title, tx.seoText); }

export default async function Page({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: tx.title[lang], description: tx.seoText[lang], url: site.url + href(lang, "/security-scan"), applicationCategory: "SecurityApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, provider: { "@id": `${site.url}/#org` } }} />
      <SecurityScan lang={lang} photo={<PageBg />}>
        <Split as="h1" now text={tx.h[lang]} />
        <p className="lead"><Dual biz={tx.leadBiz[lang]} priv={tx.lead[lang]} /></p>
        <From127Line lang={lang} />
      </SecurityScan>
      <section className="wrap split">
        <Split text={tx.what[lang]} />
        <dl className="points">{points.map((p) => <div key={p.title.en} data-in><dt>{p.title[lang]}</dt><dd>{p.text[lang]}</dd></div>)}</dl>
      </section>
      <From127 lang={lang} />
      <Testers lang={lang} only="test" />
    </>
  );
}
