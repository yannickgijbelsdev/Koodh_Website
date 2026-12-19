"use client";
import { useSyncExternalStore } from "react";
import type { Lang } from "@/lib/i18n";

/**
 * Private customer or business. Prices are the same for both (Koodh uses the Dutch small
 * businesses scheme, KOR, so no VAT is charged); the choice changes which plans and texts
 * you see. It is kept in the browser and set on <html data-mode> before the first paint.
 */
export type Mode = "private" | "business";
const KEY = "koodh-mode";

export const modeScript = `try{document.documentElement.dataset.mode=localStorage.getItem("${KEY}")==="business"?"business":"private"}catch(e){document.documentElement.dataset.mode="private"}`;

const read = (): Mode => (typeof document !== "undefined" && document.documentElement.dataset.mode === "business" ? "business" : "private");
const listen = (cb: () => void) => {
  addEventListener("koodh-mode", cb);
  return () => removeEventListener("koodh-mode", cb);
};
export const useMode = () => useSyncExternalStore(listen, read, () => "private" as Mode);

export function setMode(m: Mode) {
  document.documentElement.dataset.mode = m;
  try { localStorage.setItem(KEY, m); } catch {}
  dispatchEvent(new Event("koodh-mode"));
}

const tx = {
  label: { en: "I'm buying as", nl: "Ik koop als" },
  private: { en: "Private person", nl: "Particulier" },
  business: { en: "Business", nl: "Bedrijf" },
};

/** The switch. It can sit on as many places as you like; they all stay in step. */
export function ModeSwitch({ lang, className = "" }: { lang: Lang; note?: boolean; className?: string }) {
  const mode = useMode();
  return (
    <div className={`mode ${className}`}>
      <div className="mode-sw" role="radiogroup" aria-label={tx.label[lang]}>
        {(["private", "business"] as Mode[]).map((m) => (
          <button key={m} type="button" role="radio" aria-checked={mode === m} onClick={() => setMode(m)}>{tx[m][lang]}</button>
        ))}
      </div>
    </div>
  );
}
