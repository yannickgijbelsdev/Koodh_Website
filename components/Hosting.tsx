"use client";
import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";

const tx = {
  visitor: { en: "Your visitor, anywhere in the world", nl: "Je bezoeker, waar ook ter wereld" },
  ok: { en: "Normal day", nl: "Normale dag" },
  down: { en: "If the Netherlands goes down", nl: "Als Nederland uitvalt" },
  nl: { en: "Netherlands", nl: "Nederland" },
  be: { en: "Belgium", nl: "België" },
  de: { en: "Germany", nl: "Duitsland" },
  nlRole: { en: "Your website runs here", nl: "Hier draait je website" },
  beRole: { en: "Reserve copy", nl: "Reservekopie" },
  deRole: { en: "Your media", nl: "Je media" },
  nlWhat: { en: "Pages, forms and your Clara", nl: "Pagina’s, formulieren en je Clara" },
  beWhat: { en: "A full copy of your site, kept up to date", nl: "Een volledige kopie van je site, steeds bijgewerkt" },
  media: [{ en: "Images", nl: "Afbeeldingen" }, { en: "Videos", nl: "Video’s" }, { en: "Audio", nl: "Audio" }],
  online: { en: "Online", nl: "Online" },
  offline: { en: "Offline", nl: "Offline" },
  standby: { en: "Standby", nl: "Stand-by" },
  takes: { en: "Takes over", nl: "Neemt over" },
  fast: { en: "Fast worldwide", nl: "Snel wereldwijd" },
  capOk: {
    en: "Your visitor opens your site in the Netherlands. Images, videos and audio come from Germany, so they load fast everywhere. Belgium keeps a copy ready.",
    nl: "Je bezoeker opent je site in Nederland. Afbeeldingen, video’s en audio komen uit Duitsland, zodat ze overal snel laden. België houdt een kopie klaar.",
  },
  capDown: {
    en: "If the Netherlands goes offline, Belgium takes over with the same copy. Your media keep coming from Germany, and we bring the Netherlands back up.",
    nl: "Valt Nederland uit, dan neemt België het over met dezelfde kopie. Je media blijven uit Duitsland komen, en wij zetten Nederland weer recht.",
  },
};

/** Where your website and media live, and what happens when the main server goes offline. Plays by itself until you pick a state. */
export default function Hosting({ lang }: { lang: Lang }) {
  const [down, setDown] = useState(false);
  const [auto, setAuto] = useState(true);
  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setDown((d) => !d), 5200);
    return () => clearInterval(t);
  }, [auto]);
  const pick = (d: boolean) => { setAuto(false); setDown(d); };

  return (
    <div className={`infra${down ? " is-down" : ""}`}>
      <div className="infra-tabs" role="group">
        <button type="button" aria-pressed={!down} onClick={() => pick(false)}>{tx.ok[lang]}</button>
        <button type="button" aria-pressed={down} onClick={() => pick(true)}>{tx.down[lang]}</button>
      </div>
      <p className="infra-visitor"><span className="dot" />{tx.visitor[lang]}</p>
      <svg className="infra-lines" viewBox="0 0 600 120" preserveAspectRatio="none" aria-hidden="true">
        <path className="ln l-nl" d="M300 0 C300 60 100 50 100 120" />
        <path className="ln l-be" d="M300 0 L300 120" />
        <path className="ln l-de" d="M300 0 C300 60 500 50 500 120" />
      </svg>
      <div className="infra-sites">
        <div className="site s-nl">
          <p className="st">{down ? tx.offline[lang] : tx.online[lang]}</p>
          <h3>{tx.nl[lang]}</h3><p className="rl">{tx.nlRole[lang]}</p><p className="wt">{tx.nlWhat[lang]}</p>
        </div>
        <div className="site s-be">
          <p className="st">{down ? tx.takes[lang] : tx.standby[lang]}</p>
          <h3>{tx.be[lang]}</h3><p className="rl">{tx.beRole[lang]}</p><p className="wt">{tx.beWhat[lang]}</p>
        </div>
        <div className="site s-de">
          <p className="st">{tx.fast[lang]}</p>
          <h3>{tx.de[lang]}</h3><p className="rl">{tx.deRole[lang]}</p>
          <ul className="wt">{tx.media.map((m) => <li key={m.en}>{m[lang]}</li>)}</ul>
        </div>
      </div>
      <p className="infra-cap" aria-live="polite">{down ? tx.capDown[lang] : tx.capOk[lang]}</p>
    </div>
  );
}
