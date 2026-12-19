import { photos } from "@/lib/photos";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { href } from "@/lib/i18n";
import PageBg from "@/components/PageBg";
import Split from "@/components/Split";
import { getLang, meta, type LangProps } from "@/lib/page";
import { cases } from "@/lib/site";
import { ui } from "@/lib/ui";

const tx = {
  h: { en: "Sites people use every day", nl: "Sites die mensen elke dag gebruiken" },
  lead: { en: "A radio station, two seasonal worlds, a designer and a city event.", nl: "Een radiozender, twee seizoenswerelden, een ontwerper en een stadsevenement." },
  seoText: { en: "Websites Koodh made for GRK, Studio Wonderland, DBNT.studio and Sinterklaas Genk.", nl: "Websites die Koodh maakte voor GRK, Studio Wonderland, DBNT.studio en Sinterklaas Genk." },
  cta: { en: "Tell us about your project", nl: "Vertel ons over je project" },
};
export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/work", ui.work, tx.seoText); }

export default async function Work({ params }: LangProps) {
  const lang = await getLang(params);
  return (
    <>
      <section className="hero"><PageBg src={photos.code} /><div className="wrap hero-plain"><Split as="h1" now text={tx.h[lang]} /><p className="lead">{tx.lead[lang]}</p></div></section>
      <div className="cases">
        {cases.map((c) => (
          <article className="case wrap" id={c.slug} key={c.slug}>
            <div className="case-img" data-in data-p="view"><Image src={c.image} alt={c.alt[lang]} fill sizes="(max-width: 900px) 100vw, 760px" /></div>
            <div>
              <Split text={c.name} /><p className="case-made">{c.made[lang]}</p><p>{c.text[lang]}</p>
              <p className="links"><Link href={href(lang, `/nieuws/${c.article}`)}>{ui.readStory[lang]}</Link>{c.url && <a href={c.url}>{ui.visit[lang]}</a>}</p>
            </div>
          </article>
        ))}
      </div>
      <section className="wrap end"><Link className="btn" href={href(lang, "/contact?topic=website")}>{tx.cta[lang]}</Link></section>
    </>
  );
}
