import "server-only";
import { createHash, createHmac } from "node:crypto";

/**
 * Sends a signed request from koodh.com to Noxdock (Koodh Support), as the "website" platform.
 * Needs NOXDOCK_URL and NOXDOCK_SECRET. Returns true when Noxdock accepted it.
 *
 * Noxdock runs on our own servers, where its public address can't be reached from inside a
 * container (hairpin NAT). When the direct request fails to connect, we connect to the Docker
 * host itself and still ask for Noxdock's own name (TLS and Host stay intact).
 */
export const noxdockReady = () => Boolean(process.env.NOXDOCK_URL && process.env.NOXDOCK_SECRET);

/** The visitor's page address, only when it is a plain http(s) URL (never javascript: or data: links in Noxdock). */
export function pageUrl(v: unknown): string {
  const s = typeof v === "string" ? v.trim().slice(0, 300) : "";
  try {
    const u = new URL(s);
    return u.protocol === "https:" || u.protocol === "http:" ? s : "";
  } catch {
    return "";
  }
}

export async function noxdockPost(path: string, payload: unknown): Promise<boolean> {
  const { NOXDOCK_URL, NOXDOCK_SECRET } = process.env;
  if (!NOXDOCK_URL || !NOXDOCK_SECRET) return false;
  const body = JSON.stringify(payload);
  const ts = Math.floor(Date.now() / 1000);
  const sig = createHmac("sha256", NOXDOCK_SECRET).update(`${ts}\nPOST\n${path}\n${createHash("sha256").update(body).digest("hex")}`).digest("hex");
  const headers = { "Content-Type": "application/json", Authorization: `Noxdock website:${ts}:${sig}` };
  const url = new URL(NOXDOCK_URL.replace(/\/$/, "") + path);
  try {
    const r = await fetch(url, { method: "POST", body, headers, signal: AbortSignal.timeout(5000) });
    if (!r.ok) console.error("noxdock", path, r.status);
    return r.ok;
  } catch (e) {
    console.error("noxdock unreachable, trying via the host", path, e instanceof Error ? e.message : e);
  }
  if (url.protocol !== "https:" || /^[\d.]+$/.test(url.hostname)) return false;
  for (const ip of [...new Set([await gateway(), "172.17.0.1"].filter(Boolean) as string[])]) {
    const status = await postVia(url, ip, body, headers);
    if (status) {
      if (status >= 300) console.error("noxdock via", ip, path, status);
      return status < 300;
    }
  }
  return false;
}

/** One POST via the given host address. 0 = could not connect there. */
async function postVia(u: URL, ip: string, body: string, headers: Record<string, string>): Promise<number> {
  const { request } = await import("node:https");
  return new Promise((resolve) => {
    const req = request({
      host: ip, port: Number(u.port) || 443, servername: u.hostname, path: u.pathname, method: "POST", timeout: 8000,
      headers: { ...headers, host: u.hostname, "content-length": Buffer.byteLength(body) },
    }, (res) => { res.resume(); res.on("end", () => resolve(res.statusCode ?? 0)); });
    req.on("timeout", () => req.destroy(new Error("timeout")));
    req.on("error", (e) => { console.error("noxdock via", ip, "failed", e.message); resolve(0); });
    req.end(body);
  });
}

async function gateway(): Promise<string | null> {
  try {
    const { readFile } = await import("node:fs/promises");
    for (const line of (await readFile("/proc/net/route", "utf8")).split("\n").slice(1)) {
      const f = line.trim().split(/\s+/);
      if (f[1] === "00000000" && f[2] && f[2] !== "00000000") return [6, 4, 2, 0].map((i) => parseInt(f[2].slice(i, i + 2), 16)).join(".");
    }
  } catch {}
  return null;
}
