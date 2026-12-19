import type { Lang, T } from "@/lib/i18n";
import Split from "./Split";
import PageBg from "./PageBg";

export type Doc = { h: T; items: T[] }[];

/** A legal page: dark title block, then numbered articles with numbered paragraphs. */
export default function LegalDoc({ lang, title, updated, doc, intro }: { lang: Lang; title: T; updated: T; doc: Doc; intro?: T }) {
  const changed = { en: "Last changed on", nl: "Laatst gewijzigd op" };
  return (
    <>
      <section className="hero"><PageBg /><div className="wrap hero-plain"><Split as="h1" now text={title[lang]} /><p className="lead">{intro ? `${intro[lang]} ` : ""}{changed[lang]} {updated[lang]}.</p></div></section>
      <section className="wrap terms">
        <ol className="terms-list">
          {doc.map((a) => (
            <li key={a.h.en}>
              <h2>{a.h[lang]}</h2>
              <ol>{a.items.map((i) => <li key={i.en}>{i[lang]}</li>)}</ol>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
