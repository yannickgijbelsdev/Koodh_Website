import { photos } from "@/lib/photos";
import type { Metadata } from "next";
import Link from "next/link";
import ClaraLogo, { claraWord } from "@/components/ClaraLogo";
import { href } from "@/lib/i18n";
import PageBg from "@/components/PageBg";
import { Includes, PriceExtras } from "@/components/Prices";
import CalcButton from "@/components/CalcButton";
import { ModeSwitch } from "@/components/Mode";
import { Dual } from "@/components/Dual";
import { PName } from "@/components/PageBits";
import { UnitText } from "@/components/Prices";
import Sla from "@/components/Sla";
import Split from "@/components/Split";
import { getLang, meta, type LangProps } from "@/lib/page";
import { products, services } from "@/lib/site";
import { billed, money, monthly, unit } from "@/lib/prices";
import { ui } from "@/lib/ui";

const tx = {
  h: { en: "What everything costs", nl: "Wat alles kost" },
  lead: { en: "These are the prices we invoice. Subscriptions are shown per month and invoiced per quarter. Need something else? You get a fixed quote before we start.", nl: "Dit zijn de prijzen die we factureren. Abonnementen tonen we per maand, we factureren ze per kwartaal. Iets anders nodig? Dan krijg je een vaste offerte voordat we beginnen." },
  seoText: { en: "All prices for Clara, websites, hosting, Microsoft 365, e-mail signatures and Claude by Koodh.", nl: "Alle prijzen voor Clara, websites, hosting, Microsoft 365, e-mailhandtekeningen en Claude van Koodh." },
  ask: { en: "Ask a question", nl: "Stel een vraag" },
};
export async function generateMetadata({ params }: LangProps): Promise<Metadata> { return meta(await getLang(params), "/pricing", ui.pricing, tx.seoText); }

export default async function Pricing({ params }: LangProps) {
  const lang = await getLang(params);
  const groups = [{ h: "Clara", dir: "clara", items: products }, { h: ui.services[lang], dir: "services", items: services }];
  return (
    <>
      <section className="hero"><PageBg src={photos.code} /><div className="wrap hero-plain"><Split as="h1" now text={tx.h[lang]} /><p className="lead">{tx.lead[lang]}</p><div className="hero-btns"><CalcButton lang={lang} /><ModeSwitch lang={lang} /></div></div></section>
      {groups.map((g) => (
        <section className="wrap split" key={g.dir}>
          <div><Split text={g.h} /><ModeSwitch lang={lang} className="mode-side" /></div>
          <ul className="plist">
            {g.items.map((p) => (
              <li key={p.slug} data-in>
                <h3><Link href={href(lang, `/${g.dir}/${p.slug}`)}>{g.dir === "clara" ? <ClaraLogo product={claraWord(p.slug)} /> : <PName p={p} lang={lang} />}</Link></h3>
                <div>
                  {p.bizOnly && <p className="priv-only"><span className="priv-line">{p.bizOnly[lang]}</span></p>}<ul className={p.bizOnly ? "prow biz-only-li" : "prow"}>{p.offers.map((o) => <li key={o.name.en} className={o.bizOnly ? "biz-only-li" : undefined}><span>{o.name[lang]}<em><Dual biz={o.note[lang]} priv={o.notePriv?.[lang]} /></em>{o.includes && <Includes items={o.includes} lang={lang} />}</span><b>{o.from && (lang === "nl" ? "Vanaf " : "From ")}{o.quote ? (lang === "nl" ? "Prijs op maat" : "Tailored price") : <>{money(monthly(o).amount, lang)} <small><UnitText u={monthly(o).unit} lang={lang} /></small>{billed(o, lang) && <i>{billed(o, lang)}</i>}</>}</b></li>)}</ul>
                  {p.extras && !p.bizOnly && <PriceExtras offers={p.extras} lang={lang} title={p.extrasTitle} />}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Sla lang={lang} />
      <section className="wrap end"><Link className="btn" href={href(lang, "/contact")}>{tx.ask[lang]}</Link></section>
    </>
  );
}
