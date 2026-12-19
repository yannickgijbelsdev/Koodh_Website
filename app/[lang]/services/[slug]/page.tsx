import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OfferPage from "@/components/OfferPage";
import { getLang, meta } from "@/lib/page";
import { services } from "@/lib/site";

type Props = { params: Promise<{ lang: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => services.map((p) => ({ slug: p.slug }));

async function find(params: Props["params"]) {
  const slug = (await params).slug;
  return services.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  return meta(await getLang(params), `/services/${p.slug}`, p.seo, p.seoText);
}

export default async function Page({ params }: Props) {
  return <OfferPage p={await find(params)} dir="services" lang={await getLang(params)} />;
}
