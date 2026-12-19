/** A heading whose words rise out of their own line. Plain text for search engines and screen readers. */
export default function Split({ text, as: Tag = "h2", now, className, lang, id }: { text: string; as?: "h1" | "h2" | "p"; now?: boolean; className?: string; lang?: string; id?: string }) {
  return (
    <Tag id={id} lang={lang} className={`split-t${now ? " now" : ""}${className ? ` ${className}` : ""}`} {...(now ? {} : { "data-in": "" })}>
      {text.split(" ").map((w, i) => <span key={i}><span className="w"><span style={{ ["--i" as string]: i }}>{w}</span></span>{" "}</span>)}
    </Tag>
  );
}
