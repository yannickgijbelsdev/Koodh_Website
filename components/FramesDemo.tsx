"use client";
import { photos } from "@/lib/photos";
import Image from "next/image";
import { useState } from "react";
import type { Lang } from "@/lib/i18n";
import { ui } from "@/lib/ui";

const tx = {
  h: { en: "Try it with your own name", nl: "Probeer het met je eigen naam" },
  name: { en: "Name", nl: "Naam" },
  role: { en: "What people should know", nl: "Wat mensen moeten weten" },
  n0: { en: "Your guest", nl: "Jouw gast" },
  r0: { en: "Live from your event", nl: "Live vanaf je evenement" },
  on: { en: "Show on screen", nl: "Toon in beeld" },
  off: { en: "Take off screen", nl: "Haal uit beeld" },
  alt: { en: "A presenter in a radio studio", nl: "Een presentator in een radiostudio" },
};

export default function FramesDemo({ lang }: { lang: Lang }) {
  const [on, setOn] = useState(true);
  const [name, setName] = useState(tx.n0[lang]);
  const [role, setRole] = useState(tx.r0[lang]);
  return (
    <section className="frames wrap" aria-labelledby="frames-h">
      <div className="frames-ctl">
        <h2 id="frames-h">{tx.h[lang]}</h2>
        <label htmlFor="f-name">{tx.name[lang]}</label>
        <input id="f-name" value={name} maxLength={32} onChange={(e) => setName(e.target.value)} autoComplete="off" />
        <label htmlFor="f-role">{tx.role[lang]}</label>
        <input id="f-role" value={role} maxLength={44} onChange={(e) => setRole(e.target.value)} autoComplete="off" />
        <button className="btn" onClick={() => setOn(!on)}>{on ? tx.off[lang] : tx.on[lang]}</button>
        <p className="small">{ui.example[lang]}</p>
      </div>
      <div className="screen">
        <Image src={photos.live} alt={tx.alt[lang]} fill sizes="(max-width: 900px) 100vw, 800px" />
        <div className={on ? "third on" : "third"} aria-hidden={!on}><strong>{name || " "}</strong><span>{role || " "}</span></div>
      </div>
    </section>
  );
}
