import type { T } from "./i18n";
import { prices as p } from "./prices";
import { sla } from "./sla";

/** Service level agreement. Response times come from lib/sla.ts, prices from lib/prices.ts. */
export const slaUpdated = { en: "19 December 2026", nl: "19 december 2026" } as T;

export const slaPolicy: { h: T; items: T[] }[] = [
  {
    h: { en: "What this SLA covers", nl: "Waarvoor deze SLA geldt" },
    items: [
      { en: "This service level agreement (SLA) applies to the services Koodh manages for you: websites and hosting by Koodh, Clara, Microsoft 365 managed by Koodh, e-mail signatures with Xink and connections between Claude and Microsoft 365 or Clara.", nl: "Deze service level agreement (SLA) geldt voor de diensten die Koodh voor je beheert: websites en hosting van Koodh, Clara, Microsoft 365 dat Koodh beheert, mailhandtekeningen met Xink en koppelingen tussen Claude en Microsoft 365 of Clara." },
      { en: "This SLA is part of our general terms and conditions. If your quote says something else, the quote prevails.", nl: "Deze SLA hoort bij onze algemene voorwaarden. Staat er in je offerte iets anders, dan geldt de offerte." },
    ],
  },
  {
    h: { en: "How to report something", nl: "Hoe je iets meldt" },
    items: [
      { en: `You report an outage or question by e-mail only, at ${sla.email}. We don’t take reports by phone or at our address.`, nl: `Je meldt een storing of vraag enkel per mail, op ${sla.email}. Meldingen per telefoon of aan ons adres nemen we niet aan.` },
      { en: "Say which service or website it is about, what goes wrong, since when, and add a screenshot if you can. The more we know, the faster we can help.", nl: "Vermeld over welke dienst of website het gaat, wat er misloopt, sinds wanneer, en voeg als het kan een schermafbeelding toe. Hoe meer we weten, hoe sneller we kunnen helpen." },
      { en: "Does your own mail not work? Then mail us from another address or from your phone.", nl: "Werkt je eigen mail niet? Mail ons dan vanaf een ander adres of vanaf je telefoon." },
    ],
  },
  {
    h: { en: "Outage or question", nl: "Storing of vraag" },
    items: [
      { en: "An outage is when a service does not work, or hardly works: your website is offline, mail does not arrive, signing in fails or signatures are gone.", nl: "Een storing is wanneer een dienst niet of nauwelijks werkt: je website is offline, mail komt niet aan, aanmelden lukt niet of handtekeningen zijn verdwenen." },
      { en: "Everything else is a question: a change, an explanation, a wish or something that works but could be better.", nl: "Al het andere is een vraag: een aanpassing, uitleg, een wens of iets dat werkt maar beter kan." },
      { en: "We decide, together with you, whether something is an outage or a question.", nl: "Of iets een storing of een vraag is, beslissen we samen met jou." },
    ],
  },
  {
    h: { en: "Response times", nl: "Reactietijden" },
    items: [
      { en: `Outage: we respond ${sla.incident.en}. Question: we answer ${sla.question.en}.`, nl: `Storing: we reageren ${sla.incident.nl}. Vraag: we antwoorden ${sla.question.nl}.` },
      { en: "The time counts from the moment your e-mail arrives. A response means we have started on it, not that it has been solved.", nl: "De tijd telt vanaf het moment dat je mail binnenkomt. Reageren betekent dat we ermee bezig zijn, niet dat het al opgelost is." },
      { en: "These times apply on working days, Monday to Friday between 9:00 and 17:00, except public holidays in the Netherlands and Belgium. With Koodh Plus and Koodh Signature they also apply at the weekend.", nl: "Deze tijden gelden op werkdagen, van maandag tot en met vrijdag tussen 9.00 en 17.00 uur, behalve op feestdagen in Nederland en België. Bij Koodh Plus en Koodh Signature gelden ze ook in het weekend." },
      { en: "Outside those times we pick up your report at the start of the next working period.", nl: "Buiten die tijden pakken we je melding op bij het begin van de volgende werkperiode." },
      { en: "Response times are targets we work hard to meet. They are not a guarantee and give no right to compensation.", nl: "Reactietijden zijn streeftijden waar we hard voor werken. Ze zijn geen garantie en geven geen recht op een vergoeding." },
    ],
  },
  {
    h: { en: "What we do during an outage", nl: "Wat we doen bij een storing" },
    items: [
      { en: "Website: our monitoring often sees it before you do. If a site is down, the reserve copy in Belgium takes over where possible, so visitors can still reach you. We fix the cause and move the site back to Veghel.", nl: "Website: onze monitoring ziet het vaak voor jij het merkt. Ligt een site plat, dan neemt de reservekopie in België waar mogelijk over, zodat bezoekers je blijven vinden. We lossen de oorzaak op en zetten de site terug in Veghel." },
      { en: "Microsoft 365: we first check whether the problem is at Microsoft or in your own setup. If it is at Microsoft, we keep you informed until it is solved.", nl: "Microsoft 365: we kijken eerst of het probleem bij Microsoft ligt of in je eigen omgeving. Ligt het bij Microsoft, dan houden we je op de hoogte tot het opgelost is." },
      { en: "E-mail signatures: we check the connection between Xink and Microsoft 365 and correct the signature in one place.", nl: "Mailhandtekeningen: we controleren de koppeling tussen Xink en Microsoft 365 en passen de handtekening op één plek aan." },
      { en: "We keep you informed by e-mail until the outage is solved. Where it helps, we first offer a temporary solution.", nl: "We houden je per mail op de hoogte tot de storing opgelost is. Waar het helpt, bieden we eerst een tijdelijke oplossing." },
    ],
  },
  {
    h: { en: "What it costs", nl: "Wat het kost" },
    items: [
      { en: `With a website support contract (${p.supportWebsite / 3} euro per month), updates and technical maintenance are covered, small text and photo changes are included and your questions go first.`, nl: `Met een supportcontract website (${p.supportWebsite / 3} euro per maand) zitten updates en technisch onderhoud erin, zijn kleine aanpassingen aan tekst en foto’s inbegrepen en krijgen je vragen voorrang.` },
      { en: `Without a support contract you pay the hours we spend: ${p.remoteHour} euro per hour for support at a distance, ${p.siteHour} euro per hour for changes to a website.`, nl: `Zonder supportcontract betaal je de uren die we erin steken: ${p.remoteHour} euro per uur voor ondersteuning op afstand, ${p.siteHour} euro per uur voor aanpassingen aan een website.` },
      { en: "If we cannot fix an outage, you pay nothing for the hours we spent on it.", nl: "Krijgen we een storing niet opgelost, dan betaal je niets voor de uren die we erin staken." },
      { en: "New features or work beyond solving the problem are extra work. We only do that after your agreement.", nl: "Nieuwe functies of werk dat verder gaat dan het probleem oplossen, is meerwerk. Dat doen we pas na je akkoord." },
    ],
  },
  {
    h: { en: "Availability and maintenance", nl: "Beschikbaarheid en onderhoud" },
    items: [
      { en: "We do our best to keep every service available, with a reserve copy in Belgium for websites. We don’t promise a fixed availability percentage.", nl: "We doen ons best om elke dienst beschikbaar te houden, met een reservekopie in België voor websites. Een vast beschikbaarheidspercentage beloven we niet." },
      { en: "We plan maintenance at quiet times and announce larger maintenance in advance. Urgent security updates can happen straight away.", nl: "Onderhoud plannen we op rustige momenten en groter onderhoud kondigen we vooraf aan. Dringende beveiligingsupdates kunnen meteen gebeuren." },
    ],
  },
  {
    h: { en: "Backups", nl: "Back-ups" },
    items: [
      { en: "Koodh Lite makes a backup every day. Koodh to Go and Koodh Extreme Tweak make one every hour.", nl: "Koodh Lite maakt elke dag een back-up. Koodh to Go en Koodh Extreme Tweak maken er elk uur een." },
      { en: "You can ask us to restore a backup by e-mail. With a support contract this is included; without one we charge the hours.", nl: "Je kunt ons per mail vragen een back-up terug te zetten. Met een supportcontract zit dat erin, zonder rekenen we de uren aan." },
    ],
  },
  {
    h: { en: "What falls outside this SLA", nl: "Wat buiten deze SLA valt" },
    items: [
      { en: "Outages at third parties, such as Microsoft, Anthropic, Xink, ZeroTier, Hetzner, domain registries or your internet provider. We do help you follow them up.", nl: "Storingen bij derden, zoals Microsoft, Anthropic, Xink, ZeroTier, Hetzner, registers van domeinnamen of je internetprovider. We helpen je wel om ze op te volgen." },
      { en: "Problems caused by changes you or others made, by software Koodh does not manage, or by misuse of the service.", nl: "Problemen door aanpassingen van jou of anderen, door software die Koodh niet beheert, of door misbruik van de dienst." },
      { en: "Announced maintenance and force majeure, as described in our general terms and conditions.", nl: "Aangekondigd onderhoud en overmacht, zoals beschreven in onze algemene voorwaarden." },
    ],
  },
  {
    h: { en: "Liability and changes", nl: "Aansprakelijkheid en wijzigingen" },
    items: [
      { en: "This SLA gives no right to compensation, credits or a discount. Liability is arranged in our general terms and conditions.", nl: "Deze SLA geeft geen recht op schadevergoeding, tegoed of korting. Aansprakelijkheid is geregeld in onze algemene voorwaarden." },
      { en: "We may change this SLA. We announce changes at least one month in advance. If a change is to your disadvantage, you may end your support contract before it applies.", nl: "We mogen deze SLA wijzigen. Wijzigingen kondigen we minstens één maand vooraf aan. Is een wijziging in je nadeel, dan mag je je supportcontract opzeggen voordat ze ingaat." },
    ],
  },
];
