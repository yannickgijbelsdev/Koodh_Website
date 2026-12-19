import type { Metadata } from "next";
import LegalDoc from "@/components/LegalDoc";
import { getLang, meta, type LangProps } from "@/lib/page";
import { terms, termsUpdated } from "@/lib/terms";

const tx = {
  title: { en: "General terms and conditions", nl: "Algemene voorwaarden" },
  seoText: { en: "The general terms and conditions of Koodh for websites, Clara, hosting, support and licences.", nl: "De algemene voorwaarden van Koodh voor websites, Clara, hosting, support en licenties." },
};

export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/terms", tx.title, tx.seoText); }

export default async function Terms({ params }: LangProps) {
  return <LegalDoc lang={await getLang(params)} title={tx.title} updated={termsUpdated} doc={terms} />;
}
