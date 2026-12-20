/** Ready-made combinations for the price calculator and the home page. */
export type Preset = {
  has?: "new" | "have" | "none"; pkg?: string; host?: string; clara?: boolean;
  m365?: string; m365Users?: number; claude?: string; claudeSeats?: number; xink?: number; adds?: string[];
  /** Start with one simple question: what are you looking for? */
  ask?: boolean;
};
type T2 = { en: string; nl: string };
export const combos: { id: string; name: T2; why: T2; preset: Preset; bizOnly?: boolean }[] = [
  {
    id: "full", name: { en: "The full experience", nl: "De volledige ervaring" },
    why: {
      en: "A website, Clara, Microsoft 365 and Claude working together. Microsoft 365 sends your site’s mails to your customers, linked to your website and secure. Claude makes quick changes to your website when you ask, through Clara, and works in your Microsoft 365. Those are the only two connections we make for Claude, both well secured.",
      nl: "Een website, Clara, Microsoft 365 en Claude die samenwerken. Microsoft 365 verstuurt de mails van je site naar je klanten, gekoppeld aan je website en veilig. Claude past via Clara snel iets aan op je website als je dat vraagt, en werkt in je Microsoft 365. Meer koppelen we Claude niet, en beide koppelingen zijn goed beveiligd.",
    },
    preset: { has: "new", pkg: "plus", host: "go", clara: true, m365: "std", m365Users: 5, claude: "team", claudeSeats: 5, xink: 0, adds: ["campaigns"] },
  },
  {
    id: "radio", name: { en: "Radio and broadcast", nl: "Radio en broadcast" },
    why: {
      en: "Your station’s website with Clara Radio for the schedule and rundowns, and Clara Frames for graphics in your livestream.",
      nl: "De website van je zender met Clara Radio voor programmering en draaiboeken, en Clara Frames voor graphics in je livestream.",
    },
    preset: { has: "new", pkg: "pro", host: "go", clara: true, m365: "none", claude: "none", xink: 0, adds: ["radio", "frames"] },
  },
  {
    id: "start", name: { en: "Online fast", nl: "Snel online" },
    why: {
      en: "A one-pager with your own e-mail address through Microsoft 365. Small to start, easy to grow.",
      nl: "Een onepager met je eigen e-mailadres via Microsoft 365. Klein om te starten, makkelijk om uit te breiden.",
    },
    preset: { has: "new", pkg: "one", host: "lite", clara: true, m365: "basic", m365Users: 1, claude: "none", xink: 0, adds: [] },
  },
  {
    id: "office", name: { en: "Office without a new website", nl: "Kantoor, zonder nieuwe website" },
    why: {
      en: "Microsoft 365 for your team, one e-mail signature for everyone, and Claude to take work off your hands.",
      nl: "Microsoft 365 voor je team, één e-mailhandtekening voor iedereen en Claude om werk uit handen te nemen.",
    },
    preset: { has: "none", m365: "std", m365Users: 10, claude: "team", claudeSeats: 3, xink: 10, adds: [] },
    bizOnly: true,
  },
];
