import type { T } from "./i18n";
import { site } from "./site";

/** Cookie policy. Keep it in step with what the site really stores (components/Mode.tsx, Logo.tsx, Consent.tsx). */
export const cookiesUpdated = { en: "19 December 2026", nl: "19 december 2026" } as T;

export const cookiePolicy: { h: T; items: T[] }[] = [
  {
    h: { en: "In short", nl: "Kort samengevat" },
    items: [
      { en: "This website does not track you. We use no analytics, no advertising cookies and no social media pixels.", nl: "Deze website volgt je niet. We gebruiken geen statistieken, geen advertentiecookies en geen pixels van sociale media." },
      { en: "We only store a few small things in your browser that the site needs to work, such as your choice between private and business.", nl: "We bewaren alleen een paar kleine dingen in je browser die de site nodig heeft om te werken, zoals je keuze tussen particulier en bedrijf." },
      { en: "Videos from YouTube or Vimeo in our news items only load after you allow external content, because those services place their own cookies.", nl: "Video’s van YouTube of Vimeo in onze nieuwsberichten laden pas nadat je externe inhoud toestaat, want die diensten plaatsen eigen cookies." },
    ],
  },
  {
    h: { en: "What cookies and local storage are", nl: "Wat cookies en lokale opslag zijn" },
    items: [
      { en: "Cookies are small text files a website stores in your browser. Local storage and session storage work in a similar way. In this policy we call all of them “cookies”.", nl: "Cookies zijn kleine tekstbestanden die een website in je browser bewaart. Lokale opslag (local storage) en sessieopslag (session storage) werken op een gelijkaardige manier. In dit beleid noemen we ze allemaal ‘cookies’." },
    ],
  },
  {
    h: { en: "Necessary cookies we use", nl: "Noodzakelijke cookies die we gebruiken" },
    items: [
      { en: "“koodh-mode” (local storage, kept until you delete it): remembers whether you look at the site as a private person or as a business, so you see the right plans and texts on every page.", nl: "‘koodh-mode’ (lokale opslag, blijft tot je ze wist): onthoudt of je de site bekijkt als particulier of als bedrijf, zodat je op elke pagina de juiste pakketten en teksten ziet." },
      { en: "“koodh-consent” (local storage, kept for 12 months): remembers your choice in the cookie banner, so we don’t ask again on every page.", nl: "‘koodh-consent’ (lokale opslag, 12 maanden bewaard): onthoudt je keuze in de cookiebanner, zodat we niet op elke pagina opnieuw vragen." },
      { en: "“koodh-scan-key” (local storage, kept until you delete it): only stored once you choose the full security scan. It keeps the code on your website valid for your next scan.", nl: "‘koodh-scan-key’ (lokale opslag, blijft tot je ze wist): pas bewaard als je de volledige beveiligingsscan kiest. Zo blijft de code op je website geldig voor je volgende scan." },
      { en: "“logo” (session storage, deleted when you close the tab): makes sure our logo animation plays only once per visit.", nl: "‘logo’ (sessieopslag, verdwijnt als je het tabblad sluit): zorgt dat de animatie van ons logo maar één keer per bezoek speelt." },
      { en: "These cookies are needed for the site to work as you expect. They contain no personal data, are not shared with anyone and need no consent.", nl: "Deze cookies zijn nodig om de site te laten werken zoals je verwacht. Ze bevatten geen persoonsgegevens, worden met niemand gedeeld en vragen geen toestemming." },
    ],
  },
  {
    h: { en: "External content", nl: "Externe inhoud" },
    items: [
      { en: "Some news items contain a video from YouTube (via youtube-nocookie.com) or Vimeo. When such a video loads, that service can place cookies and receive data such as your IP address. Its own privacy and cookie policy applies.", nl: "Sommige nieuwsberichten bevatten een video van YouTube (via youtube-nocookie.com) of Vimeo. Laadt zo’n video, dan kan die dienst cookies plaatsen en gegevens zoals je IP-adres ontvangen. Daarvoor geldt het privacy- en cookiebeleid van die dienst." },
      { en: "That is why these videos only load when you choose “Allow all” in the cookie banner, or click “Show video” on the video itself.", nl: "Daarom laden deze video’s pas als je in de cookiebanner ‘Alles toestaan’ kiest, of op de video zelf op ‘Video tonen’ klikt." },
      { en: "Photos on this site are delivered through our own server. Fonts are hosted by us. Neither places cookies from third parties.", nl: "Foto’s op deze site leveren we via onze eigen server. Lettertypes hosten we zelf. Geen van beide plaatst cookies van derden." },
    ],
  },
  {
    h: { en: "Clara and other websites", nl: "Clara en andere websites" },
    items: [
      { en: `Signing in to Clara happens on ${site.claraUrl.replace("https://", "")}. That web app uses its own cookies to keep you signed in. They are necessary for signing in and are not used to follow you.`, nl: `Aanmelden op Clara gebeurt op ${site.claraUrl.replace("https://", "")}. Die web app gebruikt eigen cookies om je aangemeld te houden. Ze zijn nodig om aan te melden en worden niet gebruikt om je te volgen.` },
      { en: "Links to other websites, such as Koodh Media Group or the sites of our customers, lead to sites with their own cookie policy.", nl: "Links naar andere websites, zoals Koodh Media Group of de sites van onze klanten, leiden naar sites met een eigen cookiebeleid." },
    ],
  },
  {
    h: { en: "Changing your choice", nl: "Je keuze wijzigen" },
    items: [
      { en: "You can change your choice at any time via “Cookie settings” at the bottom of every page.", nl: "Je kunt je keuze altijd wijzigen via ‘Cookie-instellingen’ onderaan elke pagina." },
      { en: "You can also delete cookies and local storage in the settings of your browser. The site keeps working; it only forgets your choices.", nl: "Je kunt cookies en lokale opslag ook wissen in de instellingen van je browser. De site blijft werken; ze vergeet alleen je keuzes." },
    ],
  },
  {
    h: { en: "The contact form", nl: "Het contactformulier" },
    items: [
      { en: "What you send through the contact form reaches us by e-mail. We only use it to answer you and do not use it for marketing. The form places no cookies.", nl: "Wat je via het contactformulier verstuurt, komt per mail bij ons aan. We gebruiken het alleen om je te antwoorden en niet voor marketing. Het formulier plaatst geen cookies." },
    ],
  },
  {
    h: { en: "Rules and questions", nl: "Regels en vragen" },
    items: [
      { en: "This policy follows the Dutch Telecommunications Act (article 11.7a), the rules for cookies in Belgium and the General Data Protection Regulation (GDPR).", nl: "Dit beleid volgt de Nederlandse Telecommunicatiewet (artikel 11.7a), de regels voor cookies in België en de Algemene verordening gegevensbescherming (AVG)." },
      { en: `If we start using other cookies, we update this policy first and ask for your consent where needed. Questions? Mail ${site.email}.`, nl: `Gaan we andere cookies gebruiken, dan passen we eerst dit beleid aan en vragen we waar nodig je toestemming. Vragen? Mail naar ${site.email}.` },
    ],
  },
];
