import { photos } from "@/lib/photos";
import Link from "next/link";
import ClaraLogo, { claraWord } from "./ClaraLogo";
import JsonLd from "./JsonLd";
import FramesDemo from "./FramesDemo";
import SignatureDemo from "./SignatureDemo";
import PageBg from "./PageBg";
import CalcButton from "./CalcButton";
import { ModeSwitch } from "./Mode";
import type { Preset } from "./PriceCalc";
import { PriceCards, PriceExtras } from "./Prices";
import { Dual } from "./Dual";
import Split from "./Split";
import StationDemo from "./StationDemo";
import Testers from "./Testers";
import { href, type Lang } from "@/lib/i18n";
import { site, type Page } from "@/lib/site";
import { ui } from "@/lib/ui";

const bg: Record<string, string> = { content: photos.code, radio: photos.radio, frames: photos.live, campaigns: photos.desk, websites: photos.code, "microsoft-365": photos.desk, "email-signatures": photos.desk, claude: photos.home };

const tx = {
  price: { en: "What it costs", nl: "Wat het kost" },
  gets: { en: "What you get", nl: "Wat je krijgt" },
  check: { en: "What we check", nl: "Wat we controleren" },
  ask: { en: "You can ask a couple of things", nl: "Wat je kunt vragen" },
  how: { en: "How do we work?", nl: "Zo verloopt het" },
};

const presets: Record<string, Preset> = {
  websites: { has: "new" },
  content: { has: "new", pkg: "pro", host: "go", clara: true },
  radio: { has: "none", adds: ["radio"] },
  frames: { has: "none", adds: ["frames"] },
  campaigns: { has: "none", adds: ["campaigns"] },
  "microsoft-365": { has: "none", m365: "std", m365Users: 5 },
  "email-signatures": { has: "none", xink: 10 },
  claude: { has: "none", claude: "team", claudeSeats: 2 },
};

/** One product or service: promise, demo, what you get, price, one button. */
export default function OfferPage({ p, dir, lang }: { p: Page; dir: "clara" | "services"; lang: Lang }) {
  const contact = href(lang, `/contact?topic=${p.topic}`);
  const gets = p.slug === "microsoft-365" ? tx.check : p.slug === "claude" ? tx.ask : tx.gets;
  const v = p.priv;
  const heading = (t: typeof p.title, l: typeof p.lead) => <><Split as="h1" now text={t[lang]} /><p className="lead">{l[lang]}</p></>;
  const intro = (<>{dir === "clara" && <ClaraLogo product={claraWord(p.slug)} className="hero-logo" />}{v?.title || v?.lead ? <Dual biz={heading(p.title, p.lead)} priv={heading(v.title ?? p.title, v.lead ?? p.lead)} /> : heading(p.title, p.lead)}</>);
  const pts = (list: typeof p.points) => <dl className="points">{list.map((x) => <div key={x.title.en} data-in><dt>{x.title[lang]}</dt><dd>{x.text[lang]}</dd></div>)}</dl>;
  const stp = (list: NonNullable<typeof p.steps>) => <ol className="steps">{list.map((s) => <li key={s.en} data-in>{s[lang]}</li>)}</ol>;
  const calcHero = <CalcButton lang={lang} className="btn btn-calc" preset={presets[p.slug]} label={lang === "nl" ? "Bereken je prijs" : "Work out your price"} />;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: p.name[lang], description: p.seoText[lang], url: site.url + href(lang, `/${dir}/${p.slug}`), provider: { "@id": `${site.url}/#org` }, areaServed: ["Netherlands", "Belgium"] }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Koodh", item: site.url + href(lang, "/") },
        { "@type": "ListItem", position: 2, name: dir === "clara" ? "Clara" : ui.services[lang], item: site.url + href(lang, `/${dir}`) },
        { "@type": "ListItem", position: 3, name: p.name[lang], item: site.url + href(lang, `/${dir}/${p.slug}`) },
      ] }} />
      <section className="hero">
        {p.demo === "station" ? <StationDemo lang={lang}>{intro}</StationDemo> : <><PageBg src={bg[p.slug]} /><div className="wrap hero-plain">{intro}<div className="hero-btns"><Link className="btn" href={contact}>{p.cta[lang]}</Link>{p.bizOnly ? <span className="biz-only">{calcHero}</span> : calcHero}{p.slug === "websites" && <Link className="btn btn-calc" href={href(lang, "/website-test")}>{lang === "nl" ? "Test je website" : "Test your website"}</Link>}</div></div></>}
      </section>
      {p.demo === "frames" && <FramesDemo lang={lang} />}
      {p.demo === "signature" && <SignatureDemo lang={lang} />}
      <section className="wrap split">
        <Split text={gets[lang]} />
        {v?.points ? <Dual biz={pts(p.points)} priv={pts(v.points)} /> : pts(p.points)}
      </section>
      {p.steps && <section className="wrap split"><Split text={tx.how[lang]} />{v?.steps ? <Dual biz={stp(p.steps)} priv={stp(v.steps)} /> : stp(p.steps)}</section>}
      {p.slug === "websites" && <Testers lang={lang} />}
      {p.slug === "claude" && <Testers lang={lang} only="scan" />}
      <section className="cost">
        <div className="wrap">
          <div className="mode-bar"><Split text={tx.price[lang]} /><ModeSwitch lang={lang} /></div>
          {p.bizOnly && <div className="priv-only"><div className="priv-note"><p>{p.bizOnly[lang]}</p></div></div>}
          <div className={p.bizOnly ? "biz-only" : undefined}>
          <PriceCards offers={p.offers} lang={lang} />
          {p.extras && <PriceExtras offers={p.extras} lang={lang} title={p.extrasTitle} />}
          <div className="cost-end">
            <Link className="btn" href={contact}>{p.cta[lang]}</Link>
            <CalcButton lang={lang} className="btn btn-calc" preset={presets[p.slug]} />
          </div>
          </div>
        </div>
      </section>
    </>
  );
}
