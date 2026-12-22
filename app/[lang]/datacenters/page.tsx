import { photos } from "@/lib/photos";
import type { Metadata } from "next";
import Link from "next/link";
import Hosting from "@/components/Hosting";
import Sla from "@/components/Sla";
import PageBg from "@/components/PageBg";
import Split from "@/components/Split";
import Testers from "@/components/Testers";
import { href } from "@/lib/i18n";
import { getLang, meta, type LangProps } from "@/lib/page";

const tx = {
  title: { en: "Where your data lives at Koodh", nl: "Waar staat je data bij Koodh" },
  h: { en: "Three places, each with its own job", nl: "Drie plekken, elk met een eigen taak" },
  lead: {
    en: "Your website, its reserve copy and your uploads each live somewhere else. Here is where, and why.",
    nl: "Je website, de reservekopie en je uploads staan elk op een andere plek. Hier lees je waar, en waarom.",
  },
  seoText: {
    en: "Koodh hosts websites on its own servers at the E-Quest data centre in Veghel, with a copy in Helchteren, Belgium, and uploads served from Hetzner in Germany.",
    nl: "Koodh host websites op eigen servers in het datacenter van E-Quest in Veghel, met een kopie in Helchteren in België en uploads vanaf Hetzner in Duitsland.",
  },
  what: { en: "What is stored here", nl: "Wat staat hier" },
  why: { en: "Why here", nl: "Waarom hier" },
  flowH: { en: "What happens if something goes wrong", nl: "Wat er gebeurt als er iets misgaat" },
  ask: { en: "Ask us about hosting", nl: "Vraag ons naar hosting" },
};

const places = [
  {
    country: { en: "Netherlands", nl: "Nederland" },
    place: "Veghel",
    where: { en: "Our own servers in the E-Quest data centre", nl: "Onze eigen servers in het datacenter van E-Quest" },
    what: { en: "Your website: pages, forms, accounts and your Clara.", nl: "Je website: pagina’s, formulieren, accounts en je Clara." },
    why: { en: "This is where your site runs every day, on hardware we own and look after ourselves.", nl: "Hier draait je site elke dag, op hardware die van ons is en die we zelf onderhouden." },
    tone: "nl",
  },
  {
    country: { en: "Belgium", nl: "België" },
    place: "Helchteren",
    where: { en: "Reserve copy", nl: "Reservekopie" },
    what: { en: "A full copy of your website, kept up to date.", nl: "Een volledige kopie van je website, steeds bijgewerkt." },
    why: { en: "If something happens in Veghel, your data is also safe in another country, and the site can run from here.", nl: "Mocht er in Veghel iets voorvallen, dan staat je data ook in een ander land, en kan je site van hieruit verder draaien." },
    tone: "be",
  },
  {
    country: { en: "Germany", nl: "Duitsland" },
    place: "Hetzner",
    where: { en: "Servers for dynamic data", nl: "Servers voor dynamische gegevens" },
    what: { en: "Uploads such as images, videos and audio.", nl: "Uploads zoals afbeeldingen, video’s en audio." },
    why: { en: "Large files load from here, so they arrive fast wherever your visitors are.", nl: "Grote bestanden laden van hieruit in, zodat ze snel binnenkomen waar je bezoekers ook zijn." },
    tone: "de",
  },
];

export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/datacenters", tx.title, tx.seoText); }

export default async function Datacenters({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <section className="hero"><PageBg src={photos.datacenter} /><div className="wrap hero-plain"><Split as="h1" now text={tx.title[lang]} /><p className="lead">{tx.lead[lang]}</p></div></section>
      <section className="wrap split">
        <Split text={tx.h[lang]} />
        <ul className="places">
          {places.map((p) => (
            <li key={p.place} className={`place pl-${p.tone}`} data-in>
              <div className="place-name"><p className="cty"><span />{p.country[lang]}</p><h3>{p.place}</h3><p className="whr">{p.where[lang]}</p></div>
              <dl>
                <div><dt>{tx.what[lang]}</dt><dd>{p.what[lang]}</dd></div>
                <div><dt>{tx.why[lang]}</dt><dd>{p.why[lang]}</dd></div>
              </dl>
            </li>
          ))}
        </ul>
      </section>
      <section className="wrap split">
        <Split text={tx.flowH[lang]} />
        <Hosting lang={lang} />
      </section>
      <Sla lang={lang} />
      <Testers lang={lang} />
      <section className="wrap end"><Link className="btn" href={href(lang, "/contact?topic=website")}>{tx.ask[lang]}</Link></section>
    </>
  );
}
