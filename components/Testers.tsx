import Link from "next/link";
import { Dual } from "./Dual";
import Icon from "./Icon";
import { href, type Lang } from "@/lib/i18n";

const testers = {
  test: {
    path: "/website-test",
    icon: "screen",
    h: { en: "Test your website", nl: "Test je website" },
    biz: { en: "See how fast your company’s website opens, what customers run into and what Google can’t find.", nl: "Zie hoe snel je bedrijfswebsite opent, waar klanten op vastlopen en wat Google niet vindt." },
    priv: { en: "See how fast your website opens, what goes wrong on a phone and what Google can’t find.", nl: "Zie hoe snel je website opent, wat er misgaat op een gsm en wat Google niet vindt." },
    a: { en: "Start the test", nl: "Start de test" },
  },
  scan: {
    path: "/security-scan",
    icon: "globe",
    h: { en: "Scan your website for leaks", nl: "Scan je website op lekken" },
    biz: { en: "Check whether files, passwords or customer data are open to anyone, and how to close them.", nl: "Kijk of bestanden, wachtwoorden of klantgegevens voor iedereen openstaan, en hoe je dat dichtzet." },
    priv: { en: "Check whether something on your website is open that shouldn’t be, and how to close it.", nl: "Kijk of er op je website iets openstaat dat niet mag, en hoe je dat dichtzet." },
    a: { en: "Start the scan", nl: "Start de scan" },
  },
};

/** The free website test and security scan as cards; `only` shows one of them. */
export default function Testers({ lang, only }: { lang: Lang; only?: keyof typeof testers }) {
  const list = only ? [testers[only]] : [testers.test, testers.scan];
  return (
    <section className="wrap testers" data-testid="testers">
      <ul>
        {list.map((t) => (
          <li key={t.path} data-in>
            <Icon name={t.icon} />
            <h2>{t.h[lang]}</h2>
            <p><Dual biz={t.biz[lang]} priv={t.priv[lang]} /> {lang === "nl" ? "Gratis en zonder account." : "Free, no account needed."}</p>
            <Link className="btn" href={href(lang, t.path)}>{t.a[lang]}<span className="btn-ic"><Icon name="arrow" /></span></Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
