import type { T } from "./i18n";
import type { Lang } from "./i18n";
import { money, prices as p, short, type Unit } from "./prices";

export const site = {
  name: "Koodh",
  url: "https://koodh.com",
  email: "info@koodh.com",
  paymentsEmail: "payments@koodh.com",
  kvk: "42066318",
  address: { street: "Grootschoterweg 141e", postalCode: "6023 AR", city: "Budel-Schoot", country: "NL" },
  claraUrl: "https://clr.koodh.com",
  mediaGroupUrl: "https://koodhmediagroup.com",
  founders: ["Chiel van Gansewinkel", "Yannick Gijbels"],
  tagline: { en: "You can be better than that", nl: "Je kan beter dan dat" } as T,
  description: {
    en: "Koodh builds websites and its own software, Clara, for radio stations, live events and businesses. We also set up Microsoft 365, e-mail signatures and Claude.",
    nl: "Koodh bouwt websites en eigen software, Clara, voor radiozenders, live-evenementen en bedrijven. We richten ook Microsoft 365, e-mailhandtekeningen en Claude in.",
  } as T,
};

/** One line in a package: included (default), not included ("no") or for a limited time / later ("term"). */
export type Inc = T & { k?: "no" | "term" };
export type Offer = {
  name: T; amount: number; unit: Unit; from?: boolean; note: T; includes?: Inc[]; quote?: boolean;
  /** Only for businesses (e.g. team plans), or another note for private customers. */
  bizOnly?: boolean; notePriv?: T;
};
export type Page = {
  slug: string;
  topic: string;
  name: T;
  title: T;
  lead: T;
  seo: T;
  seoText: T;
  offers: Offer[];
  /** Smaller add-ons, listed under the main prices. */
  extras?: Offer[];
  extrasTitle?: T;
  cta: T;
  points: { title: T; text: T }[];
  steps?: T[];
  demo?: "station" | "frames" | "signature";
  /** What private customers read instead: one person, no team. */
  priv?: { name?: T; title?: T; lead?: T; points?: { title: T; text: T }[]; steps?: T[] };
  /** Only sold to businesses: private customers get this message instead of prices. */
  bizOnly?: T;
};

/** The first price of a page, for cards: "Vanaf € 750 eenmalig". */
export const startsAt = (pg: Page, lang: Lang) => short({ ...pg.offers[0], from: pg.offers.length > 1 || pg.offers[0].from }, lang);

/** Every Clara you can add, as in Odoo. `page` links to its own page, otherwise to the prices. */
export const claras: { name: string; text: T; amount: number; page?: string }[] = [
  { name: "Clara Content", amount: p.claraContent, page: "content", text: { en: "Manage your website: news, pages and photos", nl: "Beheer je website: nieuws, pagina’s en foto’s" } },
  { name: "Clara Radio", amount: p.claraRadio, page: "radio", text: { en: "For radio and broadcast: show schedule, rundowns, RDS and video endpoints", nl: "Voor radio en broadcast: programmering, draaiboeken, RDS en video-endpoints" } },
  { name: "Clara Frames", amount: p.claraFrames, page: "frames", text: { en: "Lower thirds, placards and a news ticker in your livestream, through vMix", nl: "Naambalken, pancartes en een nieuwsticker in je livestream, via vMix" } },
  { name: "Clara Campaigns", amount: p.claraCampaigns, page: "campaigns", text: { en: "Send newsletters and marketing campaigns", nl: "Verstuur nieuwsbrieven en marketingcampagnes" } },
  { name: "Clara Monitor", amount: p.claraMonitor, text: { en: "Keep an eye on your ZeroTier network and devices", nl: "Volg je ZeroTier-netwerk en verbonden toestellen" } },
];

/** The Clara products, one page each: /clara/[slug] */
export const products: Page[] = [
  {
    slug: "content",
    topic: "content",
    name: { en: "Clara Content", nl: "Clara Content" },
    title: { en: "Manage your website yourself, from one place.", nl: "Beheer je website zelf, vanaf één plek." },
    lead: {
      en: "Write news, change pages and add photos in Clara. It puts them on your website.",
      nl: "Schrijf nieuws, pas pagina’s aan en voeg foto’s toe in Clara. Clara zet ze op je website.",
    },
    seo: { en: "Manage your website with Clara Content", nl: "Je website beheren met Clara Content" },
    seoText: {
      en: `Clara Content by Koodh: manage your website's news, pages and photos from one place. ${money(p.claraContent / 3, "en")} per month.`,
      nl: `Clara Content van Koodh: beheer het nieuws, de pagina’s en de foto’s van je website vanaf één plek. ${money(p.claraContent / 3, "nl")} per maand.`,
    },
    offers: [
      { name: { en: "Clara Content", nl: "Clara Content" }, amount: p.claraContent, unit: "quarter", note: { en: "News, pages and photos on your website", nl: "Nieuws, pagina’s en foto’s op je website" } },
    ],
    cta: { en: "Start with Clara Content", nl: "Start met Clara Content" },
    points: [
      { title: { en: "News", nl: "Nieuws" }, text: { en: "Write an article, add a photo and put it live, or save it as a draft first.", nl: "Schrijf een artikel, voeg een foto toe en zet het live, of bewaar het eerst als concept." } },
      { title: { en: "Pages", nl: "Pagina’s" }, text: { en: "Change texts and photos on your site without calling anyone.", nl: "Pas teksten en foto’s op je site aan zonder iemand te moeten bellen." } },
      { title: { en: "Any website", nl: "Elke website" }, text: { en: "Clara links to your site through the Clara API.", nl: "Clara koppelt met je site via de Clara API." } },
      { title: { en: "Works with Claude", nl: "Werkt met Claude" }, text: { en: "Ask Claude to turn your notes into an article and save it as a draft.", nl: "Laat Claude van je notities een artikel maken en het als concept klaarzetten." } },
    ],
  },
  {
    slug: "radio",
    topic: "radio",
    name: { en: "Clara for radio", nl: "Clara voor radio" },
    title: { en: "Run your station’s website, schedule and rundowns from one place.", nl: "Je website, programmering en draaiboeken op één plek." },
    lead: {
      en: "We make radio ourselves, so we built the tool we wanted. Write a news item, plan a show and prepare its rundown without switching programs.",
      nl: "We maken zelf radio en bouwden de software die we zelf wilden gebruiken. Schrijf een nieuwsbericht, plan een programma en maak het draaiboek zonder van programma te wisselen.",
    },
    seo: { en: "Radio station website, schedule and rundowns", nl: "Website, programmering en draaiboeken voor radiozenders" },
    seoText: {
      en: `Clara runs your radio station's website, news, show schedule and rundowns from one place. Clara Radio costs ${money(p.claraRadio / 3, "en")} per month.`,
      nl: `Met Clara beheer je de website, het nieuws, de programmering en de draaiboeken van je radiozender op één plek. Clara Radio kost ${money(p.claraRadio / 3, "nl")} per maand.`,
    },
    offers: [
      { name: { en: "Clara Radio", nl: "Clara Radio" }, amount: p.claraRadio, unit: "quarter", note: { en: "Show schedule, RDS and video endpoints", nl: "Programmaplanning, RDS en video-endpoints" } },
    ],
    extras: [
      { name: { en: "Clara Monitor", nl: "Clara Monitor" }, amount: p.claraMonitor, unit: "quarter", includes: [{ en: "Needs a ZeroTier network. Free for private, non-commercial use (10 devices, one network). Businesses need ZeroTier Essential, from $18 per month, paid to ZeroTier", nl: "Vereist een ZeroTier-netwerk. Gratis voor privé, niet-commercieel gebruik (10 toestellen, één netwerk). Bedrijven hebben ZeroTier Essential nodig, vanaf $18 per maand, te betalen aan ZeroTier", k: "term" }], note: { en: "Keep an eye on your ZeroTier network and devices", nl: "Volg je ZeroTier-netwerk en verbonden toestellen" } },
    ],
    cta: { en: "See Clara with your own station", nl: "Bekijk Clara met je eigen zender" },
    points: [
      { title: { en: "News", nl: "Nieuws" }, text: { en: "Write it once, add a photo and put it live on your site.", nl: "Schrijf het één keer, voeg een foto toe en zet het live op je site." } },
      { title: { en: "Schedule", nl: "Programmering" }, text: { en: "Plan your shows, and your site shows who is on air.", nl: "Plan je programma’s, en je site toont wie er op antenne is." } },
      { title: { en: "Rundowns", nl: "Draaiboeken" }, text: { en: "Prepare every record, talk and ad break, and move items around while you work.", nl: "Bereid elke plaat, elk gesprek en elk reclameblok voor en schuif ermee tijdens het werken." } },
      { title: { en: "Works with Claude", nl: "Werkt met Claude" }, text: { en: "Ask Claude to fill a rundown or save a news item as a draft. You decide what goes live.", nl: "Laat Claude een draaiboek vullen of een nieuwsbericht als concept klaarzetten. Jij beslist wat live gaat." } },
      { title: { en: "Sound to match", nl: "Geluid dat erbij past" }, text: { en: "Need jingles or sweepers too? Koodh Media Group makes them.", nl: "Ook jingles of sweepers nodig? Die maakt Koodh Media Group." } },
    ],
    demo: "station",
  },
  {
    slug: "frames",
    topic: "frames",
    name: { en: "Clara Frames", nl: "Clara Frames" },
    title: { en: "Live graphics for your event, ready before you go on air.", nl: "Livegraphics voor je evenement, klaar voordat je uitzendt." },
    lead: {
      en: "Show names, announcements and a news ticker in your livestream, in your own colours. You control it all from a browser.",
      nl: "Toon namen, aankondigingen en een nieuwsticker in je livestream, in je eigen kleuren. Je bedient alles vanuit een browser.",
    },
    seo: { en: "Livestream graphics and lower thirds", nl: "Livestreamgraphics en naambalken" },
    seoText: {
      en: `Lower thirds, placards and a live ticker for your livestream, linked to vMix. ${money(p.claraFrames / 3, "en")} per month.`,
      nl: `Naambalken, pancartes en een liveticker voor je livestream, gekoppeld aan vMix. ${money(p.claraFrames / 3, "nl")} per maand.`,
    },
    offers: [
      { name: { en: "Clara Frames", nl: "Clara Frames" }, amount: p.claraFrames, unit: "quarter", note: { en: "Lower thirds, placards and a news ticker in vMix", nl: "Naambalken, pancartes en een nieuwsticker in vMix" } },
    ],
    cta: { en: "Start with Clara Frames", nl: "Start met Clara Frames" },
    points: [
      { title: { en: "Lower thirds", nl: "Naambalken" }, text: { en: "Prepare every speaker in advance and bring them up with one click.", nl: "Zet elke spreker vooraf klaar en breng ze met één klik in beeld." } },
      { title: { en: "Placards", nl: "Pancartes" }, text: { en: "Announce what is coming, or what viewers are watching.", nl: "Kondig aan wat er komt, of wat de kijker nu ziet." } },
      { title: { en: "Live ticker", nl: "Liveticker" }, text: { en: "Keep news and messages running along the bottom of the screen.", nl: "Laat nieuws en berichten onderaan het beeld doorlopen." } },
    ],
    demo: "frames",
  },
  {
    slug: "campaigns",
    topic: "campaigns",
    name: { en: "Clara Campaigns", nl: "Clara Campaigns" },
    title: { en: "Newsletters your team can send without help.", nl: "Nieuwsbrieven die je team zelf kan versturen." },
    lead: {
      en: "Write, send and follow up newsletters and marketing mails in one place.",
      nl: "Schrijf, verstuur en volg nieuwsbrieven en marketingmails op één plek.",
    },
    seo: { en: "Newsletters and marketing mail", nl: "Nieuwsbrieven en marketingmail" },
    seoText: {
      en: `Write, send and follow up newsletters and marketing mails with Clara Campaigns, made by Koodh. ${money(p.claraCampaigns / 3, "en")} per month.`,
      nl: `Schrijf, verstuur en volg nieuwsbrieven en marketingmails met Clara Campaigns, gemaakt door Koodh. ${money(p.claraCampaigns / 3, "nl")} per maand.`,
    },
    offers: [
      { name: { en: "Clara Campaigns", nl: "Clara Campaigns" }, amount: p.claraCampaigns, unit: "quarter", note: { en: "Newsletters and marketing campaigns, sent from Clara", nl: "Nieuwsbrieven en marketingcampagnes, verstuurd vanuit Clara" } },
    ],
    cta: { en: "Start with Clara Campaigns", nl: "Start met Clara Campaigns" },
    points: [
      { title: { en: "Newsletters", nl: "Nieuwsbrieven" }, text: { en: "Write your newsletter and send it from the same screen.", nl: "Schrijf je nieuwsbrief en verstuur hem vanuit hetzelfde scherm." } },
      { title: { en: "Audiences", nl: "Doelgroepen" }, text: { en: "Keep your contacts in groups, so people get the mail that is meant for them.", nl: "Verdeel je contacten in groepen, zodat iedereen de mail krijgt die voor hem bedoeld is." } },
      { title: { en: "Campaigns", nl: "Campagnes" }, text: { en: "Plan several mails around one launch, event or offer.", nl: "Plan meerdere mails rond één lancering, evenement of actie." } },
    ],
  },
];

/** Services: /services/[slug] */
export const services: Page[] = [
  {
    slug: "websites",
    topic: "website",
    name: { en: "Websites and webshops", nl: "Websites en webshops" },
    title: { en: "A website you can keep up to date yourself.", nl: "Een website die je zelf kunt bijhouden." },
    lead: {
      en: "We design and build it from scratch around your brand. After launch we look after hosting, updates and backups.",
      nl: "We ontwerpen en bouwen hem vanaf nul, rond jouw merk. Na de lancering zorgen wij voor hosting, updates en back-ups.",
    },
    seo: { en: "Custom websites and webshops", nl: "Websites en webshops op maat" },
    seoText: {
      en: `Custom websites and webshops, designed and built from scratch by Koodh, from €${p.siteNonProfit}. With hosting, updates and backups.`,
      nl: `Websites en webshops op maat, vanaf nul ontworpen en gebouwd door Koodh, vanaf € ${p.siteNonProfit}. Met hosting, updates en back-ups.`,
    },
    offers: [
      {
        name: { en: "Koodh Club", nl: "Koodh Club" }, amount: p.siteNonProfit, unit: "once",
        note: { en: "Website for clubs and non-profits. Proof of non-profit status required.", nl: "Website voor verenigingen en vzw’s. Een bewijs van non-profit is vereist." },
        includes: [
          { en: "A unique design, no template", nl: "Uniek ontwerp, geen sjabloon" },
          { en: "A few standard pages (home, about and contact with a form), or a one-pager if you prefer", nl: "Enkele standaardpagina’s (home, over ons en contact met formulier), of een onepager als je dat liever hebt" },
          { en: `Extra pages as development work, at ${money(p.customHour, "en")} per hour`, nl: `Extra pagina’s als ontwikkelwerk, aan ${money(p.customHour, "nl")} per uur`, k: "term" },
          { en: "No standard support", nl: "Geen standaard support", k: "no" },
          { en: "No support at the weekend", nl: "Geen support in het weekend", k: "no" },
        ],
      },
      {
        name: { en: "Koodh One", nl: "Koodh One" }, amount: p.siteOne, unit: "once",
        note: { en: "A one-pager for businesses and self-employed people who want to be found online quickly.", nl: "Een onepager voor bedrijven en zelfstandigen die snel online gevonden willen worden." },
        includes: [
          { en: "A unique design, no template", nl: "Uniek ontwerp, geen sjabloon" },
          { en: "One page with who you are, what you do and a contact form", nl: "Eén pagina met wie je bent, wat je doet en een contactformulier" },
          { en: "Support on working days", nl: "Support op werkdagen" },
          { en: "Can grow into Koodh Pro later", nl: "Later uit te breiden naar Koodh Pro", k: "term" },
          { en: "No support at the weekend", nl: "Geen support in het weekend", k: "no" },
        ],
      },
      {
        name: { en: "Koodh Pro", nl: "Koodh Pro" }, amount: p.siteBusiness, unit: "once",
        note: { en: "Business website for companies and self-employed people.", nl: "Bedrijfswebsite voor bedrijven en zelfstandigen." },
        includes: [
          { en: "A unique design, no template", nl: "Uniek ontwerp, geen sjabloon" },
          { en: "Home, about, team, contact with a form and search", nl: "Home, over ons, team, contact met formulier en zoekfunctie" },
          { en: "Support on working days", nl: "Support op werkdagen" },
          { en: "A simple webshop can be added later", nl: "Later uit te breiden met een eenvoudige webshop", k: "term" },
          { en: "No support at the weekend", nl: "Geen support in het weekend", k: "no" },
        ],
      },
      {
        name: { en: "Koodh Plus", nl: "Koodh Plus" }, amount: p.sitePlus, unit: "once",
        note: { en: "Everything in Koodh Pro, on our standard pages. Plus:", nl: "Alles van Koodh Pro, op onze standaardpagina’s. Daarbovenop:" },
        includes: [
          { en: "A unique design, no template", nl: "Uniek ontwerp, geen sjabloon" },
          { en: "Support also at the weekend", nl: "Support ook in het weekend" },
          { en: "A Claude MCP connection to your website, through Clara. Requires a Claude subscription", nl: "Een MCP-koppeling met Claude voor je website, via Clara. Vereist wel een Claude-abonnement" },
          { en: "Higher priority for your e-mails", nl: "Hogere prioriteit bij je mails" },
          { en: `Website support contract for the first year, then ${money(p.supportWebsite / 3, "en")} per month`, nl: `Supportcontract website het eerste jaar inbegrepen, daarna ${money(p.supportWebsite / 3, "nl")} per maand`, k: "term" },
        ],
      },
      {
        name: { en: "Koodh Signature", nl: "Koodh Signature" }, amount: p.siteAllIn, unit: "once", from: true,
        note: { en: "Our top package, for a site that looks like nobody else’s. More pages or features are billed as custom development.", nl: "Ons topaanbod, voor een site die op niemand anders lijkt. Meer pagina’s of functies rekenen we als maatwerk." },
        includes: [
          { en: "Fully designed to measure, no template", nl: "Volledig op maat ontworpen, geen sjabloon" },
          { en: "Up to 15 pages and 3 custom features", nl: "Tot 15 pagina’s en 3 functies op maat" },
          { en: `Webshop module included for free (worth ${money(p.siteShop, "en")})`, nl: `Webshopmodule gratis inbegrepen (t.w.v. ${money(p.siteShop, "nl")})` },
          { en: "Support also at the weekend, Claude MCP connection and higher priority", nl: "Support ook in het weekend, MCP-koppeling met Claude en hogere prioriteit" },
          { en: `One month of Claude as a gift (worth ${money(Math.round((p.claudePro / 3) * 100) / 100, "en")}) if you want to use the MCP connection. Confirm it straight away on your quote. After that month you decide whether to renew. If you don’t, we deduct its price, but you can no longer use the handy MCP feature on the go`, nl: `Een maand Claude cadeau (t.w.v. ${money(Math.round((p.claudePro / 3) * 100) / 100, "nl")}) als je de MCP-koppeling wilt gebruiken. Bevestig dat meteen op je offerte. Na die maand beslis je zelf of je verlengt. Verleng je niet, dan trekken we de prijs ervan af, maar kun je de handige MCP-functie onderweg niet meer gebruiken`, k: "term" },
          { en: `Website support contract for 3 years, then ${money(p.supportWebsite / 3, "en")} per month`, nl: `3 jaar supportcontract website inbegrepen, daarna ${money(p.supportWebsite / 3, "nl")} per maand`, k: "term" },
        ],
      },
    ],
    extrasTitle: { en: "Hosting and extras", nl: "Hosting en extra’s" },
    extras: [
      { name: { en: "Koodh Lite", nl: "Koodh Lite" }, amount: p.hostingBasic, unit: "quarter", note: { en: "Hosting for a smaller site on our own servers in Veghel", nl: "Hosting voor een kleinere site op onze eigen servers in Veghel" }, includes: [
        { en: "A backup every day", nl: "Elke dag een back-up" }, { en: "SSL certificate, renewed automatically", nl: "SSL-certificaat, automatisch verlengd" }, { en: "Reserve copy in Belgium", nl: "Reservekopie in België" }, { en: "Images, videos and audio load from Germany", nl: "Afbeeldingen, video’s en audio laden vanuit Duitsland" },
        { en: "Does not scale with the number of visitors", nl: "Schaalt niet mee met het aantal bezoekers", k: "no" },
        { en: `Clara Content subscription to manage your site yourself: ${money(p.claraContent / 3, "en")} per month or ${money(p.claraContent, "en")} per quarter`, nl: `Clara Content als abonnement om je site zelf te beheren: ${money(p.claraContent / 3, "nl")} per maand of ${money(p.claraContent, "nl")} per kwartaal`, k: "term" },
        { en: `You can cancel it. You then manage nothing yourself and pay for every change at ${money(p.siteHour, "en")} per hour. One hour of changes costs as much as ${Math.round(p.siteHour / (p.claraContent / 3))} months of Clara Content`, nl: `Opzeggen kan. Dan beheer je je site niet meer zelf en betaal je elke wijziging apart, aan ${money(p.siteHour, "nl")} per uur. Eén uur wijzigingen kost evenveel als ${Math.round(p.siteHour / (p.claraContent / 3))} maanden Clara Content`, k: "no" },
      ] },
      { name: { en: "Koodh to Go", nl: "Koodh to Go" }, amount: p.hostingStandard, unit: "quarter", note: { en: "A server that keeps your website fast", nl: "Een server die ervoor zorgt dat je website snel laadt" }, includes: [
        { en: "A backup every hour", nl: "Elk uur een back-up" }, { en: "SSL certificate, renewed automatically", nl: "SSL-certificaat, automatisch verlengd" }, { en: "Reserve copy in Belgium", nl: "Reservekopie in België" }, { en: "Images, videos and audio load from Germany", nl: "Afbeeldingen, video’s en audio laden vanuit Duitsland" },
        { en: "Does not scale with the number of visitors", nl: "Schaalt niet mee met het aantal bezoekers", k: "no" },
        { en: `Clara Content subscription to manage your site yourself: ${money(p.claraContent / 3, "en")} per month or ${money(p.claraContent, "en")} per quarter`, nl: `Clara Content als abonnement om je site zelf te beheren: ${money(p.claraContent / 3, "nl")} per maand of ${money(p.claraContent, "nl")} per kwartaal`, k: "term" },
        { en: `You can cancel it. You then manage nothing yourself and pay for every change at ${money(p.siteHour, "en")} per hour. One hour of changes costs as much as ${Math.round(p.siteHour / (p.claraContent / 3))} months of Clara Content`, nl: `Opzeggen kan. Dan beheer je je site niet meer zelf en betaal je elke wijziging apart, aan ${money(p.siteHour, "nl")} per uur. Eén uur wijzigingen kost evenveel als ${Math.round(p.siteHour / (p.claraContent / 3))} maanden Clara Content`, k: "no" },
      ] },
      { name: { en: "Koodh Extreme Tweak", nl: "Koodh Extreme Tweak" }, amount: p.hostingPerformance, unit: "quarter", from: true, note: { en: "For busy sites: the price follows what your website needs", nl: "Voor drukke sites: de prijs volgt wat je website nodig heeft" }, includes: [
        { en: "Scales with the number of visitors", nl: "Schaalt mee met het aantal bezoekers" },
        { en: `Clara Content included for free: you save ${money(p.claraContent / 3, "en")} per month, ${money(p.claraContent * 4, "en")} per year`, nl: `Clara Content gratis inbegrepen: je bespaart ${money(p.claraContent / 3, "nl")} per maand, ${money(p.claraContent * 4, "nl")} per jaar` },
        { en: "A backup every hour", nl: "Elk uur een back-up" }, { en: "SSL certificate, renewed automatically", nl: "SSL-certificaat, automatisch verlengd" }, { en: "Reserve copy in Belgium", nl: "Reservekopie in België" }, { en: "Images, videos and audio load from Germany", nl: "Afbeeldingen, video’s en audio laden vanuit Duitsland" },
      ] },
      { name: { en: "Webshop module", nl: "Webshopmodule" }, amount: p.siteShop, unit: "once", note: { en: "", nl: "" } },
      { name: { en: "Extra language", nl: "Extra taal" }, amount: p.siteLanguage, unit: "once", note: { en: "", nl: "" } },
      { name: { en: "Extra page", nl: "Extra pagina" }, amount: p.sitePage, unit: "once", from: true, note: { en: "", nl: "" } },
      { name: { en: "Extra feature that needs custom development", nl: "Extra functie die maatwerk vereist" }, amount: p.siteFeature, unit: "once", from: true, note: { en: "", nl: "" } },
      { name: { en: "Website support contract", nl: "Supportcontract website" }, amount: p.supportWebsite, unit: "quarter", note: { en: "One fixed amount instead of loose hours: updates and technical maintenance are covered, small text and photo changes are included, and your questions go first", nl: "Eén vast bedrag in plaats van losse uren: updates en technisch onderhoud zitten erin, kleine aanpassingen aan tekst en foto’s zijn inbegrepen en je vragen krijgen voorrang" } },
      { name: { en: "Changes", nl: "Aanpassingen" }, amount: p.siteHour, unit: "hour", note: { en: "Changes to your existing site: new texts and photos, moving or restyling a section, swapping a menu item or fixing a small error. New features count as custom development", nl: "Wijzigingen aan je bestaande site: nieuwe teksten en foto’s, een sectie verplaatsen of anders vormgeven, een menu-item aanpassen of een kleine fout oplossen. Nieuwe functies vallen onder maatwerk" } },
      { name: { en: "Moving your website elsewhere", nl: "Je website verhuizen" }, amount: 0, unit: "once", quote: true, note: { en: "It is possible, at an extra cost. We know your website best and can scale it where needed, so moving it is real work. You always get a price tailored to what you need", nl: "Dat kan, maar we rekenen er een extra kost voor aan. Wij kennen je website het best en kunnen hem schalen waar nodig, dus verhuizen is echt werk. Je krijgt altijd een prijs op maat van wat je nodig hebt" } },
      { name: { en: ".be, .nl or .eu domain", nl: "Domeinnaam .be, .nl of .eu" }, amount: p.domainBe, unit: "year", note: { en: "Every domain comes with a free SSL certificate, which we always renew automatically", nl: "Bij elk domein zit gratis een SSL-certificaat, dat we altijd automatisch verlengen" } },
    ],
    cta: { en: "Tell us about your project", nl: "Vertel ons over je project" },
    points: [
      { title: { en: "Built for you", nl: "Gebouwd voor jou" }, text: { en: "First we look at what your visitors are looking for: your prices, a booking or your phone number. Then we design every page around that. No ready-made template.", nl: "Eerst bekijken we wat je bezoekers zoeken: je prijzen, een afspraak of je telefoonnummer. Daarna ontwerpen we elke pagina rond precies dat. Geen kant-en-klaar sjabloon." } },
      { title: { en: "Your own content", nl: "Je eigen inhoud" }, text: { en: "Publish news and pages yourself with Clara.", nl: "Publiceer zelf nieuws en pagina’s met Clara." } },
      { title: { en: "Easy to find", nl: "Goed vindbaar" }, text: { en: "Pages arrive as finished text, so search engines can read all of it.", nl: "Pagina’s komen als kant-en-klare tekst binnen, zodat zoekmachines alles kunnen lezen." } },
      { title: { en: "Looked after", nl: "Goed verzorgd" }, text: { en: "Hosting, domain, certificate, updates and backups are our job.", nl: "Hosting, domein, certificaat, updates en back-ups zijn ons werk." } },
    ],
  },
  {
    slug: "microsoft-365",
    topic: "microsoft-365",
    name: { en: "Microsoft 365", nl: "Microsoft 365" },
    title: { en: "Find out what your Microsoft 365 is missing.", nl: "Ontdek wat er aan jullie Microsoft 365 ontbreekt." },
    lead: {
      en: "We check your setup and write down what is fine, what can wait and what needs fixing now, with the time each repair takes.",
      nl: "We controleren jullie omgeving en schrijven op wat goed is, wat kan wachten en wat nu hersteld moet worden, met de tijd die elke reparatie vraagt.",
    },
    seo: { en: "Microsoft 365 check, migration and management", nl: "Microsoft 365-check, migratie en beheer" },
    seoText: {
      en: `Microsoft 365 licences from ${money(Math.round((p.m365Basic / 3) * 100) / 100, "en")} per user per month, plus checks, migrations and management by Koodh: sign-in, licences, sharing and mail delivery.`,
      nl: `Microsoft 365-licenties vanaf ${money(Math.round((p.m365Basic / 3) * 100) / 100, "nl")} per gebruiker per maand, en controle, migratie en beheer door Koodh: aanmelding, licenties, deelrechten en mailbezorging.`,
    },
    offers: [
      { name: { en: "Business Basic", nl: "Business Basic" }, amount: p.m365Basic, unit: "userQuarter", note: { en: "Mail, Teams and OneDrive, in the browser", nl: "Mail, Teams en OneDrive, in de browser" } },
      { name: { en: "Business Standard", nl: "Business Standard" }, amount: p.m365Standard, unit: "userQuarter", note: { en: "Adds the desktop apps: Word, Excel, Outlook", nl: "Met de desktopapps: Word, Excel, Outlook" } },
      { name: { en: "Business Premium", nl: "Business Premium" }, amount: p.m365Premium, unit: "userQuarter", note: { en: "Adds device management and extra security", nl: "Met toestelbeheer en extra beveiliging" } },
      { name: { en: "Check, migration and management", nl: "Check, migratie en beheer" }, amount: p.remoteHour, unit: "hour", note: { en: "Remote support at our hourly rate", nl: "Ondersteuning op afstand aan ons uurtarief" } },
    ],
    cta: { en: "Ask for a quote", nl: "Vraag een offerte aan" },
    priv: {
      title: { en: "Find out what your Microsoft 365 is missing.", nl: "Ontdek wat er aan je Microsoft 365 ontbreekt." },
      lead: {
        en: "We check your account and write down what is fine, what can wait and what needs fixing now, with the time each repair takes.",
        nl: "We controleren je account en schrijven op wat goed is, wat kan wachten en wat nu hersteld moet worden, met de tijd die elke reparatie vraagt.",
      },
      points: [
        { title: { en: "Sign-in", nl: "Aanmelden" }, text: { en: "Is two-step sign-in on, and is your account safe?", nl: "Staat aanmelden in twee stappen aan, en is je account veilig?" } },
        { title: { en: "Licence", nl: "Licentie" }, text: { en: "Do you pay for more than you use?", nl: "Betaal je voor meer dan je gebruikt?" } },
        { title: { en: "Sharing", nl: "Delen" }, text: { en: "Who can open your files?", nl: "Wie kan je bestanden openen?" } },
        { title: { en: "Mail delivery", nl: "Mailbezorging" }, text: { en: "Does your mail arrive, or does it end up in spam?", nl: "Komt je mail aan, of belandt die in de spam?" } },
      ],
    },
    points: [
      { title: { en: "Sign-in", nl: "Aanmelden" }, text: { en: "Is two-step sign-in on for everyone, and who has admin rights?", nl: "Staat aanmelden in twee stappen voor iedereen aan, en wie heeft beheerdersrechten?" } },
      { title: { en: "Licences", nl: "Licenties" }, text: { en: "Which licences do you pay for that nobody uses?", nl: "Voor welke licenties betaal je die niemand gebruikt?" } },
      { title: { en: "Sharing", nl: "Delen" }, text: { en: "Who outside your company can open your files?", nl: "Wie buiten je bedrijf kan jullie bestanden openen?" } },
      { title: { en: "Mail delivery", nl: "Mailbezorging" }, text: { en: "Does your mail arrive, or does it end up in spam?", nl: "Komt jullie mail aan, of belandt die in de spam?" } },
    ],
  },
  {
    slug: "email-signatures",
    topic: "signatures",
    name: { en: "E-mail signatures", nl: "Mailhandtekeningen" },
    title: { en: "Every mail you send has room for an announcement.", nl: "Onder elke mail die je stuurt is plek voor een aankondiging." },
    lead: {
      en: "We design one signature in your house style and set it up for every colleague with Xink. Each quarter you get a new banner for your offer, event or vacancy.",
      nl: "We ontwerpen één handtekening in jullie huisstijl en zetten die met Xink bij elke collega klaar. Elk kwartaal krijg je een nieuwe banner voor je actie, evenement of vacature.",
    },
    seo: { en: "E-mail signatures with Xink", nl: "E-mailhandtekeningen met Xink" },
    seoText: {
      en: "One e-mail signature in your house style for every colleague, with a new banner each quarter. Designed and rolled out by Koodh with Xink.",
      nl: "Eén e-mailhandtekening in jullie huisstijl voor elke collega, met elk kwartaal een nieuwe banner. Ontworpen en uitgerold door Koodh met Xink.",
    },
    offers: [
      { name: { en: "Xink for 10 users", nl: "Xink voor 10 gebruikers" }, amount: p.xink10, unit: "quarter", note: { en: "One signature for every colleague, managed in one place", nl: "Eén handtekening voor elke collega, op één plek beheerd" } },
      { name: { en: "Each extra user", nl: "Elke extra gebruiker" }, amount: p.xinkExtra, unit: "quarter", note: { en: "For teams larger than ten", nl: "Voor teams groter dan tien" } },
    ],
    cta: { en: "Get a free example", nl: "Vraag een gratis voorbeeld" },
    bizOnly: {
      en: "E-mail signatures with Xink are for businesses, from 10 users. Buying as a business? Switch to Business to see the prices.",
      nl: "Mailhandtekeningen met Xink zijn er voor bedrijven, vanaf 10 gebruikers. Koop je als bedrijf? Kies dan Bedrijf om de prijzen te zien.",
    },
    points: [
      { title: { en: "Nothing to install", nl: "Niets zelf instellen" }, text: { en: "We set it up for everyone at once, new colleagues included.", nl: "We zetten het voor iedereen tegelijk klaar, ook voor nieuwe collega’s." } },
      { title: { en: "Change it once", nl: "Eén keer aanpassen" }, text: { en: "A new phone number or banner appears in every mailbox.", nl: "Een nieuw telefoonnummer of een nieuwe banner verschijnt in elke mailbox." } },
      { title: { en: "Desktop and phone", nl: "Computer en telefoon" }, text: { en: "We check how it looks on both before it goes out.", nl: "We controleren hoe het er op allebei uitziet voordat het de deur uitgaat." } },
    ],
    demo: "signature",
  },
  {
    slug: "claude",
    topic: "claude",
    name: { en: "Claude for your team", nl: "Claude voor je team" },
    title: { en: "Claude for your team, connected to Microsoft 365 and Clara.", nl: "Claude voor je team, gekoppeld aan Microsoft 365 en Clara." },
    lead: {
      en: "We connect Claude to two things only: your Microsoft 365 and Clara, each with a well-secured MCP connector. You can use them from the Claude app on your phone too.",
      nl: "We koppelen Claude aan twee dingen: je Microsoft 365 en Clara, elk met een goed beveiligde MCP-koppeling. Die gebruik je ook vanuit de Claude-app op je telefoon.",
    },
    seo: { en: "Connect Claude to Microsoft 365 and Clara", nl: "Claude koppelen aan Microsoft 365 en Clara" },
    seoText: {
      en: `Koodh supplies Claude licences and connects Claude to Microsoft 365 and Clara with MCP connectors, set up at €${p.customHour} per hour.`,
      nl: `Koodh levert Claude-licenties en koppelt Claude aan Microsoft 365 en Clara met MCP-koppelingen, ingericht aan € ${p.customHour} per uur.`,
    },
    offers: [
      { name: { en: "Claude Pro", nl: "Claude Pro" }, amount: p.claudePro, unit: "userQuarter", note: { en: "For one person who uses Claude every day", nl: "Voor één persoon die elke dag met Claude werkt" } },
      { bizOnly: true, name: { en: "Claude Team", nl: "Claude Team" }, amount: p.claudeTeam, unit: "userQuarter", note: { en: `Shared projects and central billing. Premium seat ${money(p.claudeTeamPremium, "en")}`, nl: `Gedeelde projecten en één factuur. Premiumlicentie ${money(p.claudeTeamPremium, "nl")}` } },
      { name: { en: "Connection to Microsoft 365 or Clara", nl: "Koppeling met Microsoft 365 of Clara" }, amount: p.customHour, unit: "hour", note: { en: "Set up, tested and explained to your team", nl: "Ingericht, getest en uitgelegd aan je team" }, notePriv: { en: "Set up, tested and explained to you", nl: "Ingericht, getest en aan je uitgelegd" } },
    ],
    extras: [
      { name: { en: "Claude Max", nl: "Claude Max" }, amount: p.claudeMax, unit: "userQuarter", note: { en: "For very heavy daily use", nl: "Voor heel intensief dagelijks gebruik" } },
    ],
    cta: { en: "Plan a 20-minute call", nl: "Plan een gesprek van 20 minuten" },
    priv: {
      name: { en: "Claude for you", nl: "Claude voor jezelf" },
      title: { en: "Your own Claude, connected to Microsoft 365 and Clara.", nl: "Je eigen Claude, gekoppeld aan Microsoft 365 en Clara." },
      lead: {
        en: "A Claude subscription for one person. If you want, we connect it to your Microsoft 365 and to Clara, each with a well-secured MCP connector. You use them from the Claude app on your phone too.",
        nl: "Een Claude-abonnement voor één persoon. Als je wilt, koppelen we het aan je Microsoft 365 en aan Clara, elk met een goed beveiligde MCP-koppeling. Die gebruik je ook vanuit de Claude-app op je telefoon.",
      },
      steps: [
        { en: "We call for 20 minutes and pick what you want Claude to do. You know how many hours it takes before we start.", nl: "We bellen 20 minuten en kiezen wat Claude voor je moet doen. Je weet hoeveel uur het vraagt voordat we beginnen." },
        { en: "We set up the connection to Microsoft 365 or Clara and test it with your own examples.", nl: "We richten de koppeling met Microsoft 365 of Clara in en testen die met je eigen voorbeelden." },
        { en: "We show you how to use it, on your computer and in the app on your phone.", nl: "We tonen je hoe je ermee werkt, op je computer en in de app op je telefoon." },
      ],
    },
    points: [
      { title: { en: "Penetration testing", nl: "Pentesten" }, text: { en: "We use AI to search your website or app for weak spots, so we close them before anyone misuses them.", nl: "We laten AI je website of app afzoeken naar zwakke plekken, zodat we ze dichten voor iemand ze misbruikt." } },
      { title: { en: "Built AI-ready", nl: "AI-ready gebouwd" }, text: { en: "Your site is built so Claude and search engines read it well. With Clara, Claude can also change it for you.", nl: "Je site is zo gebouwd dat Claude en zoekmachines hem goed lezen. Met Clara kan Claude hem ook voor je aanpassen." } },
      { title: { en: "Well-secured connections", nl: "Goed beveiligde koppelingen" }, text: { en: "We connect Claude to Microsoft 365 and Clara only. Those connectors reach only what they need, sign in with your own account and are simple to use.", nl: "We koppelen Claude alleen aan Microsoft 365 en Clara. Die koppelingen kunnen alleen aan wat nodig is, melden aan met je eigen account en zijn eenvoudig in gebruik." } },
      { title: { en: "On the go", nl: "Onderweg" }, text: { en: "Away from your PC? In the Claude app on your phone: “Put the news about Saturday on the site as a draft.”", nl: "Even niet achter je pc? In de Claude-app op je telefoon: “Zet het nieuws over zaterdag als concept op de site.”" } },
    ],
    steps: [
      { en: "We call for 20 minutes and pick one task that comes back every week. You know how many hours it takes before we start.", nl: "We bellen 20 minuten en kiezen één taak die elke week terugkomt. Je weet hoeveel uur het vraagt voordat we beginnen." },
      { en: "We set up the connection to Microsoft 365 or Clara and test it with your own examples.", nl: "We richten de koppeling met Microsoft 365 of Clara in en testen die met jullie eigen voorbeelden." },
      { en: "Two colleagues learn to work with it before we leave.", nl: "Twee collega’s leren ermee werken voordat we weggaan." },
    ],
  },
];

export const cases: { slug: string; article: string; name: string; image: string; alt: T; made: T; text: T; url?: string }[] = [
  {
    slug: "grk", article: "grk-fm-radio-website", name: "GRK", image: "/img/work/grk-studio.jpg", url: "https://grk.fm",
    alt: { en: "Presenter at the microphone in the GRK studio", nl: "Presentator achter de microfoon in de studio van GRK" },
    made: { en: "Station website and news, run with Clara", nl: "Zenderwebsite en nieuws, beheerd met Clara" },
    text: {
      en: "GRK is the city radio of Genk. Its website brings local news, shows and the live stream together, on any screen. The team writes and publishes its news in one place.",
      nl: "GRK is de stadsradio van Genk. De website brengt lokaal nieuws, programma’s en de livestream samen, op elk scherm. Het team schrijft en publiceert het nieuws op één plek.",
    },
  },
  {
    slug: "studio-wonderland", article: "studio-wonderland-brings-the-magic-of-sinterklaas-and-christmas-together-on-one-digital-platform", name: "Studio Wonderland", image: "/img/work/studio-wonderland.jpg", url: "https://studiowonderland.eu",
    alt: { en: "Behind the scenes of a Studio Wonderland recording", nl: "Achter de schermen bij een opname van Studio Wonderland" },
    made: { en: "Two seasonal sites merged into one", nl: "Twee seizoenssites samengebracht tot één" },
    text: {
      en: "The Sinterklaas and Christmas sites each had their own address. They now share one platform, so visitors find both in the same place.",
      nl: "De sites voor Sinterklaas en Kerst hadden elk een eigen adres. Nu delen ze één platform en vinden bezoekers beide op dezelfde plek.",
    },
  },
  {
    slug: "dbnt-studio", article: "dbnt-studio-portfolio-website-branding", name: "DBNT.studio", image: "/img/work/dbnt-studio.jpg", url: "https://dbnt.studio",
    alt: { en: "Graphic designer Deborah Baeten", nl: "Grafisch ontwerper Deborah Baeten" },
    made: { en: "Portfolio site for a graphic designer", nl: "Portfoliosite voor een grafisch ontwerper" },
    text: {
      en: "Deborah Baeten needed a site that puts her work first. We built it from scratch, with a layout that new projects simply slot into.",
      nl: "Deborah Baeten zocht een site waarop haar werk vooropstaat. We bouwden die vanaf nul, en nieuwe projecten passen vanzelf in de vormgeving.",
    },
  },
  {
    slug: "sinterklaas-genk", article: "sinterklaas-genk-event-website", name: "Sinterklaas Genk", image: "/img/work/sinterklaas-genk.jpg",
    alt: { en: "Actors and crew during a Sinterklaas recording", nl: "Acteurs en crew tijdens een Sinterklaasopname" },
    made: { en: "Event website", nl: "Evenementwebsite" },
    text: { en: "A website for the arrival of Sinterklaas in Genk.", nl: "Een website voor de komst van Sinterklaas in Genk." },
  },
];
