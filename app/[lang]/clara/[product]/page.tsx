import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OfferPage from "@/components/OfferPage";
import { getLang, meta } from "@/lib/page";
import { products } from "@/lib/site";

type Props = { params: Promise<{ lang: string; product: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ product: p.slug }));

async function find(params: Props["params"]) {
  const slug = (await params).product;
  return products.find((p) => p.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await find(params);
  return meta(await getLang(params), `/clara/${p.slug}`, p.seo, p.seoText);
}

export default async function Page({ params }: Props) {
  return <OfferPage p={await find(params)} dir="clara" lang={await getLang(params)} />;
}
