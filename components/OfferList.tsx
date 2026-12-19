import Link from "next/link";
import ClaraLogo, { claraWord } from "./ClaraLogo";
import { href, type Lang } from "@/lib/i18n";
import type { Page } from "@/lib/site";
import { PFrom, PName, PTitle } from "./PageBits";

/** Plain list: name, one sentence, starting price. */
export default function OfferList({ items, dir, lang }: { items: Page[]; dir: "clara" | "services"; lang: Lang }) {
  return (
    <ul className="olist">
      {items.map((p) => (
        <li key={p.slug} data-in className={p.bizOnly ? "biz-only-li" : undefined}><Link href={href(lang, `/${dir}/${p.slug}`)}><h3>{dir === "clara" ? <ClaraLogo product={claraWord(p.slug)} /> : <PName p={p} lang={lang} />}</h3><p><PTitle p={p} lang={lang} /></p><span><PFrom p={p} lang={lang} /></span></Link></li>
      ))}
    </ul>
  );
}
