import BigLogo from "./BigLogo";
import Link from "next/link";
import { PName } from "./PageBits";
import { CookieBanner, CookieSettings } from "./Consent";
import ClaraLogo, { claraWord } from "./ClaraLogo";
import { href, type Lang } from "@/lib/i18n";
import { products, services, site } from "@/lib/site";
import { ui } from "@/lib/ui";

export default function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="ftr">
      <div className="wrap ftr-in">
        <div>
          <p className="ftr-tag">{site.tagline[lang]}.</p>
          <p><a href={`mailto:${site.email}`}>{site.email}</a></p>
        </div>
        <ul>{products.map((p) => <li key={p.slug}><Link href={href(lang, `/clara/${p.slug}`)}><ClaraLogo product={claraWord(p.slug)} /></Link></li>)}<li><a href={site.claraUrl}>{ui.signIn[lang]}</a></li></ul>
        <ul>{services.map((s) => <li key={s.slug}><Link href={href(lang, `/services/${s.slug}`)}><PName p={s} lang={lang} /></Link></li>)}</ul>
        <ul>
          <li><Link href={href(lang, "/work")}>{ui.work[lang]}</Link></li>
          <li><Link href={href(lang, "/pricing")}>{ui.pricing[lang]}</Link></li>
          <li><Link href={href(lang, "/website-test")}>{lang === "nl" ? "Test je website" : "Test your website"}</Link></li>
          <li><Link href={href(lang, "/security-scan")}>{lang === "nl" ? "Scan je website op lekken" : "Scan your website for leaks"}</Link></li>
          <li><Link href={href(lang, "/datacenters")}>{lang === "nl" ? "Waar staat je data bij Koodh" : "Where your data lives at Koodh"}</Link></li>
          <li><Link href={href(lang, "/nieuws")}>{ui.news[lang]}</Link></li>
          <li><a href={site.mediaGroupUrl}>Koodh Media Group</a></li>
        </ul>
      </div>
      <div className="wrap"><BigLogo /></div>
      <div className="wrap ftr-legal">
        <span>© {new Date().getFullYear()} Koodh</span><span>{site.address.street}, {site.address.postalCode} {site.address.city}*</span><span>KVK {site.kvk}</span><Link href={href(lang, "/terms")}>{lang === "nl" ? "Algemene voorwaarden" : "Terms and conditions"}</Link><Link href={href(lang, "/sla")}>SLA</Link><Link href={href(lang, "/cookies")}>{lang === "nl" ? "Cookiebeleid" : "Cookie policy"}</Link><CookieSettings lang={lang} />
      </div>
      <p className="wrap ftr-note">* {lang === "nl" ? `Op dit adres kun je niet langskomen en word je niet verder geholpen. We helpen je enkel per mail, via ${site.email}.` : `You cannot visit this address and will not be helped there. We only help you by e-mail, at ${site.email}.`}</p>
      <CookieBanner lang={lang} />
    </footer>
  );
}
