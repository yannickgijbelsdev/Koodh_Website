import { photos } from "@/lib/photos";
import type { Metadata } from "next";
import OfferList from "@/components/OfferList";
import PageBg from "@/components/PageBg";
import CalcButton from "@/components/CalcButton";
import Split from "@/components/Split";
import { getLang, meta, type LangProps } from "@/lib/page";
import { services } from "@/lib/site";
import { ui } from "@/lib/ui";

const tx = {
  h: { en: "Set up securely. Built to keep going.", nl: "Veilig ingericht. Gebouwd om door te gaan." },
  lead: { en: "We set everything up with security and continuity first: backups, two-step sign-in, and monitoring. After that we maintain it, so it stays that way.", nl: "We richten alles in met veiligheid en continuïteit voorop: back-ups, aanmelden in twee stappen en monitoring. Daarna onderhouden wij het, zodat het zo blijft." },
  seoText: { en: "Websites, Microsoft 365, e-mail signatures and Claude for businesses in the Netherlands and Belgium.", nl: "Websites, Microsoft 365, e-mailhandtekeningen en Claude voor bedrijven in Nederland en België." },
};
export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/services", ui.services, tx.seoText); }

export default async function Services({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <section className="hero"><PageBg src={photos.home} /><div className="wrap hero-plain"><Split as="h1" now text={tx.h[lang]} /><p className="lead">{tx.lead[lang]}</p><CalcButton lang={lang} /></div></section>
      <section className="wrap split"><h2>{ui.services[lang]}</h2><OfferList items={services} dir="services" lang={lang} /></section>
    </>
  );
}
