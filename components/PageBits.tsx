import { Dual } from "./Dual";
import type { Lang } from "@/lib/i18n";
import { short } from "@/lib/prices";
import { startsAt, type Page } from "@/lib/site";

/** Name, title and starting price of a page, in the business and the private version. */
export const PName = ({ p, lang }: { p: Page; lang: Lang }) => <Dual biz={p.name[lang]} priv={p.priv?.name?.[lang]} />;
export const PTitle = ({ p, lang }: { p: Page; lang: Lang }) => <Dual biz={p.title[lang]} priv={p.priv?.title?.[lang]} />;

/** A private customer sees the first plan for one person, without "per user". */
export function PFrom({ p, lang }: { p: Page; lang: Lang }) {
  const biz = startsAt(p, lang);
  const own = p.offers.filter((o) => !o.bizOnly);
  const first = own[0] ?? p.offers[0];
  const u = first.unit === "userQuarter" ? "quarter" : first.unit === "userMonth" ? "month" : first.unit;
  const priv = short({ ...first, unit: u, from: own.length > 1 || first.from }, lang);
  return <Dual biz={biz} priv={priv === biz ? undefined : priv} />;
}
