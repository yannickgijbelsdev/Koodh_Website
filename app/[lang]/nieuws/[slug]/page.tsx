import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import Split from "@/components/Split";
import PageBg from "@/components/PageBg";
import { getArticle, getNews, isSafeImage, isSafeKey, plainText } from "@/lib/clara";
import { href } from "@/lib/i18n";
import { getLang } from "@/lib/page";
import { cleanArticleHtml } from "@/lib/sanitize";
import { EmbedGate } from "@/components/Consent";
import { site } from "@/lib/site";

export const revalidate = 60;
type Props = { params: Promise<{ lang: string; slug: string }> };
export const generateStaticParams = async () => (await getNews()).map((n) => ({ slug: n.slug }));

const tx = {
  back: { en: "More news", nl: "Meer nieuws" },
  note: { en: "", nl: "Dit artikel is in het Engels." },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await getArticle((await params).slug);
  if (!a) return { title: "404", robots: { index: false } };
  const description = a.excerpt || plainText(a.body ?? "", 158);
  // The text only exists in English, so both addresses point search engines to the English one
  const canonical = `/nieuws/${a.slug}`;
  return {
    title: a.title, description, alternates: { canonical },
    openGraph: { type: "article", title: a.title, description, url: canonical, publishedTime: a.published_at, images: isSafeImage(a.image_url) ? [{ url: a.image_url, alt: a.title }] : undefined },
    twitter: { card: "summary_large_image", title: a.title, description },
  };
}

export default async function Article({ params }: Props) {
  const lang = await getLang(params);
  const { slug } = await params;
  const a = await getArticle(slug);
  if (!a) notFound();
  if (a.slug && a.slug !== slug && isSafeKey(a.slug)) permanentRedirect(href(lang, `/nieuws/${a.slug}`));
  const caption = a.image_caption_html ? cleanArticleHtml(a.image_caption_html) : "";
  return (
    <article className="art">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "NewsArticle", headline: a.title, inLanguage: "en", datePublished: a.published_at, image: isSafeImage(a.image_url) ? [a.image_url] : undefined, mainEntityOfPage: `${site.url}/nieuws/${a.slug}`, publisher: { "@id": `${site.url}/#org` }, author: { "@type": "Organization", name: "Koodh", url: site.url } }} />
      <header className="hero"><PageBg /><div className="wrap hero-plain"><Split as="h1" now lang="en" text={a.title} />{tx.note[lang] && <p className="lead">{tx.note[lang]}</p>}</div></header>
      {isSafeImage(a.image_url) && <figure className="wrap art-fig"><Image src={a.image_url} alt="" width={1600} height={1000} priority sizes="(max-width: 1240px) 100vw, 1240px" />{caption && <figcaption dangerouslySetInnerHTML={{ __html: caption }} />}</figure>}
      <div className="art-body" lang="en" dangerouslySetInnerHTML={{ __html: cleanArticleHtml(a.body ?? "") }} />
      <EmbedGate lang={lang} />
      <p className="art-foot"><Link href={href(lang, "/nieuws")}>{tx.back[lang]}</Link></p>
    </article>
  );
}
