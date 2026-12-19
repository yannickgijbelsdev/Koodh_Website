import type { T } from "./i18n";

/**
 * Search titles for the main pages. They carry the words people type into Google
 * ("website laten maken", "webdesign", "hosting", "Microsoft 365") while the page itself
 * keeps its own short heading. Every title is shown as "Koodh | …".
 */
export const seoTitles: Record<string, T> = {
  "/": { nl: "Website laten maken, web apps en Microsoft 365 in Nederland en België", en: "Websites, web apps and Microsoft 365 in the Netherlands and Belgium" },
  "/services": { nl: "Diensten: website laten maken, Microsoft 365, e-mailhandtekeningen en Claude", en: "Services: websites, Microsoft 365, e-mail signatures and Claude" },
  "/pricing": { nl: "Prijzen voor een website, webshop en hosting, bereken je prijs", en: "Prices for a website, webshop and hosting, calculate your price" },
  "/clara": { nl: "Clara, CMS voor websites, radiozenders, livestreams en nieuwsbrieven", en: "Clara, CMS for websites, radio stations, livestreams and newsletters" },
  "/work": { nl: "Ons werk: websites en web apps die we bouwden", en: "Our work: websites and web apps we built" },
  "/contact": { nl: "Contact en offerte voor je website of web app", en: "Contact and a quote for your website or web app" },
  "/nieuws": { nl: "Nieuws over websites, Clara en onze klanten", en: "News about websites, Clara and our clients" },
  "/datacenters": { nl: "Webhosting in eigen datacenters in Nederland en België", en: "Web hosting in our own data centres in the Netherlands and Belgium" },
};

export const keywords: T<string[]> = {
  nl: ["website laten maken", "webdesign", "webdesigner", "webshop laten maken", "web app op maat", "software op maat", "webhosting", "hosting Nederland", "hosting België", "Microsoft 365", "Microsoft 365 migratie", "e-mailhandtekening", "Xink", "Claude", "AI koppeling", "CMS", "radio website", "Clara", "Budel", "Noord-Brabant", "Limburg", "Koodh"],
  en: ["website design", "web design", "webshop", "custom web app", "custom software", "web hosting", "hosting Netherlands", "hosting Belgium", "Microsoft 365", "Microsoft 365 migration", "e-mail signature", "Xink", "Claude", "AI integration", "CMS", "radio station website", "Clara", "Koodh"],
};
