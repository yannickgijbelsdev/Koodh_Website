"use client";
import { useEffect, useRef } from "react";
import type { Lang } from "@/lib/i18n";
import PriceCalc, { type Preset } from "./PriceCalc";

const tx = {
  open: { en: "Not sure where to start? Work out your price", nl: "Weet je niet waar te beginnen? Bereken je prijs" },
  close: { en: "Close", nl: "Sluiten" },
};

/** A button that opens the price calculator in a pop-up. Also opens when the page address ends in #bereken. */
export default function CalcButton({ lang, className = "btn", preset, label }: { lang: Lang; className?: string; preset?: Preset; label?: string }) {
  const d = useRef<HTMLDialogElement>(null);
  const open = () => d.current?.showModal();
  useEffect(() => {
    if (location.hash === "#bereken") open();
  }, []);
  return (
    <>
      <button type="button" className={className} onClick={open}>{label ?? tx.open[lang]}</button>
      <dialog ref={d} className="calc-dialog" onClick={(e) => { if (e.target === d.current) d.current?.close(); }}>
        <button type="button" className="calc-close" onClick={() => d.current?.close()} aria-label={tx.close[lang]}>×</button>
        <PriceCalc lang={lang} preset={preset} />
      </dialog>
    </>
  );
}
