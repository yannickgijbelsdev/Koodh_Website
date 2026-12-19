import { photos } from "@/lib/photos";
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import PageBg from "@/components/PageBg";
import Split from "@/components/Split";
import { getLang, meta, type LangProps } from "@/lib/page";
import { site } from "@/lib/site";
import { ui } from "@/lib/ui";

const tx = {
  h: { en: "Tell us what you need", nl: "Vertel ons wat je nodig hebt" },
  lead: { en: "A few sentences is enough. We’ll reply by e-mail.", nl: "Een paar zinnen is genoeg. We antwoorden je per mail." },
  or: { en: "Or send a mail", nl: "Of stuur een mail" },
  pay: { en: "Questions about an invoice", nl: "Vragen over een factuur" },
};
export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/contact", ui.contact, tx.lead); }

export default async function Contact({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <section className="hero"><PageBg src={photos.desk} /><div className="wrap hero-plain"><Split as="h1" now text={tx.h[lang]} /><p className="lead">{tx.lead[lang]}</p></div></section>
      <section className="wrap split">
        <dl className="addr"><dt>{tx.or[lang]}</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd><dt>{tx.pay[lang]}</dt><dd><a href={`mailto:${site.paymentsEmail}`}>{site.paymentsEmail}</a></dd></dl>
        <ContactForm lang={lang} />
      </section>
    </>
  );
}
