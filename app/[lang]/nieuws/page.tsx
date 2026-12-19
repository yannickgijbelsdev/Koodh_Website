import { photos } from "@/lib/photos";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getNews, isSafeImage } from "@/lib/clara";
import { href, type Lang } from "@/lib/i18n";
import PageBg from "@/components/PageBg";
import Split from "@/components/Split";
import { getLang, meta, type LangProps } from "@/lib/page";
import { site } from "@/lib/site";
import { ui } from "@/lib/ui";

export const revalidate = 60;
const tx = {
  h: { en: "What we’ve been making", nl: "Waar we aan werkten" },
  seoText: { en: "Projects, launches and updates from Koodh.", nl: "Projecten, lanceringen en nieuws van Koodh." },
  empty: { en: "The news can’t be loaded right now. Try again in a minute, or mail", nl: "Het nieuws kan nu niet geladen worden. Probeer het over een minuut opnieuw, of mail" },
};
export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/nieuws", ui.news, tx.seoText); }

export default async function News({ params }: LangProps) {
  const lang = await getLang(params);
  const news = await getNews();
  return (
    <>
      <section className="hero"><PageBg src={photos.desk} /><div className="wrap hero-plain"><Split as="h1" now text={tx.h[lang]} /></div></section>
      <section className="wrap">
        {news.length ? (
          <ul className="news">
            {news.map((n) => (
              <li key={n.id} data-in><Link href={href(lang, `/nieuws/${n.slug}`)}>
                <span className="thumb">{isSafeImage(n.image_url) && <Image src={n.image_url} alt="" fill sizes="(max-width: 700px) 100vw, 400px" />}</span>
                <h2 lang="en">{n.title}</h2>
              </Link></li>
            ))}
          </ul>
        ) : <p className="empty">{tx.empty[lang]} <a href={`mailto:${site.email}`}>{site.email}</a>.</p>}
      </section>
    </>
  );
}
