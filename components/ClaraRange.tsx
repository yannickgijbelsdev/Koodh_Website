import Link from "next/link";
import ClaraLogo, { claraWord } from "./ClaraLogo";
import { href, type Lang } from "@/lib/i18n";
import { billed, money, monthly, unit } from "@/lib/prices";
import { claras } from "@/lib/site";

/** All Claras in one row: you take the ones you need. */
export default function ClaraRange({ lang }: { lang: Lang }) {
  return (
    <ul className="crange">
      {claras.map((c) => (
        <li key={c.name} data-in>
          <Link href={href(lang, c.page ? `/clara/${c.page}` : "/pricing")}>
            <h3><ClaraLogo product={claraWord(c.name)} /></h3>
            <p>{c.text[lang]}</p>
            <span className="cr-price">{money(monthly({ amount: c.amount, unit: "quarter" }).amount, lang)} <small>{unit("month", lang)}</small><i>{billed({ amount: c.amount, unit: "quarter" }, lang)}</i></span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
