import type { T } from "./i18n";
import { prices as p } from "./prices";
import { site } from "./site";

/**
 * General terms and conditions of Koodh. Dutch is the binding version.
 * Have them checked by a lawyer before relying on them, and fill in the address in site.ts.
 */
export const termsUpdated = { en: "19 December 2026", nl: "19 december 2026" } as T;

export const terms: { h: T; items: T[] }[] = [
  {
    h: { en: "Who we are and what words mean", nl: "Wie we zijn en wat woorden betekenen" },
    items: [
      { en: `Koodh, ${site.address.street}, ${site.address.postalCode} ${site.address.city}, the Netherlands, is registered with the Netherlands Chamber of Commerce (KVK) under number ${site.kvk} and can be reached at ${site.email}.`, nl: `Koodh, ${site.address.street}, ${site.address.postalCode} ${site.address.city}, Nederland, is ingeschreven bij de Kamer van Koophandel onder nummer ${site.kvk} en is bereikbaar via ${site.email}.` },
      { en: `You cannot visit this address and will not be helped there. Koodh only helps you by e-mail, at ${site.email}.`, nl: `Op dit adres kun je niet langskomen en word je niet verder geholpen. Koodh helpt je enkel per mail, via ${site.email}.` },
      { en: "“Customer” means anyone who asks for a quote, places an order or uses a service of Koodh. A “consumer” is a customer who does not act for a business or profession. A “business customer” is every other customer, including associations and foundations.", nl: "‘Klant’ is iedereen die een offerte vraagt, een opdracht geeft of een dienst van Koodh gebruikt. Een ‘consument’ is een klant die niet handelt voor een beroep of bedrijf. Een ‘zakelijke klant’ is elke andere klant, ook verenigingen en stichtingen." },
      { en: "“Services” are everything Koodh delivers: websites, web apps, Clara, hosting, domains, support, Microsoft 365, e-mail signatures, Claude and connections to it, advice and other work.", nl: "‘Diensten’ is alles wat Koodh levert: websites, web apps, Clara, hosting, domeinnamen, support, Microsoft 365, mailhandtekeningen, Claude en koppelingen ermee, advies en ander werk." },
    ],
  },
  {
    h: { en: "When these terms apply", nl: "Wanneer deze voorwaarden gelden" },
    items: [
      { en: "These terms apply to every quote, order and agreement of Koodh. Terms of the customer do not apply, unless Koodh accepts them in writing.", nl: "Deze voorwaarden gelden voor elke offerte, opdracht en overeenkomst van Koodh. Voorwaarden van de klant gelden niet, tenzij Koodh ze schriftelijk aanvaardt." },
      { en: "If the quote or agreement says something else than these terms, the quote or agreement prevails.", nl: "Staat er in de offerte of overeenkomst iets anders dan in deze voorwaarden, dan geldt de offerte of overeenkomst." },
      { en: "If a provision is void or is annulled, the rest stays in force. We then replace that provision with one that comes as close as possible to what was meant.", nl: "Is een bepaling nietig of wordt ze vernietigd, dan blijft de rest gelden. We vervangen die bepaling dan door een bepaling die zo dicht mogelijk bij de bedoeling ligt." },
    ],
  },
  {
    h: { en: "Quotes, prices and the price calculator", nl: "Offertes, prijzen en de prijscalculator" },
    items: [
      { en: "A quote is valid for 30 days, unless it says otherwise. Koodh is not bound by a quote that contains an obvious mistake.", nl: "Een offerte is 30 dagen geldig, tenzij er iets anders in staat. Koodh is niet gebonden aan een offerte met een kennelijke vergissing of fout." },
      { en: "Prices on the website and the result of the price calculator are an indication. Only the quote you accept is binding.", nl: "Prijzen op de website en de uitkomst van de prijscalculator zijn een indicatie. Alleen de offerte die je aanvaardt, is bindend." },
      { en: "Monthly prices on the website are shown per month for convenience. Subscriptions are invoiced per quarter, in advance.", nl: "Maandprijzen op de website tonen we per maand voor het gemak. Abonnementen factureren we per kwartaal, vooraf." },
      { en: "The price for associations and non-profit organisations (Koodh Club) only applies with proof of that status. Without proof, the regular price applies.", nl: "De prijs voor verenigingen en vzw’s (Koodh Club) geldt alleen met een bewijs van die status. Zonder bewijs geldt de gewone prijs." },
    ],
  },
  {
    h: { en: "VAT", nl: "Btw" },
    items: [
      { en: "Koodh uses the Dutch small businesses scheme (kleineondernemersregeling, KOR). We therefore charge no VAT, and the prices you see are the prices you pay. Our invoices state: “Factuur vrijgesteld van OB o.g.v. artikel 25 Wet OB”.", nl: "Koodh maakt gebruik van de kleineondernemersregeling (KOR). We rekenen daarom geen btw, en de prijzen die je ziet zijn de prijzen die je betaalt. Op onze facturen staat: ‘Factuur vrijgesteld van OB o.g.v. artikel 25 Wet OB’." },
      { en: "If Koodh stops using this scheme, or has to charge VAT by law, we tell you in advance. From then on VAT is added to the prices. A consumer may then end the agreement as in the article on price changes.", nl: "Stopt Koodh met deze regeling, of moeten we volgens de wet toch btw rekenen, dan laten we je dat vooraf weten. Vanaf dan komt de btw bovenop de prijzen. Een consument mag de overeenkomst dan beëindigen zoals in het artikel over prijswijzigingen staat." },
    ],
  },
  {
    h: { en: "How an agreement is made", nl: "Hoe een overeenkomst ontstaat" },
    items: [
      { en: "An agreement is made when you accept a quote, in writing or by e-mail, or when Koodh starts the work at your request.", nl: "Een overeenkomst ontstaat als je een offerte aanvaardt, schriftelijk of per mail, of als Koodh op jouw vraag aan het werk begint." },
      { en: "Changes to an agreement only count when both parties agree to them in writing or by e-mail.", nl: "Wijzigingen in een overeenkomst gelden pas als beide partijen ermee instemmen, schriftelijk of per mail." },
    ],
  },
  {
    h: { en: "Right of withdrawal for consumers", nl: "Herroepingsrecht voor consumenten" },
    items: [
      { en: "A consumer who orders at a distance may withdraw from the agreement within 14 days after it was made, without giving a reason. Mail us at " + site.email + ".", nl: "Een consument die op afstand bestelt, mag de overeenkomst binnen 14 dagen nadat ze gesloten is herroepen, zonder reden. Mail ons daarvoor op " + site.email + "." },
      { en: "If you ask us to start within those 14 days, you pay for the part we already did when you withdraw. Once the service has been fully delivered with your consent, the right of withdrawal ends.", nl: "Vraag je ons om binnen die 14 dagen te beginnen, dan betaal je bij herroeping het deel dat we al gedaan hebben. Is de dienst met jouw toestemming volledig geleverd, dan vervalt het herroepingsrecht." },
      { en: "A business customer has no right of withdrawal.", nl: "Een zakelijke klant heeft geen herroepingsrecht." },
    ],
  },
  {
    h: { en: "How we do the work", nl: "Hoe we het werk doen" },
    items: [
      { en: "Koodh does the work to the best of its knowledge and ability. Koodh promises effort, not a specific result, unless the agreement explicitly promises a result.", nl: "Koodh doet het werk naar beste kunnen en weten. Koodh belooft een inspanning, geen bepaald resultaat, tenzij de overeenkomst uitdrukkelijk een resultaat belooft." },
      { en: "Dates and delivery times are targets, not deadlines, unless agreed otherwise in writing. If we expect to be late, we tell you.", nl: "Data en levertijden zijn streefdata, geen fatale termijnen, tenzij schriftelijk anders afgesproken. Verwachten we later te zijn, dan laten we je dat weten." },
      { en: "You give us on time what we need: texts, photos, logins and answers. If you don’t, the planning can shift and extra work can be charged.", nl: "Je bezorgt ons op tijd wat we nodig hebben: teksten, foto’s, toegang en antwoorden. Gebeurt dat niet, dan kan de planning verschuiven en kan extra werk aangerekend worden." },
      { en: "Koodh may use third parties for the work. Koodh remains your point of contact.", nl: "Koodh mag derden inschakelen voor het werk. Koodh blijft je aanspreekpunt." },
    ],
  },
  {
    h: { en: "Websites: delivery, approval and extra work", nl: "Websites: oplevering, goedkeuring en meerwerk" },
    items: [
      { en: "When a website is ready, you have 14 days to test it and report defects. Without a report within that time, or once the site goes live, the website counts as approved.", nl: "Als een website klaar is, heb je 14 dagen om ze te testen en gebreken te melden. Meld je binnen die tijd niets, of gaat de site live, dan geldt de website als goedgekeurd." },
      { en: "Small defects that don’t stop the website from being used are no reason to refuse it. We fix them as soon as possible.", nl: "Kleine gebreken die het gebruik van de website niet verhinderen, zijn geen reden om ze te weigeren. Die lossen we zo snel mogelijk op." },
      { en: `Work outside the quote is extra work. We only do it after your agreement, at ${p.siteHour} euro per hour for changes to a website and ${p.customHour} euro per hour for custom development, unless agreed otherwise.`, nl: `Werk buiten de offerte is meerwerk. Dat doen we pas na je akkoord, aan ${p.siteHour} euro per uur voor aanpassingen aan een website en ${p.customHour} euro per uur voor ontwikkeling op maat, tenzij anders afgesproken.` },
    ],
  },
  {
    h: { en: "Subscriptions, hosting and support contracts", nl: "Abonnementen, hosting en supportcontracten" },
    items: [
      { en: "Subscriptions (such as hosting, Clara, support contracts and licences) run for the period in the quote, at least one quarter. After that they renew automatically per quarter.", nl: "Abonnementen (zoals hosting, Clara, supportcontracten en licenties) lopen voor de periode in de offerte, minstens één kwartaal. Daarna worden ze automatisch per kwartaal verlengd." },
      { en: "A business customer can end a subscription by mail, at the latest one month before the end of a quarter.", nl: "Een zakelijke klant kan een abonnement per mail opzeggen, uiterlijk één maand voor het einde van een kwartaal." },
      { en: "A consumer can end a subscription after the first period at any time, with one month’s notice. Anything already paid for the months after that is refunded.", nl: "Een consument kan een abonnement na de eerste periode op elk moment opzeggen, met een opzegtermijn van één maand. Wat al betaald is voor de maanden daarna, betalen we terug." },
      { en: "A support contract that comes with a website package (for example the first year with Koodh Plus, or three years with Koodh Signature) continues after that period at the price in the quote, unless you end it.", nl: "Een supportcontract dat bij een websitepakket hoort (bijvoorbeeld het eerste jaar bij Koodh Plus, of drie jaar bij Koodh Signature), loopt na die periode door aan de prijs in de offerte, tenzij je het opzegt." },
      { en: "Licences of third parties (such as Microsoft 365, Claude and Xink) can have their own minimum terms. Those terms apply as well, and we name them in the quote.", nl: "Licenties van derden (zoals Microsoft 365, Claude en Xink) kunnen een eigen minimale looptijd hebben. Die looptijd geldt dan ook, en we vermelden ze in de offerte." },
    ],
  },
  {
    h: { en: "Support and outages", nl: "Support en storingen" },
    items: [
      { en: `You report an outage or question by mail to ${site.email}. The response times on our website (within the hour for an outage, within 4 hours for a question) are targets during our working hours, unless your package includes weekend support. They are not a guarantee.`, nl: `Je meldt een storing of vraag per mail op ${site.email}. De reactietijden op onze website (binnen het uur bij een storing, binnen 4 uur bij een vraag) zijn streeftijden tijdens onze werkuren, tenzij je pakket weekendsupport bevat. Ze zijn geen garantie.` },
      { en: `Without a support contract you pay the hours we spend, at ${p.remoteHour} euro per hour. If we cannot fix the problem, you don’t pay for those hours.`, nl: `Zonder supportcontract betaal je de uren die we erin steken, aan ${p.remoteHour} euro per uur. Krijgen we het probleem niet opgelost, dan betaal je die uren niet.` },
      { en: "Problems caused by the customer, by third parties or by software Koodh does not manage, fall outside a support contract and are charged per hour.", nl: "Problemen die de klant, derden of software die Koodh niet beheert veroorzaken, vallen buiten een supportcontract en rekenen we per uur aan." },
      { en: "The details are in our service level agreement (SLA) on koodh.com/en/sla, which is part of these terms.", nl: "De details staan in onze service level agreement (SLA) op koodh.com/sla, die deel uitmaakt van deze voorwaarden." },
    ],
  },
  {
    h: { en: "Availability, maintenance and backups", nl: "Beschikbaarheid, onderhoud en back-ups" },
    items: [
      { en: "Koodh does its best to keep websites and services available, but cannot guarantee they are never down. Maintenance happens at quiet times where possible, and we announce larger maintenance in advance.", nl: "Koodh doet haar best om websites en diensten beschikbaar te houden, maar kan niet garanderen dat ze nooit onbereikbaar zijn. Onderhoud doen we waar mogelijk op rustige momenten, en groter onderhoud kondigen we vooraf aan." },
      { en: "Backups are made as described in your package. They are an extra safety net. You remain responsible for keeping your own copy of important content.", nl: "Back-ups maken we zoals in je pakket beschreven. Ze zijn een extra vangnet. Je blijft zelf verantwoordelijk voor een eigen kopie van belangrijke inhoud." },
    ],
  },
  {
    h: { en: "Services of third parties", nl: "Diensten van derden" },
    items: [
      { en: "Some services come from third parties, such as Microsoft (Microsoft 365), Anthropic (Claude), Xink, ZeroTier, Hetzner and domain registries. Their terms apply to those services too, and you accept them when you use them.", nl: "Sommige diensten komen van derden, zoals Microsoft (Microsoft 365), Anthropic (Claude), Xink, ZeroTier, Hetzner en registers van domeinnamen. Voor die diensten gelden ook hun voorwaarden, en die aanvaard je wanneer je ze gebruikt." },
      { en: "If a third party changes its prices, conditions or service, Koodh may pass this on. Koodh is not liable for outages, changes or the ending of services of third parties.", nl: "Wijzigt een derde zijn prijzen, voorwaarden of dienst, dan mag Koodh dat doorrekenen. Koodh is niet aansprakelijk voor storingen, wijzigingen of het stopzetten van diensten van derden." },
      { en: "Clara Monitor needs a ZeroTier network. ZeroTier’s free plan is only for personal, non-commercial use. A business needs a paid ZeroTier plan, which it pays to ZeroTier itself.", nl: "Clara Monitor heeft een ZeroTier-netwerk nodig. Het gratis plan van ZeroTier is alleen voor persoonlijk, niet-commercieel gebruik. Een bedrijf heeft een betaald ZeroTier-plan nodig, dat het zelf aan ZeroTier betaalt." },
    ],
  },
  {
    h: { en: "AI, connections and penetration tests", nl: "AI, koppelingen en pentesten" },
    items: [
      { en: "Koodh only connects Claude to Microsoft 365 and Clara, with MCP connectors that reach only what is needed and sign in with your own account.", nl: "Koodh koppelt Claude alleen aan Microsoft 365 en Clara, met MCP-koppelingen die alleen aan wat nodig is kunnen en aanmelden met je eigen account." },
      { en: "AI can make mistakes. Check what Claude prepares or changes before you use or publish it. You remain responsible for what you let Claude do through these connections.", nl: "AI kan fouten maken. Kijk na wat Claude voorbereidt of aanpast voordat je het gebruikt of publiceert. Je blijft zelf verantwoordelijk voor wat je Claude via deze koppelingen laat doen." },
      { en: "Koodh only carries out a penetration test on systems of the customer, after written permission and with a scope agreed in advance. A test reduces risks but cannot guarantee that a system is free of weak spots.", nl: "Koodh voert een pentest alleen uit op systemen van de klant, na schriftelijke toestemming en met een vooraf afgesproken afbakening. Een test verkleint risico’s, maar kan niet garanderen dat een systeem vrij is van zwakke plekken." },
    ],
  },
  {
    h: { en: "What we expect from you", nl: "Wat we van jou verwachten" },
    items: [
      { en: "You make sure you have the rights to the texts, photos, logos and other material you give us, and that it breaks no law. You indemnify Koodh against claims of third parties about that material.", nl: "Je zorgt dat je de rechten hebt op de teksten, foto’s, logo’s en ander materiaal dat je ons bezorgt, en dat het geen wet overtreedt. Je vrijwaart Koodh tegen aanspraken van derden over dat materiaal." },
      { en: "You keep passwords and access codes secret and tell us straight away if you think someone else knows them.", nl: "Je houdt wachtwoorden en toegangscodes geheim en laat het ons meteen weten als je denkt dat iemand anders ze kent." },
      { en: "You don’t use our services for anything illegal, for spam or in a way that harms other customers. If you do, Koodh may block the service.", nl: "Je gebruikt onze diensten niet voor iets wat onwettig is, voor spam of op een manier die andere klanten schaadt. Gebeurt dat toch, dan mag Koodh de dienst blokkeren." },
    ],
  },
  {
    h: { en: "Payment", nl: "Betaling" },
    items: [
      { en: "Invoices must be paid within 14 days, unless the invoice says otherwise. Questions about invoices go to " + site.paymentsEmail + ".", nl: "Facturen betaal je binnen 14 dagen, tenzij er op de factuur iets anders staat. Vragen over facturen stuur je naar " + site.paymentsEmail + "." },
      { en: "If a business customer pays late, it owes the statutory commercial interest and the collection costs, without a reminder being needed.", nl: "Betaalt een zakelijke klant te laat, dan is die de wettelijke handelsrente en de incassokosten verschuldigd, zonder dat een herinnering nodig is." },
      { en: "If a consumer pays late, we first send a reminder with 14 more days to pay. After that, the statutory interest and the collection costs allowed by law are due.", nl: "Betaalt een consument te laat, dan sturen we eerst een herinnering met nog 14 dagen om te betalen. Daarna zijn de wettelijke rente en de incassokosten die de wet toelaat verschuldigd." },
      { en: "If an invoice remains unpaid after a reminder, Koodh may suspend the service, for example by taking a website offline, until it is paid.", nl: "Blijft een factuur na een herinnering onbetaald, dan mag Koodh de dienst opschorten, bijvoorbeeld door een website offline te halen, tot er betaald is." },
    ],
  },
  {
    h: { en: "Price changes", nl: "Prijswijzigingen" },
    items: [
      { en: "Koodh may change the prices of subscriptions, for example once a year. We announce this at least one month in advance.", nl: "Koodh mag de prijzen van abonnementen wijzigen, bijvoorbeeld één keer per jaar. We kondigen dat minstens één maand vooraf aan." },
      { en: "A consumer who does not agree with a price increase may end the subscription from the day the new price applies. A price increase within three months after the agreement was made always gives a consumer the right to dissolve the agreement.", nl: "Een consument die niet akkoord gaat met een prijsverhoging, mag het abonnement opzeggen tegen de dag waarop de nieuwe prijs ingaat. Een prijsverhoging binnen drie maanden na het sluiten van de overeenkomst geeft een consument altijd het recht om de overeenkomst te ontbinden." },
    ],
  },
  {
    h: { en: "Ownership", nl: "Eigendom" },
    items: [
      { en: "Clara and all other software, tools and know-how of Koodh remain the property of Koodh. You get the right to use them for as long as your subscription runs.", nl: "Clara en alle andere software, hulpmiddelen en kennis van Koodh blijven eigendom van Koodh. Je krijgt het recht ze te gebruiken zolang je abonnement loopt." },
      { en: "Once everything has been paid, you get a lasting, non-exclusive right to use the design and the custom code of your website for your own website. Other rights stay with Koodh, unless agreed otherwise in writing.", nl: "Zodra alles betaald is, krijg je een blijvend, niet-exclusief recht om het ontwerp en de maatwerkcode van je website te gebruiken voor je eigen website. Andere rechten blijven bij Koodh, tenzij schriftelijk anders afgesproken." },
      { en: "Your own content stays yours. Koodh may show work it made for you on its website and in its portfolio, unless you object to this.", nl: "Je eigen inhoud blijft van jou. Koodh mag werk dat ze voor je maakte tonen op haar website en in haar portfolio, tenzij je daar bezwaar tegen maakt." },
    ],
  },
  {
    h: { en: "Liability", nl: "Aansprakelijkheid" },
    items: [
      { en: "Koodh is only liable for direct damage that results from a shortcoming that can be attributed to Koodh.", nl: "Koodh is alleen aansprakelijk voor rechtstreekse schade die het gevolg is van een tekortkoming die aan Koodh toe te rekenen is." },
      { en: "Koodh is not liable for indirect damage, such as lost profit, lost revenue, consequential damage, loss of data or damage caused by third parties.", nl: "Koodh is niet aansprakelijk voor onrechtstreekse schade, zoals gederfde winst, gemiste omzet, gevolgschade, verlies van gegevens of schade door derden." },
      { en: "The liability of Koodh is limited to the amount invoiced for the order concerned. For subscriptions, it is limited to the amount invoiced in the 12 months before the damage occurred.", nl: "De aansprakelijkheid van Koodh is beperkt tot het bedrag dat voor de betrokken opdracht gefactureerd is. Bij abonnementen is ze beperkt tot het bedrag dat in de 12 maanden voor het ontstaan van de schade gefactureerd is." },
      { en: "These limits do not apply to damage caused by intent or deliberate recklessness of Koodh, nor where mandatory law for consumers does not allow them.", nl: "Deze beperkingen gelden niet bij opzet of bewuste roekeloosheid van Koodh, en ook niet voor zover dwingend recht voor consumenten ze niet toelaat." },
      { en: "A business customer must report damage within 30 days after discovering it. Claims of business customers expire one year after the damage was discovered.", nl: "Een zakelijke klant meldt schade binnen 30 dagen nadat die ontdekt werd. Vorderingen van zakelijke klanten vervallen één jaar nadat de schade ontdekt werd." },
    ],
  },
  {
    h: { en: "Force majeure", nl: "Overmacht" },
    items: [
      { en: "Koodh is not liable when it cannot meet an obligation because of force majeure, such as outages at data centres or suppliers, power or internet failures, cyber attacks, illness, government measures or extreme weather.", nl: "Koodh is niet aansprakelijk als ze een verplichting niet kan nakomen door overmacht, zoals storingen bij datacenters of leveranciers, uitval van stroom of internet, cyberaanvallen, ziekte, overheidsmaatregelen of extreem weer." },
      { en: "If force majeure lasts longer than 60 days, both parties may end the agreement. What was already delivered is paid for.", nl: "Duurt de overmacht langer dan 60 dagen, dan mogen beide partijen de overeenkomst beëindigen. Wat al geleverd is, wordt betaald." },
    ],
  },
  {
    h: { en: "Privacy and data", nl: "Privacy en gegevens" },
    items: [
      { en: "Koodh handles personal data according to the General Data Protection Regulation (GDPR). When Koodh stores or processes personal data for you, for example on a website or in Microsoft 365, Koodh is your processor and we make a data processing agreement on request.", nl: "Koodh gaat met persoonsgegevens om volgens de Algemene verordening gegevensbescherming (AVG). Bewaart of verwerkt Koodh persoonsgegevens voor jou, bijvoorbeeld op een website of in Microsoft 365, dan is Koodh je verwerker en sluiten we op verzoek een verwerkersovereenkomst." },
      { en: "Websites run on servers in the Netherlands, with a reserve copy in Belgium and uploads from Germany, all within the European Union.", nl: "Websites draaien op servers in Nederland, met een reservekopie in België en uploads vanuit Duitsland, allemaal binnen de Europese Unie." },
      { en: "Koodh keeps confidential what it learns about your business and does not share it with others, unless the law requires it.", nl: "Koodh houdt vertrouwelijk wat ze over je bedrijf te weten komt en deelt dat niet met anderen, tenzij de wet het vereist." },
    ],
  },
  {
    h: { en: "When an agreement ends", nl: "Als een overeenkomst eindigt" },
    items: [
      { en: "When an agreement ends, you can ask for a copy of your content and data within 30 days. After that, Koodh may delete it.", nl: "Als een overeenkomst eindigt, kun je binnen 30 dagen een kopie van je inhoud en gegevens vragen. Daarna mag Koodh ze verwijderen." },
      { en: "Moving a website or service to another provider is done at a tailored price, which we agree in advance.", nl: "Een website of dienst verhuizen naar een andere aanbieder doen we aan een prijs op maat, die we vooraf afspreken." },
      { en: "Koodh may end an agreement straight away if the customer goes bankrupt, applies for a suspension of payments or seriously breaks these terms.", nl: "Koodh mag een overeenkomst meteen beëindigen als de klant failliet gaat, uitstel van betaling aanvraagt of deze voorwaarden ernstig schendt." },
    ],
  },
  {
    h: { en: "Complaints", nl: "Klachten" },
    items: [
      { en: `Not happy? Mail ${site.email} with a clear description. We answer within 14 days, or tell you within that time when you can expect an answer.`, nl: `Niet tevreden? Mail ${site.email} met een duidelijke omschrijving. We antwoorden binnen 14 dagen, of laten je binnen die tijd weten wanneer je een antwoord mag verwachten.` },
    ],
  },
  {
    h: { en: "Applicable law and disputes", nl: "Toepasselijk recht en geschillen" },
    items: [
      { en: "Dutch law applies to these terms and all agreements with Koodh. A consumer keeps the protection of the mandatory rules of the country where they live.", nl: "Op deze voorwaarden en alle overeenkomsten met Koodh is Nederlands recht van toepassing. Een consument behoudt de bescherming van de dwingende regels van het land waar die woont." },
      { en: "Disputes with business customers go to the District Court of Oost-Brabant. A consumer may also go to the court of their own place of residence.", nl: "Geschillen met zakelijke klanten gaan naar de rechtbank Oost-Brabant. Een consument mag ook naar de rechter van zijn eigen woonplaats." },
    ],
  },
  {
    h: { en: "Changes to these terms", nl: "Wijzigingen van deze voorwaarden" },
    items: [
      { en: "Koodh may change these terms. We announce changes at least one month before they apply. If a change is to your disadvantage, you may end your subscription before it applies.", nl: "Koodh mag deze voorwaarden wijzigen. We kondigen wijzigingen minstens één maand vooraf aan. Is een wijziging in je nadeel, dan mag je je abonnement opzeggen voordat ze ingaat." },
      { en: "These terms are available in Dutch and English. If they differ, the Dutch version prevails.", nl: "Deze voorwaarden bestaan in het Nederlands en het Engels. Bij verschil geldt de Nederlandse versie." },
    ],
  },
];
