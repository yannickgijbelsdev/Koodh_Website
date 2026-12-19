import type { ReactNode } from "react";

/**
 * Two versions of the same thing: one for businesses, one for private customers.
 * Both are in the page; <html data-mode> (set before the first paint) shows the right one.
 */
export function Dual({ biz, priv }: { biz: ReactNode; priv?: ReactNode }) {
  if (priv === undefined) return <>{biz}</>;
  return <><span className="biz-only">{biz}</span><span className="priv-only">{priv}</span></>;
}
