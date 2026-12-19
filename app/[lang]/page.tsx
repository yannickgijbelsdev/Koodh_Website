import { photos } from "@/lib/photos";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CalcButton from "@/components/CalcButton";
import ClaraRange from "@/components/ClaraRange";
import ClaraLogo, { claraWord } from "@/components/ClaraLogo";
import ContactForm from "@/components/ContactForm";
import { ModeSwitch } from "@/components/Mode";
import { combos } from "@/lib/combos";
import { Dual } from "@/components/Dual";
import { PFrom, PName, PTitle } from "@/components/PageBits";
import Stack from "@/components/Stack";
import AiView from "@/components/AiView";
import Hosting from "@/components/Hosting";
import Icon from "@/components/Icon";
import Split from "@/components/Split";
import { href } from "@/lib/i18n";
import { getNews, isSafeImage } from "@/lib/clara";
import { getLang, meta, type LangProps } from "@/lib/page";
import { cases, products, services, site, startsAt } from "@/lib/site";
import { ui } from "@/lib/ui";

export const revalidate = 60;

const tx = {
  newsH: { en: "Latest news", nl: "Laatste nieuws" },
  allNews: { en: "All news", nl: "Al het nieuws" },
  kickerB: { en: "Websites, web apps and our own software, for businesses.", nl: "Websites, web apps en eigen software, voor bedrijven." },
  kickerP: { en: "Websites, web apps and our own software, for private clients.", nl: "Websites, web apps en eigen software, voor particulieren." },
  hB: { en: "Just that little bit less work.", nl: "Net dat tikkeltje minder werken." },
  leadB: { en: "We help your business move forward digitally.", nl: "We helpen je bedrijf digitaal verder." },
  hP: { en: "For you, personally.", nl: "Voor jou, persoonlijk." },
  leadP: { en: "We support you where needed, to make your everyday life a little easier. Your own website included.", nl: "We ondersteunen je waar nodig, om je dagelijkse leven wat gemakkelijker te maken. Ook met je eigen website." },
  offer: { en: "What do you offer?", nl: "Wat bieden jullie aan?" },
  forget: { en: "One Clara for your website, your broadcast and your newsletters", nl: "Eén Clara voor je website, je uitzending en je nieuwsbrieven" },
  forgetP: { en: "Manage your website with Clara. Radio stations and broadcasters plan their shows and rundowns in it, and you send newsletters and campaigns from the same place. You take only the Claras you need.", nl: "Met Clara beheer je je website. Radiozenders en broadcasters plannen er hun programma’s en draaiboeken in, en je verstuurt er nieuwsbrieven en campagnes mee. Je neemt alleen de Clara’s die je nodig hebt." },
  range: { en: "The Claras", nl: "De verschillende Clara’s" },
  servH: { en: "Mail, signatures and AI for your team", nl: "Mail, handtekeningen en AI voor je team" },
  servHp: { en: "Mail and AI, set up for you", nl: "Mail en AI, voor jou ingericht" },
  srvH: { en: "Your site runs in Europe, and loads fast everywhere", nl: "Je site draait in Europa, en laadt overal snel" },
  srvP: { en: "Your site runs on our own servers in the Netherlands, with a reserve copy in Belgium. Images, videos and audio load from servers in Germany, so they arrive fast anywhere in the world. If something breaks, we fix it.", nl: "Je site draait op onze eigen servers in Nederland, met een reservekopie in België. Afbeeldingen, video’s en audio laden in vanuit servers in Duitsland, zodat ze overal ter wereld snel binnenkomen. Gaat er iets mis, dan lossen wij het op." },
  srvA: { en: "Where your data lives at Koodh", nl: "Waar staat je data bij Koodh" },
  work: { en: "Sites people use every day", nl: "Sites die mensen elke dag gebruiken" },
  allWork: { en: "All work", nl: "Al ons werk" },
  ovL: { en: "What we do", nl: "Wat we doen" },
  tWeb: { en: "Websites and web apps", nl: "Websites en web apps" },
  tWebP: { en: "What we made, what we build with and where it runs.", nl: "Wat we maakten, waarmee we bouwen en waar het draait." },
  tWebA: { en: "Website packages", nl: "Websitepakketten" },
  tClara: { en: "Clara", nl: "Clara" },
  tClaraP: { en: "Our own web app to manage all your websites at Koodh.", nl: "Onze eigen web app waarmee je al je websites binnen Koodh beheert." },
  tClaraA: { en: "All about Clara", nl: "Alles over Clara" },
  tDay: { en: "Your workday", nl: "Je werkdag" },
  tDayP: { en: "Mail, signatures and AI for your team, set up and managed by us.", nl: "Mail, handtekeningen en AI voor je team, door ons ingericht en beheerd." },
  tDayHp: { en: "Your daily way of working, but just for you", nl: "Je dagelijkse manier van werken, maar dan enkel voor jou" },
  tDayPp: { en: "Your mail and Claude, set up and managed by us.", nl: "Je mail en Claude, door ons ingericht en beheerd." },
  tDayA: { en: "All services", nl: "Alle diensten" },
  tAi: { en: "AI at Koodh", nl: "AI bij Koodh" },
  tAiP: { en: "Pen testing, AI-ready sites and secure connections you can use from your phone.", nl: "Pentesten, AI-ready sites en veilige koppelingen die je ook vanaf je telefoon gebruikt." },
  tAll: { en: "All together", nl: "Alles samen" },
  tAllP: { en: "Pick a combination and see straight away what it costs and what you get with it.", nl: "Kies een combinatie en zie meteen wat ze kost en wat je erbij krijgt." },
  calcThis: { en: "Work out this combination", nl: "Bereken deze combinatie" },
  calcOwn: { en: "Put together your own", nl: "Stel zelf samen" },
  tell: { en: "Tell us what you need", nl: "Vertel ons wat je nodig hebt" },
  pages: [{ en: "Home page", nl: "Homepagina" }, { en: "News: new opening hours", nl: "Nieuws: nieuwe openingsuren" }, { en: "About us", nl: "Over ons" }, { en: "Job opening", nl: "Vacature" }],
  states: [{ en: "Live", nl: "Live" }, { en: "Live", nl: "Live" }, { en: "Draft", nl: "Concept" }, { en: "Monday", nl: "Maandag" }],
  guest: { en: "Your guest", nl: "Jouw gast" }, role: { en: "Live from your event", nl: "Live vanaf je evenement" },
  mailH: { en: "News from this month", nl: "Nieuws van deze maand" }, mailP: { en: "Our new shop opens on Saturday", nl: "Onze nieuwe winkel opent zaterdag" },
  to: { en: "To 1,240 subscribers", nl: "Naar 1.240 abonnees" },
};
const topics: { id: string; icon: string; h: { en: string; nl: string }; p: { en: string; nl: string }; pp?: { en: string; nl: string }; hp?: { en: string; nl: string } }[] = [
  { id: "websites", icon: "globe", h: { en: "Websites and web apps", nl: "Websites en web apps" }, p: { en: "Designed for you, built by us and running on our own servers.", nl: "Ontworpen voor jou, gebouwd door ons en draaiend op onze eigen servers." } },
  { id: "clara", icon: "screen", h: { en: "Clara", nl: "Clara" }, p: { en: "Manage your site, your broadcast and your newsletters yourself.", nl: "Beheer zelf je site, je uitzending en je nieuwsbrieven." } },
  { id: "werkdag", icon: "cloud", h: { en: "Your workday", nl: "Je werkdag" }, hp: { en: "Your daily way of working", nl: "Je dagelijkse manier van werken" }, p: { en: "Microsoft 365, e-mail signatures and Claude, set up and managed.", nl: "Microsoft 365, mailhandtekeningen en Claude, ingericht en beheerd." }, pp: { en: "Microsoft 365 and Claude, set up and managed.", nl: "Microsoft 365 en Claude, ingericht en beheerd." } },
  { id: "ai", icon: "chat", h: { en: "AI at Koodh", nl: "AI bij Koodh" }, p: { en: "What we think of AI and what we use it for.", nl: "Wat we van AI vinden en waarvoor we het gebruiken." } },
  { id: "samen", icon: "spark", h: { en: "All together", nl: "Alles samen" }, p: { en: "Combinations that work together, and what they cost you.", nl: "Combinaties die samenwerken, en wat ze je kosten." } },
];
const icons: Record<string, string> = { websites: "globe", "microsoft-365": "cloud", "email-signatures": "sign", claude: "spark" };

export async function generateMetadata({ params }: LangProps): Promise<Metadata> {
  return meta(await getLang(params), "/", null, site.description);
}

export default async function Home({ params }: LangProps) {
  const lang = await getLang(params);
  const news = await getNews();
  const pick = (slug: string) => products.find((x) => x.slug === slug)!;
  const [content, frames, campaigns] = [pick("content"), pick("frames"), pick("campaigns")];
  return (
    <>
      <section className="frame hero-home">
        <Image src={photos.header} alt="" fill priority sizes="100vw" quality={92} className="bg" />
        <div className="hero-pattern" aria-hidden="true" />
        <div className="hero-copy">
          <Dual
            biz={<><p className="kicker">{tx.kickerB[lang]}</p><Split as="h1" now text={tx.hB[lang]} /><p className="hero-lead">{tx.leadB[lang]}</p></>}
            priv={<><p className="kicker">{tx.kickerP[lang]}</p><Split as="h1" now text={tx.hP[lang]} /><p className="hero-lead">{tx.leadP[lang]}</p></>}
          />
          <div className="hero-btns"><CalcButton lang={lang} className="btn btn-light" label={tx.offer[lang]} preset={{ has: "none", clara: false, ask: true }} /><ModeSwitch lang={lang} className="mode-hero" /></div>
        </div>
      </section>

      <nav className="wrap overview" aria-label={tx.ovL[lang]}>
        <ul>
          {topics.map((t) => <li key={t.id} data-in><a href={`${href(lang)}#${t.id}`}><Icon name={t.icon} /><h3><Dual biz={t.h[lang]} priv={t.hp?.[lang]} /></h3><p><Dual biz={t.p[lang]} priv={t.pp?.[lang]} /></p></a></li>)}
        </ul>
      </nav>

      <header className="wrap topic" id="websites">
        <h2>{tx.tWeb[lang]}</h2><p>{tx.tWebP[lang]}</p><Link className="topic-a" href={href(lang, "/services/websites")}>{tx.tWebA[lang]}<Icon name="arrow" /></Link>
      </header>
      <section className="wrap work">
        <div className="work-h"><Split text={tx.work[lang]} /><Link href={href(lang, "/work")}>{tx.allWork[lang]}</Link></div>
        <ul className="rail">
          {cases.map((c) => (
            <li key={c.slug} data-in><Link href={href(lang, "/work") + `#${c.slug}`}>
              <div className="rail-img"><Image src={c.image} alt={c.alt[lang]} fill sizes="(max-width: 520px) 100vw, (max-width: 1000px) 50vw, 320px" /></div>
              <h3>{c.name}</h3><p>{c.made[lang]}</p>
            </Link></li>
          ))}
        </ul>
      </section>

      <Stack lang={lang} />

      <section className="wrap servers">
        <div><Split text={tx.srvH[lang]} /><p className="lead">{tx.srvP[lang]}</p><Link className="btn" href={href(lang, "/datacenters")}>{tx.srvA[lang]}<span className="btn-ic"><Icon name="arrow" /></span></Link></div>
        <Hosting lang={lang} />
      </section>

      <header className="wrap topic" id="clara">
        <h2>{tx.tClara[lang]}</h2><p>{tx.tClaraP[lang]}</p><Link className="topic-a" href={href(lang, "/clara")}>{tx.tClaraA[lang]}<Icon name="arrow" /></Link>
      </header>
      <section className="wrap intro">
        <Split text={tx.forget[lang]} />
        <p className="lead">{tx.forgetP[lang]}</p>
        <ul className="tiles">
          <li data-in><Link href={href(lang, "/clara/content")}>
            <div className="tile t-blue"><Image src={photos.code} alt="" fill sizes="400px" className="blur" />
              <div className="w-card w-list">{tx.pages.map((r, n) => <p key={n} className={n === 1 ? "on" : undefined}><span className="w-ic"><Icon name={["globe", "spark", "chat", "cloud"][n]} /></span>{r[lang]}<b>{tx.states[n][lang]}</b></p>)}</div>
            </div>
            <h3><ClaraLogo product="Content" /></h3><p>{content.lead[lang]}</p><span className="from">{startsAt(content, lang)}</span>
          </Link></li>
          <li data-in><Link href={href(lang, "/clara/frames")}>
            <div className="tile t-warm"><Image src={photos.live} alt="" fill sizes="400px" className="blur" />
              <div className="w-third"><strong>{tx.guest[lang]}</strong><span>{tx.role[lang]}</span></div>
            </div>
            <h3><ClaraLogo product="Frames" /></h3><p>{frames.lead[lang]}</p><span className="from">{startsAt(frames, lang)}</span>
          </Link></li>
          <li data-in><Link href={href(lang, "/clara/campaigns")}>
            <div className="tile t-sky"><Image src={photos.desk} alt="" fill sizes="400px" className="blur" />
              <div className="w-card w-mail"><p className="w-to">{tx.to[lang]}</p><strong>{tx.mailH[lang]}</strong><span>{tx.mailP[lang]}</span><i /><i /></div>
            </div>
            <h3><ClaraLogo product="Campaigns" /></h3><p>{campaigns.lead[lang]}</p><span className="from">{startsAt(campaigns, lang)}</span>
          </Link></li>
        </ul>
        <p className="small">{ui.example[lang]}</p>
        <h3 className="crange-h">{tx.range[lang]}</h3>
        <ClaraRange lang={lang} />
      </section>

      <header className="wrap topic" id="werkdag">
        <h2><Dual biz={tx.tDay[lang]} priv={tx.tDayHp[lang]} /></h2><p><Dual biz={tx.tDayP[lang]} priv={tx.tDayPp[lang]} /></p><Link className="topic-a" href={href(lang, "/services")}>{tx.tDayA[lang]}<Icon name="arrow" /></Link>
      </header>
      <section className="frame panel">
        <Image src={photos.datacenter} alt="" fill sizes="100vw" className="bg" />
        <Dual biz={<Split text={tx.servH[lang]} />} priv={<Split text={tx.servHp[lang]} />} />
        <ul className="glass">
          {services.filter((s) => s.slug !== "websites").map((s) => (
            <li key={s.slug} className={s.bizOnly ? "biz-only-li" : undefined}><Link href={href(lang, `/services/${s.slug}`)}>
              <Icon name={icons[s.slug]} />
              <h3><PName p={s} lang={lang} /></h3>
              <p><PTitle p={s} lang={lang} /></p>
              <span className="from"><PFrom p={s} lang={lang} /><Icon name="arrow" /></span>
            </Link></li>
          ))}
        </ul>
      </section>

      <header className="wrap topic" id="ai">
        <h2>{tx.tAi[lang]}</h2><p>{tx.tAiP[lang]}</p>
      </header>
      <AiView lang={lang} />

      <header className="wrap topic" id="samen">
        <h2>{tx.tAll[lang]}</h2><p>{tx.tAllP[lang]}</p>
      </header>
      <section className="wrap combos-home">
        <ul>
          {combos.map((c) => (
            <li key={c.id} data-in className={c.bizOnly ? "biz-only-li" : undefined}>
              <h3>{c.name[lang]}</h3>
              <p>{c.why[lang]}</p>
              <CalcButton lang={lang} className="btn btn-small" preset={c.preset} label={tx.calcThis[lang]} />
            </li>
          ))}
        </ul>
        <div className="combos-end"><CalcButton lang={lang} label={tx.calcOwn[lang]} /><ModeSwitch lang={lang} /></div>
      </section>

      {news.length > 0 && (
        <section className="wrap home-news">
          <div className="work-h"><Split text={tx.newsH[lang]} /><Link href={href(lang, "/nieuws")}>{tx.allNews[lang]}</Link></div>
          <ul className="news">
            {news.slice(0, 3).map((n) => (
              <li key={n.id} data-in><Link href={href(lang, `/nieuws/${n.slug}`)}>
                <span className="thumb">{isSafeImage(n.image_url) && <Image src={n.image_url} alt="" fill sizes="(max-width: 700px) 100vw, 400px" />}</span>
                <h3 lang="en">{n.title}</h3>
              </Link></li>
            ))}
          </ul>
        </section>
      )}

      <section className="wrap contact-card" id="contact">
        <div><Split text={tx.tell[lang]} /><p className="aside"><a href={`mailto:${site.email}`}>{site.email}</a></p></div>
        <ContactForm lang={lang} />
      </section>
    </>
  );
}
