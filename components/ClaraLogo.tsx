/** The Clara wordmark: a light chevron, a thin divider and "Clara", with the product name after it. */
export default function ClaraLogo({ product, className }: { product?: string; className?: string }) {
  return (
    <span className={`clogo${className ? ` ${className}` : ""}`} aria-label={product ? `Clara ${product}` : "Clara"} role="img">
      <svg viewBox="0 0 12 22" aria-hidden="true"><path d="M10.5 1.5 1.5 11l9 9.5" /></svg>
      <i aria-hidden="true" />
      <b aria-hidden="true">Clara</b>
      {product && <span aria-hidden="true">{product}</span>}
    </span>
  );
}

/** "radio" → "Radio": the product word for a Clara slug or name. */
export const claraWord = (s: string) => {
  const w = s.replace(/^Clara\s*/i, "").trim();
  return w ? w[0].toUpperCase() + w.slice(1) : undefined;
};
