import type { Metadata } from "next";
import LegalDoc from "@/components/LegalDoc";
import { getLang, meta, type LangProps } from "@/lib/page";
import { cookiePolicy, cookiesUpdated } from "@/lib/cookiePolicy";

const tx = {
  title: { en: "Cookie policy", nl: "Cookiebeleid" },
  seoText: { en: "Which cookies the Koodh website uses, and why: only necessary ones, and external videos after consent.", nl: "Welke cookies de website van Koodh gebruikt, en waarom: alleen noodzakelijke, en externe video’s pas na toestemming." },
};

export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/cookies", tx.title, tx.seoText); }

export default async function CookiesPage({ params }: LangProps) {
  return <LegalDoc lang={await getLang(params)} title={tx.title} updated={cookiesUpdated} doc={cookiePolicy} />;
}
