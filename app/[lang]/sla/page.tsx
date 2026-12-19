import type { Metadata } from "next";
import LegalDoc from "@/components/LegalDoc";
import { getLang, meta, type LangProps } from "@/lib/page";
import { slaPolicy, slaUpdated } from "@/lib/slaPolicy";

const tx = {
  title: { en: "Service level agreement (SLA)", nl: "Service level agreement (SLA)" },
  seoText: { en: "Koodh’s SLA: how to report an outage, response times, what we do and what it costs.", nl: "De SLA van Koodh: hoe je een storing meldt, reactietijden, wat we doen en wat het kost." },
};

export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/sla", tx.title, tx.seoText); }

export default async function SlaPage({ params }: LangProps) {
  return <LegalDoc lang={await getLang(params)} title={tx.title} updated={slaUpdated} doc={slaPolicy} />;
}
