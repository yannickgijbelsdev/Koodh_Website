import { testUrl, type State } from "./websiteTest";

/** The scan runs on 127.be, like the website test (repo 127_BE_KDH, backend/security_scan.py). */
export const scanUrl = testUrl.replace(/site-test$/, "security-scan");

export type Level = "high" | "medium" | "low";
export type ScanResult = {
  url: string;
  full: boolean;
  levels: { id: Level; label: string; count: number }[];
  findings: { id: string; state: State; level: Level; label: string; title: string; finding: string; fix: string }[];
  checks: { id: string; state: State; title: string; finding: string }[];
  note: string | null;
};

const STORE = "koodh-scan-key";
const hex = (bytes: Uint8Array) => [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");

/** The secret key of this browser. It stays the same, so the code on a website keeps working. */
export function ownKey() {
  let kept = "";
  try { kept = localStorage.getItem(STORE) ?? ""; } catch {}
  if (/^[0-9a-f]{48}$/.test(kept)) return kept;
  const key = hex(crypto.getRandomValues(new Uint8Array(24)));
  try { localStorage.setItem(STORE, key); } catch {}
  return key;
}

/** The code that goes on the website. security_scan.py makes the same one from the key. */
export const codeOf = async (key: string) => `127-${hex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(key)))).slice(0, 40)}`;

/** https://www.example.com/contact becomes www.example.com. */
export const hostOf = (text: string) => text.trim().replace(/^[a-z][a-z0-9+.-]*:\/\//i, "").split(/[/?#:]/)[0].toLowerCase();
