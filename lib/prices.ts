import type { Lang, T } from "./i18n";

/**
 * Every price on the site, in euros. Based on the product list in Odoo
 * (koodh.odoo.com, Sales → Products), with the December 2026 price review. Change a number here when it changes in
 * Odoo and it changes on every page, in both languages.
 */
export const prices = {
  // Clara add-ins, invoiced per quarter
  claraRadio: 75,
  claraContent: 45,
  claraFrames: 30,
  claraCampaigns: 30,
  claraMonitor: 12,
  // Websites, one-off
  siteNonProfit: 350,
  siteOne: 850,
  siteBusiness: 1950,
  sitePlus: 3500,
  siteAllIn: 5500,
  sitePage: 50,
  siteFeature: 100,
  siteLanguage: 395,
  siteShop: 1500,
  siteHour: 75,
  // Hosting and domains
  hostingBasic: 45,
  hostingStandard: 75,
  hostingPerformance: 180,
  supportWebsite: 180,
  monitoring: 12,
  domainBe: 15,
  migration: 150,
  // Microsoft 365, per user per quarter
  m365Basic: 20.03,
  m365Standard: 40.03,
  m365Premium: 62.9,
  remoteHour: 70,
  // Xink e-mail signatures, per quarter
  xink10: 45,
  xinkExtra: 4.5,
  // Claude, per user per quarter
  claudePro: 58.08,
  claudeTeam: 72.6,
  claudeTeamPremium: 363,
  claudeMax: 290.4,
  customHour: 85,
};

export type Unit = "once" | "hour" | "quarter" | "userQuarter" | "year" | "month" | "userMonth";

const units: Record<Unit, T> = {
  once: { en: "one-off", nl: "eenmalig" },
  hour: { en: "per hour", nl: "per uur" },
  quarter: { en: "per quarter", nl: "per kwartaal" },
  userQuarter: { en: "per user, per quarter", nl: "per gebruiker, per kwartaal" },
  year: { en: "per year", nl: "per jaar" },
  month: { en: "per month", nl: "per maand" },
  userMonth: { en: "per user, per month", nl: "per gebruiker, per maand" },
};

/** "€ 1.450" / "€1,450", with cents only when there are cents. */
export function money(amount: number, lang: Lang) {
  const cents = Math.round(amount * 100) % 100 !== 0;
  const n = new Intl.NumberFormat(lang === "nl" ? "nl-BE" : "en-GB", { minimumFractionDigits: cents ? 2 : 0, maximumFractionDigits: 2 }).format(amount);
  return lang === "nl" ? `€\u00a0${n}` : `€${n}`;
}

export const unit = (u: Unit, lang: Lang) => units[u][lang];

type Priced = { amount: number; unit: Unit; from?: boolean };

/** Quarterly prices shown per month (we still invoice per quarter). Other units stay as they are. */
export function monthly(o: Priced): Priced {
  if (o.unit === "quarter") return { ...o, amount: Math.round((o.amount / 3) * 100) / 100, unit: "month" };
  if (o.unit === "userQuarter") return { ...o, amount: Math.round((o.amount / 3) * 100) / 100, unit: "userMonth" };
  return o;
}

/** "€ 75 per kwartaal" for a quarterly price, else nothing: the line under a monthly price. */
export function billed(o: Priced, lang: Lang) {
  if (o.unit !== "quarter" && o.unit !== "userQuarter") return "";
  return lang === "nl" ? `${money(o.amount, "nl")} per kwartaal gefactureerd` : `${money(o.amount, "en")} billed per quarter`;
}

/** "Vanaf € 25 per maand", for short places such as cards. */
export function short(o: Priced, lang: Lang) {
  const m = monthly(o);
  const from = o.from ? (lang === "nl" ? "Vanaf " : "From ") : "";
  return `${from}${money(m.amount, lang)} ${unit(m.unit, lang)}`;
}
