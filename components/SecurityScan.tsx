"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Progress, Sign, bare, coded } from "@/components/WebsiteTest";
import { href, type Lang } from "@/lib/i18n";
import { codeOf, hostOf, ownKey, scanUrl, type ScanResult } from "@/lib/securityScan";
import { add, empty, readEvents, type Test } from "@/lib/websiteTest";

const tx = {
  label: { en: "Address of the website", nl: "Adres van de website" },
  hint: { en: "example.com", nl: "voorbeeld.nl" },
  which: { en: "Which scan?", nl: "Welke scan?" },
  quick: { en: "Quick scan", nl: "Snelle scan" },
  full: { en: "Full scan of my website", nl: "Volledige scan van mijn website" },
  go: { en: "Scan this website", nl: "Scan deze website" },
  busy: { en: "Scanning", nl: "Bezig met scannen" },
  now: { en: "What we are checking now", nl: "Wat we nu nakijken" },
  many: { en: "It is busy, or this website was just scanned a few times. Try again in a few minutes.", nl: "Het is druk, of deze website is net al een paar keer gescand. Probeer het over een paar minuten opnieuw." },
  cut: { en: "The scan stopped halfway. Check your connection and try again.", nl: "De scan is halverwege gestopt. Controleer je verbinding en probeer het opnieuw." },
  proof: { en: "First show that the website is yours", nl: "Toon eerst dat de website van jou is" },
  proofP: { en: "The full scan shows the weak spots of a website, so nobody else should get to see it. Put this code on your website once. It keeps working in this browser.", nl: "De volledige scan toont de zwakke plekken van een website. Dat hoort niemand anders te zien. Zet deze code één keer op je website. Ze blijft werken in deze browser." },
  where: { en: "Where do you put the code?", nl: "Waar zet je de code?" },
  file: { en: "As a file", nl: "Als bestand" },
  dns: { en: "In the DNS", nl: "In de DNS" },
  fileP: { en: "Make a text file at this address, with only the code in it.", nl: "Maak een tekstbestand op dit adres, met alleen de code erin." },
  dnsP: { en: "Add a TXT record. Open ports are only checked when you use the file.", nl: "Voeg een TXT-record toe. Open poorten controleren we alleen als je het bestand gebruikt." },
  address: { en: "Address", nl: "Adres" }, content: { en: "Content", nl: "Inhoud" }, name: { en: "Name", nl: "Naam" }, value: { en: "Value", nl: "Waarde" },
  copy: { en: "Copy", nl: "Kopieer" }, copied: { en: "Copied", nl: "Gekopieerd" },
  download: { en: "Download the file", nl: "Download het bestand" },
  verdict: {
    high: { en: "Something needs to be solved urgently.", nl: "Er is iets dat je dringend moet oplossen." },
    medium: { en: "There are important points to solve.", nl: "Er zijn belangrijke punten om op te lossen." },
    low: { en: "No serious problems, only small improvements.", nl: "Geen ernstige problemen, alleen kleine verbeterpunten." },
    none: { en: "We found no problems.", nl: "We vonden geen problemen." },
  },
  wasFull: { en: "Full scan", nl: "Volledige scan" },
  wasQuick: { en: "Quick scan, without open files, leaked keys and open ports", nl: "Snelle scan, zonder openstaande bestanden, gelekte sleutels en open poorten" },
  solve: { en: "What to solve", nl: "Wat je moet oplossen" },
  solveP: { en: "What is most urgent is at the top.", nl: "Het dringendste staat bovenaan." },
  mine: { en: "This is my website, scan everything", nl: "Dit is mijn website, scan alles" },
  all: { en: "Everything we checked", nl: "Alles wat we nagekeken hebben" },
  allP: { en: "We look for common mistakes from the outside. No findings does not prove that a website is safe.", nl: "We zoeken van buitenaf naar veelgemaakte fouten. Niets gevonden is geen bewijs dat een website veilig is." },
  points: { en: "points checked", nl: "punten nagekeken" },
  help: { en: "Shall we take care of it?", nl: "Zullen wij het voor je oplossen?" },
  helpP: { en: "Send us your result. We’ll reply by e-mail with what we can do.", nl: "Stuur ons je resultaat. We antwoorden je per mail met wat we kunnen doen." },
  ask: { en: "Send this result to Koodh", nl: "Stuur dit resultaat naar Koodh" },
};

function Pills<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: [T, string][]; onChange: (v: T) => void }) {
  return <div className="wpills" role="group" aria-label={label}>{options.map(([v, text]) => <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)}>{text}</button>)}</div>;
}

function Copyable({ label, value, lang }: { label: string; value: string; lang: Lang }) {
  const [done, setDone] = useState(false);
  const copy = () => navigator.clipboard.writeText(value).then(() => { setDone(true); setTimeout(() => setDone(false), 1500); }, () => {});
  return <div><dt>{label}</dt><dd><code>{value}</code><button type="button" onClick={copy}>{done ? tx.copied[lang] : tx.copy[lang]}</button></dd></div>;
}

/** How to show that a website is yours. */
function Proof({ code, host, lang }: { code: string; host: string; lang: Lang }) {
  const [way, setWay] = useState<"file" | "dns">("file");
  const name = host || tx.hint[lang];
  const download = () => {
    const url = URL.createObjectURL(new Blob([code], { type: "text/plain" }));
    Object.assign(document.createElement("a"), { href: url, download: "127-check.txt" }).click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <section className="wrap split" data-testid="scan-proof">
      <div><h2>{tx.proof[lang]}</h2><p className="aside">{tx.proofP[lang]}</p></div>
      <div className="wproof">
        <Pills label={tx.where[lang]} value={way} onChange={setWay} options={[["file", tx.file[lang]], ["dns", tx.dns[lang]]]} />
        <p>{way === "file" ? tx.fileP[lang] : tx.dnsP[lang]}</p>
        <dl key={way}>
          <Copyable label={way === "file" ? tx.address[lang] : tx.name[lang]} value={way === "file" ? `https://${name}/.well-known/127-check.txt` : `_127-check.${name.replace(/^www\./, "")}`} lang={lang} />
          <Copyable label={way === "file" ? tx.content[lang] : tx.value[lang]} value={code} lang={lang} />
        </dl>
        {way === "file" && <button type="button" className="btn" onClick={download}>{tx.download[lang]}</button>}
      </div>
    </section>
  );
}

function Report({ r, lang, onFull }: { r: ScanResult; lang: Lang; onFull: () => void }) {
  const worst = r.levels.find((l) => l.count)?.id ?? "none";
  const list = r.findings.map((x) => `- ${x.title}`).join("\n");
  const message = lang === "nl" ? `Ik heb de beveiliging van ${bare(r.url)} gescand. Kunnen jullie helpen met:\n${list}` : `I scanned the security of ${bare(r.url)}. Can you help with:\n${list}`;
  return (
    <div data-testid="scan-result">
      <section className="wscore">
        <div className="wrap">
          <div className="wtotal"><h2 data-testid="scan-verdict">{tx.verdict[worst][lang]}</h2><p>{bare(r.url)}<br />{r.full ? tx.wasFull[lang] : tx.wasQuick[lang]}</p></div>
          <dl className="wlevels">{r.levels.map((l) => <div key={l.id} className={l.count ? `l-${l.id}` : undefined}><dt>{l.label}</dt><dd>{l.count}</dd></div>)}</dl>
        </div>
      </section>
      {(r.findings.length > 0 || r.note || !r.full) && (
        <section className="wrap split">
          <div><h2>{r.findings.length ? tx.solve[lang] : tx.verdict.none[lang]}</h2>{r.findings.length > 0 && <p className="aside">{tx.solveP[lang]}</p>}</div>
          <div>
            {r.note && <p className="wnote">{r.note}</p>}
            <ol className="wfix">
              {r.findings.map((x) => (
                <li key={x.id}>
                  <Sign state={x.state} lang={lang} />
                  <div><h3>{x.title}</h3><p>{coded(x.finding)}</p><p className="wdo">{coded(x.fix)}</p></div>
                  <b>{x.label}</b>
                </li>
              ))}
            </ol>
            {!r.full && <button type="button" className="btn wmore" onClick={onFull} data-testid="scan-to-full">{tx.mine[lang]}</button>}
          </div>
        </section>
      )}
      <section className="wrap split">
        <div><h2>{tx.all[lang]}</h2><p className="aside">{tx.allP[lang]}</p></div>
        <div className="wall">
          <details>
            <summary>{r.checks.length} {tx.points[lang]}</summary>
            <ul>{r.checks.map((x) => <li key={x.id}><Sign state={x.state} lang={lang} /><div><h3>{x.title}</h3><p>{coded(x.finding)}</p></div></li>)}</ul>
          </details>
        </div>
      </section>
      {r.findings.length > 0 && (
        <section className="wrap"><div className="whelp"><div><h2>{tx.help[lang]}</h2><p>{tx.helpP[lang]}</p></div><Link className="btn" href={href(lang, `/contact?msg=${encodeURIComponent(message)}`)}>{tx.ask[lang]}</Link></div></section>
      )}
    </div>
  );
}

/** The form goes in the photo at the top (children is the title), the proof, the progress and the report below it. */
export default function SecurityScan({ lang, photo, children }: { lang: Lang; photo: ReactNode; children: ReactNode }) {
  const [url, setUrl] = useState("");
  const [proof, setProof] = useState<{ key: string; code: string } | null>(null); // only for the full scan
  const [busy, setBusy] = useState(false);
  const [scan, setScan] = useState<Test<ScanResult>>(empty);
  const stop = useRef<AbortController | null>(null);
  const below = useRef<HTMLDivElement>(null);
  useEffect(() => () => stop.current?.abort(), []);
  const show = () => requestAnimationFrame(() => below.current?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));

  async function choose(mode: "quick" | "full") {
    stop.current?.abort();
    setBusy(false);
    setScan(empty);
    const key = mode === "full" ? ownKey() : null;
    setProof(key ? { key, code: await codeOf(key) } : null);
  }

  async function run(e: FormEvent) {
    e.preventDefault();
    if (!url.trim() || busy) return;
    const own = new AbortController();
    stop.current = own;
    const fail = (error: string) => setScan((t) => ({ ...t, error }));
    setScan(empty);
    setBusy(true);
    try {
      const r = await fetch(scanUrl, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ url, lang, key: proof?.key }), signal: own.signal });
      if (r.status === 429) fail(tx.many[lang]);
      else if (!r.ok || !r.body) fail(tx.cut[lang]);
      else {
        let ended = false;
        await readEvents<ScanResult>(r.body, (ev) => {
          if (own.signal.aborted) return;
          ended ||= ev.type === "result" || ev.type === "error";
          setScan((t) => add(t, ev));
          if (ev.type === "plan") show();
        });
        if (!ended) fail(tx.cut[lang]);
      }
    } catch {
      if (own.signal.aborted) return;
      fail(tx.cut[lang]);
    }
    if (stop.current === own) setBusy(false);
  }

  return (
    <>
      <section className="hero">
        {photo}
        <div className="wrap hero-plain">
          {children}
          <form className="try wtry" onSubmit={run}>
            <Pills label={tx.which[lang]} value={proof ? "full" : "quick"} onChange={choose} options={[["quick", tx.quick[lang]], ["full", tx.full[lang]]]} />
            <label htmlFor="s-url">{tx.label[lang]}</label>
            <div className="wline"><input id="s-url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder={tx.hint[lang]} inputMode="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} maxLength={2000} required /><button className="btn" disabled={busy}>{busy ? tx.busy[lang] : tx.go[lang]}</button></div>
          </form>
        </div>
      </section>
      <p role="status" className="sr">{busy ? scan.steps.find((s) => s.state === "busy")?.label : scan.result ? scan.result.levels.map((l) => `${l.label}: ${l.count}`).join(", ") : ""}</p>
      <div ref={below} className="wbelow">
        <div role="alert" className="wrap">{scan.error && <p className="werr wgap" data-testid="scan-error">{scan.error}</p>}</div>
        {proof && !busy && !scan.result && <Proof code={proof.code} host={hostOf(url)} lang={lang} />}
        {busy && !scan.result && !scan.error && scan.steps.length > 0 && <Progress t={scan} lang={lang} title={tx.now[lang]} />}
        {scan.result && <Report r={scan.result} lang={lang} onFull={() => { choose("full"); show(); }} />}
      </div>
    </>
  );
}
