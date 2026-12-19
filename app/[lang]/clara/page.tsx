import { photos } from "@/lib/photos";
import type { Metadata } from "next";
import ClaraRange from "@/components/ClaraRange";
import OfferList from "@/components/OfferList";
import PageBg from "@/components/PageBg";
import CalcButton from "@/components/CalcButton";
import Split from "@/components/Split";
import { getLang, meta, type LangProps } from "@/lib/page";
import { products, site } from "@/lib/site";
import { ui } from "@/lib/ui";

const tx = {
  h: { en: "Clara is an all-in-one solution for managing your website.", nl: "Clara is een all-in-one oplossing voor het beheer van je website." },
  lead: { en: "Manage your website with it, run your radio or broadcast, and send newsletters and campaigns. There are several Claras, and you only take the ones you need.", nl: "Je beheert er je website mee, je stuurt er je radio of broadcast mee aan en je verstuurt er nieuwsbrieven en campagnes mee. Er zijn verschillende Clara’s, en je neemt alleen wat je nodig hebt." },
  all: { en: "Every Clara", nl: "Alle Clara’s" },
  pick: { en: "Pick your Clara", nl: "Kies je Clara" },
  seo: { en: "Clara, manage your website, broadcast and newsletters", nl: "Clara, beheer je website, uitzending en nieuwsbrieven" },
  seoText: { en: "Clara by Koodh: manage your website, run radio and broadcast, put graphics on a livestream and send newsletters and campaigns.", nl: "Clara van Koodh: beheer je website, stuur radio en broadcast aan, zet graphics op een livestream en verstuur nieuwsbrieven en campagnes." },
};
export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/clara", tx.seo, tx.seoText); }

export default async function Clara({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <section className="hero"><PageBg src={photos.live} /><div className="wrap hero-plain"><Split as="h1" now text={tx.h[lang]} /><p className="lead">{tx.lead[lang]}</p><CalcButton lang={lang} preset={{ has: "new", pkg: "pro", host: "go", clara: true, adds: ["radio"] }} /></div></section>
      <section className="wrap split"><div><h2>{tx.pick[lang]}</h2><p className="aside"><a href={site.claraUrl}>{ui.signIn[lang]}</a></p></div><OfferList items={products} dir="clara" lang={lang} /></section>
      <section className="wrap split"><h2>{tx.all[lang]}</h2><ClaraRange lang={lang} /></section>
    </>
  );
}
