import type { T } from "./i18n";

/** Short interface texts shared by several pages. */
export const ui = {
  skip: { en: "Skip to content", nl: "Naar de inhoud" },
  home: { en: "Koodh, back to the homepage", nl: "Koodh, terug naar de homepage" },
  menu: { en: "Menu", nl: "Menu" },
  close: { en: "Close", nl: "Sluiten" },
  langLabel: { en: "Language", nl: "Taal" },
  services: { en: "Services", nl: "Diensten" },
  work: { en: "Work", nl: "Werk" },
  pricing: { en: "Pricing", nl: "Prijzen" },
  news: { en: "News", nl: "Nieuws" },
  contact: { en: "Contact", nl: "Contact" },
  signIn: { en: "Sign in to Clara", nl: "Inloggen op Clara" },
  example: { en: "Example content", nl: "Voorbeeldinhoud" },
  readStory: { en: "Read the story", nl: "Lees het verhaal" },
  visit: { en: "Visit the site", nl: "Bekijk de site" },
} satisfies Record<string, T>;
