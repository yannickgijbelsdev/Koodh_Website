import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import JsonLd from "@/components/JsonLd";
import { modeScript } from "@/components/Mode";
import { href, isLang, langs } from "@/lib/i18n";
import { products, services, site } from "@/lib/site";
import { ui } from "@/lib/ui";
import { keywords, seoTitles } from "@/lib/seo";

type P = { params: Promise<{ lang: string }> };
export const generateStaticParams = () => langs.map((lang) => ({ lang }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    metadataBase: new URL(site.url),
    title: { default: `Koodh | ${seoTitles["/"][lang]}`, template: "Koodh | %s" },
    keywords: keywords[lang],
    authors: site.founders.map((name) => ({ name })),
    creator: "Koodh",
    publisher: "Koodh",
    category: "technology",
    formatDetection: { telephone: false },
    description: site.description[lang],
    applicationName: "Koodh",
    robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
    openGraph: { type: "website", siteName: "Koodh", locale: lang === "nl" ? "nl_NL" : "en_GB", images: [{ url: "/og.png", width: 1200, height: 630, alt: "Koodh" }] },
    twitter: { card: "summary_large_image" },
  };
}
export const viewport: Viewport = { themeColor: "#0d1433", width: "device-width", initialScale: 1 };

export default async function Layout({ children, params }: P & { children: React.ReactNode }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const offers = [...products.map((p) => [p, "clara"] as const), ...services.map((p) => [p, "services"] as const)];
  return (
    <html lang={lang} suppressHydrationWarning>
      <body>
        {/* Set before the first paint, so content is only hidden for a reveal when scripts run */}
        <script dangerouslySetInnerHTML={{ __html: "matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.add('js');" + modeScript }} />
        <a href="#main" className="skip">{ui.skip[lang]}</a>
        <JsonLd data={{
          "@context": "https://schema.org", "@type": ["Organization", "ProfessionalService"], "@id": `${site.url}/#org`,
          name: "Koodh", legalName: "Koodh VOF", knowsAbout: keywords[lang], knowsLanguage: ["nl", "en"], url: site.url, logo: `${site.url}/icon.png`, image: `${site.url}/og.png`,
          description: site.description[lang], address: { "@type": "PostalAddress", streetAddress: site.address.street, postalCode: site.address.postalCode, addressLocality: site.address.city, addressCountry: site.address.country }, slogan: site.tagline[lang], email: site.email,
          identifier: { "@type": "PropertyValue", propertyID: "KVK", value: site.kvk },
          founder: site.founders.map((name) => ({ "@type": "Person", name })),
          areaServed: [{ "@type": "Country", name: "Netherlands" }, { "@type": "Country", name: "Belgium" }],
          sameAs: [site.mediaGroupUrl],
          hasOfferCatalog: { "@type": "OfferCatalog", name: "Koodh", itemListElement: offers.map(([p, dir]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: p.name[lang], url: site.url + href(lang, `/${dir}/${p.slug}`) } })) },
        }} />
        <JsonLd data={{
          "@context": "https://schema.org", "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url + href(lang, "/"), name: "Koodh",
          alternateName: ["Koodh VOF", "koodh.com"], inLanguage: lang === "nl" ? "nl-NL" : "en-GB", publisher: { "@id": `${site.url}/#org` },
        }} />
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <Motion />
      </body>
    </html>
  );
}
