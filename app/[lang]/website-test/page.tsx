import type { Metadata } from "next";
import { Dual } from "@/components/Dual";
import From127, { From127Line } from "@/components/From127";
import JsonLd from "@/components/JsonLd";
import PageBg from "@/components/PageBg";
import Split from "@/components/Split";
import Testers from "@/components/Testers";
import WebsiteTest from "@/components/WebsiteTest";
import { href } from "@/lib/i18n";
import { getLang, meta, type LangProps } from "@/lib/page";
import { site } from "@/lib/site";

const tx = {
  title: { en: "Test your website", nl: "Test je website" },
  h: { en: "How good is your website?", nl: "Hoe goed is je website?" },
  lead: {
    en: "Fill in your address. You get a score out of 100, and see what to improve first.",
    nl: "Vul je adres in. Je krijgt een score op 100 en ziet wat je het best eerst verbetert.",
  },
  leadBiz: {
    en: "Fill in the address of your business website. You get a score out of 100, and see what costs you visitors.",
    nl: "Vul het adres van je bedrijfswebsite in. Je krijgt een score op 100 en ziet wat je bezoekers kost.",
  },
  seoText: {
    en: "Test your website for free on speed, findability, security and mobile use. You get a score out of 100 and see what to improve.",
    nl: "Test je website gratis op snelheid, vindbaarheid, beveiliging en mobiel gebruik. Je krijgt een score op 100 en ziet wat beter kan.",
  },
  what: { en: "What we test", nl: "Wat we testen" },
};
const points = [
  { title: { en: "Speed", nl: "Snelheid" }, text: { en: "How fast your server answers, how large the page is and which files slow it down. Counts for 40 of the 100 points.", nl: "Hoe snel je server antwoordt, hoe groot de pagina is en welke bestanden haar vertragen. Telt voor 40 van de 100 punten." } },
  { title: { en: "Findability", nl: "Vindbaarheid" }, text: { en: "What Google gets to see: title, description, headings, text and sitemap.", nl: "Wat Google te zien krijgt: titel, omschrijving, koppen, tekst en sitemap." } },
  { title: { en: "Security", nl: "Beveiliging" }, text: { en: "Your certificate, the step from http to https, and the settings that protect visitors.", nl: "Je certificaat, de stap van http naar https en de instellingen die bezoekers beschermen." } },
  { title: { en: "Mobile and accessible", nl: "Mobiel en toegankelijk" }, text: { en: "Whether your page works on a phone, and for people who use a screen reader.", nl: "Of je pagina werkt op een telefoon en voor mensen die een schermlezer gebruiken." } },
];

export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/website-test", tx.title, tx.seoText); }

export default async function Page({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: tx.title[lang], description: tx.seoText[lang], url: site.url + href(lang, "/website-test"), applicationCategory: "BusinessApplication", operatingSystem: "Any (web browser)", offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" }, provider: { "@id": `${site.url}/#org` } }} />
      <WebsiteTest lang={lang} photo={<PageBg />}>
        <Split as="h1" now text={tx.h[lang]} />
        <p className="lead"><Dual biz={tx.leadBiz[lang]} priv={tx.lead[lang]} /></p>
        <From127Line lang={lang} />
      </WebsiteTest>
      <section className="wrap split">
        <Split text={tx.what[lang]} />
        <dl className="points">{points.map((p) => <div key={p.title.en} data-in><dt>{p.title[lang]}</dt><dd>{p.text[lang]}</dd></div>)}</dl>
      </section>
      <From127 lang={lang} />
      <Testers lang={lang} only="scan" />
    </>
  );
}
