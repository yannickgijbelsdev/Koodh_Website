"use client";
import Link from "next/link";
import { useState } from "react";
import { href, type Lang } from "@/lib/i18n";
import type { Mode } from "./Mode";

const tx = {
  open: { en: "Request this quote", nl: "Vraag deze offerte aan" },
  name: { en: "Name", nl: "Naam" },
  email: { en: "E-mail", nl: "E-mail" },
  phone: { en: "Phone (optional)", nl: "Telefoon (optioneel)" },
  company: { en: "Company", nl: "Bedrijf" },
  message: { en: "Anything we should know? (optional)", nl: "Iets dat we moeten weten? (optioneel)" },
  send: { en: "Send request", nl: "Aanvraag versturen" },
  sending: { en: "Sending…", nl: "Versturen…" },
  done: { en: "Thank you. Your request has reached Koodh Support. We answer by e-mail.", nl: "Bedankt. Je aanvraag is bij Koodh Support binnen. We antwoorden per mail." },
  failed: { en: "Your request has not been sent. Send it through the contact form instead:", nl: "Je aanvraag is niet verstuurd. Stuur ze dan via het contactformulier:" },
  contact: { en: "Open the contact form", nl: "Open het contactformulier" },
  bad: { en: "Fill in your name and a valid e-mail address.", nl: "Vul je naam en een geldig e-mailadres in." },
};

type Props = { lang: Lang; mode: Mode; lines: string[]; once: string; month: string; year: string; combo: string; fallback: string };

/** The quote request at the bottom of the calculator: a few fields, sent straight to Noxdock via /api/quote. */
export default function QuoteForm({ lang, mode, lines, once, month, year, combo, fallback }: Props) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"idle" | "busy" | "done" | "error" | "bad">("idle");
  if (!open) return <button type="button" className="btn" onClick={() => setOpen(true)}>{tx.open[lang]}</button>;
  if (state === "done") return <p className="quote-done" role="status">{tx.done[lang]}</p>;
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    if (get("name").length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(get("email"))) return setState("bad");
    setState("busy");
    try {
      const r = await fetch("/api/quote", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: get("name"), email: get("email"), phone: get("phone"), company: get("company"), message: get("message"), website: get("website"),
          kind: mode, lang, combo, once, month, year, lines: lines.map((label) => ({ label })), page_url: location.href }),
      });
      setState(r.ok ? "done" : "error");
    } catch { setState("error"); }
  };
  return (
    <form className="quote-form" onSubmit={submit} noValidate>
      <label>{tx.name[lang]}<input name="name" autoComplete="name" required minLength={2} /></label>
      <label>{tx.email[lang]}<input name="email" type="email" autoComplete="email" required /></label>
      <label>{tx.phone[lang]}<input name="phone" type="tel" autoComplete="tel" /></label>
      {mode === "business" && <label>{tx.company[lang]}<input name="company" autoComplete="organization" /></label>}
      <label>{tx.message[lang]}<textarea name="message" rows={3} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      {state === "bad" && <p className="quote-err" role="alert">{tx.bad[lang]}</p>}
      {state === "error" && <p className="quote-err" role="alert">{tx.failed[lang]} <Link href={href(lang, `/contact?topic=website&msg=${encodeURIComponent(fallback)}`)}>{tx.contact[lang]}</Link></p>}
      <button type="submit" className="btn" disabled={state === "busy"}>{state === "busy" ? tx.sending[lang] : tx.send[lang]}</button>
    </form>
  );
}
