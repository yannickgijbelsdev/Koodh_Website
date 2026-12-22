"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { href, type Lang } from "@/lib/i18n";
import { add, empty, grade, readEvents, testUrl, type Result, type State, type Test } from "@/lib/websiteTest";

const tx = {
  label: { en: "Address of the website", nl: "Adres van de website" },
  hint: { en: "example.com", nl: "voorbeeld.nl" },
  go: { en: "Test this website", nl: "Test deze website" },
  busy: { en: "Testing", nl: "Bezig met testen" },
  now: { en: "What we are testing now", nl: "Wat we nu testen" },
  checked: { en: "points checked", nl: "punten nagekeken" },
  many: { en: "It is busy, or you just tested a few times. Try again in a few minutes.", nl: "Het is druk, of je hebt net al een paar keer getest. Probeer het over een paar minuten opnieuw." },
  cut: { en: "The test stopped halfway. Check your connection and try again.", nl: "De test is halverwege gestopt. Controleer je verbinding en probeer het opnieuw." },
  of: { en: "out of 100", nl: "op 100" },
  verdict: {
    ok: { en: "This website is in good shape.", nl: "Deze website is goed in orde." },
    warn: { en: "This website can do better.", nl: "Deze website kan beter." },
    bad: { en: "This website needs work.", nl: "Aan deze website is werk." },
  },
  state: {
    ok: { en: "Good", nl: "Goed" }, warn: { en: "Could be better", nl: "Kan beter" }, bad: { en: "Weak", nl: "Zwak" }, info: { en: "Does not count", nl: "Telt niet mee" },
  },
  share: { en: "counts for", nl: "telt voor" },
  first: { en: "What to improve first", nl: "Wat je het best eerst verbetert" },
  firstP: { en: "The points that win you the most are at the top.", nl: "Bovenaan staat waar je de meeste punten mee wint." },
  nothing: { en: "We found nothing to improve.", nl: "We vonden niets om te verbeteren." },
  point: { en: "point", nl: "punt" }, points: { en: "points", nl: "punten" },
  all: { en: "Show all", nl: "Toon alle" },
  tested: { en: "Everything we tested", nl: "Alles wat we getest hebben" },
  testedP: { en: "We measure one page from our server, without a real browser. The speed on your phone can be different.", nl: "We meten één pagina vanaf onze server, zonder echte browser. Op je telefoon kan de snelheid anders zijn." },
  good: { en: "good", nl: "goed" },
  files: { en: "How the files came in", nl: "Hoe de bestanden binnenkwamen" },
  error: { en: "error", nl: "fout" },
  help: { en: "Shall we take care of it?", nl: "Zullen wij het voor je oplossen?" },
  helpP: { en: "Send us your result. We’ll reply by e-mail with what we can do.", nl: "Stuur ons je resultaat. We antwoorden je per mail met wat we kunnen doen." },
  ask: { en: "Send this result to Koodh", nl: "Stuur dit resultaat naar Koodh" },
};
const signs: Record<State, string> = { ok: "✓", warn: "!", bad: "✕", info: "i" };

export const Sign = ({ state, lang }: { state: State; lang: Lang }) => <span className={`wsign s-${state}`}><span aria-hidden="true">{signs[state]}</span><span className="sr">{tx.state[state][lang]}</span></span>;
/** Text with `code` in it. */
export const coded = (text: string): ReactNode[] => text.split("`").map((x, i) => (i % 2 ? <code key={i}>{x}</code> : x));
export const bare = (url: string) => url.replace(/^https?:\/\//, "").replace(/\/$/, "");

export function Progress<R>({ t, lang, title = tx.now[lang] }: { t: Test<R>; lang: Lang; title?: string }) {
  return (
    <div className="wrap wlive" data-testid="site-progress">
      <h2>{title}</h2>
      <div>
        <ol className="wsteps">
          {t.steps.map((s, i) => (
            <li key={s.id} className={`is-${s.state}`} aria-current={s.state === "busy" ? "step" : undefined}>
              <span className="wnum" aria-hidden="true">{s.state === "done" ? "✓" : i + 1}</span>
              <div>
                <h3>{s.label}{s.detail && <small>{s.detail}</small>}</h3>
                {s.state !== "done" && <p>{s.about}</p>}
                {s.id === "files" && s.state === "busy" && t.total > 0 && (
                  <>
                    <div className="wbar"><i style={{ width: `${(t.files.length / t.total) * 100}%` }} /></div>
                    <ul className="wnow">{t.files.slice(-4).reverse().map((f, n) => <li key={t.files.length - n}><span>{f.kind}: {f.name}</span><b>{f.status && f.status < 400 ? f.size : tx.error[lang]}, {f.ms} ms</b></li>)}</ul>
                  </>
                )}
              </div>
            </li>
          ))}
        </ol>
        {t.checks.length > 0 && <><p className="wcount">{t.checks.length} {tx.checked[lang]}</p><ul className="wchips">{t.checks.map((c) => <li key={c.id}><Sign state={c.state} lang={lang} />{c.title}</li>)}</ul></>}
      </div>
    </div>
  );
}

function Report({ r, lang }: { r: Result; lang: Lang }) {
  const [all, setAll] = useState(false);
  const number = (n: number) => n.toLocaleString(lang === "nl" ? "nl-NL" : "en-GB");
  const message = lang === "nl"
    ? `Ik heb ${bare(r.url)} getest en kreeg ${r.score} op 100. Kunnen jullie helpen met:\n${r.improve.slice(0, 5).map((x) => `- ${x.title}`).join("\n")}`
    : `I tested ${bare(r.url)} and got ${r.score} out of 100. Can you help with:\n${r.improve.slice(0, 5).map((x) => `- ${x.title}`).join("\n")}`;
  return (
    <div data-testid="site-result">
      <section className="wscore">
        <div className="wrap">
          <div className={`wtotal g-${grade(r.score)}`}>
            <p className="wbig" data-testid="site-score"><b>{r.score}</b> <span>{tx.of[lang]}</span></p>
            <h2>{tx.verdict[grade(r.score) as "ok" | "warn" | "bad"][lang]}</h2>
            <p>{bare(r.url)}</p>
          </div>
          <dl className="wcats">
            {r.categories.map((c) => (
              <div key={c.id} className={`g-${grade(c.score)}`}>
                <dt>{c.label} <small>{tx.share[lang]} {c.share}%</small></dt><dd>{c.score}</dd>
                <div className="wbar" aria-hidden="true"><i style={{ width: `${c.score}%` }} /></div>
              </div>
            ))}
          </dl>
          <dl className="wmetrics">{r.metrics.map((m) => <div key={m.id}><dt>{m.label}</dt><dd>{m.value}</dd></div>)}</dl>
        </div>
      </section>
      <section className="wrap split">
        <div><h2>{tx.first[lang]}</h2><p className="aside">{r.improve.length ? tx.firstP[lang] : tx.nothing[lang]}</p></div>
        <div>
          {r.note && <p className="wnote">{r.note}</p>}
          <ol className="wfix">
            {(all ? r.improve : r.improve.slice(0, 5)).map((x) => (
              <li key={x.id}>
                <Sign state={x.state} lang={lang} />
                <div><h3>{x.title}</h3><p>{coded(x.finding)}</p><p className="wdo">{coded(x.fix)}</p></div>
                <b>+{number(x.cost)} {x.cost === 1 ? tx.point[lang] : tx.points[lang]}</b>
              </li>
            ))}
          </ol>
          {r.improve.length > 5 && !all && <button type="button" className="btn wmore" onClick={() => setAll(true)}>{tx.all[lang]} {r.improve.length}</button>}
        </div>
      </section>
      <section className="wrap split">
        <div><h2>{tx.tested[lang]}</h2><p className="aside">{tx.testedP[lang]}</p></div>
        <div className="wall">
          {r.categories.map((c) => {
            const own = r.checks.filter((x) => x.category === c.id);
            return (
              <details key={c.id}>
                <summary>{c.label}<small>{own.filter((x) => x.state === "ok").length}/{own.length} {tx.good[lang]}</small></summary>
                <ul>{own.map((x) => <li key={x.id}><Sign state={x.state} lang={lang} /><div><h3>{x.title}</h3><p>{coded(x.finding)}</p></div></li>)}</ul>
              </details>
            );
          })}
          {r.files.length > 0 && (
            <details>
              <summary>{tx.files[lang]}<small>{r.files.length}</small></summary>
              <ul className="wfiles">
                {r.files.map((f, i) => {
                  const broken = !f.status || f.status >= 400;
                  const from = Math.min(f.from, 99);
                  return (
                    <li key={i} className={broken ? "is-broken" : undefined}>
                      <p><span title={`${f.host} ${f.name}`}>{f.name} <small>{f.kind}, {f.host}</small></span><b>{broken ? `${tx.error[lang]} ${f.status ?? ""}` : f.size}, {f.ms} ms</b></p>
                      <div className="wbar" aria-hidden="true"><i style={{ marginLeft: `${from}%`, width: `${Math.min(f.width, 100 - from)}%` }} /></div>
                    </li>
                  );
                })}
              </ul>
            </details>
          )}
        </div>
      </section>
      {r.improve.length > 0 && (
        <section className="wrap"><div className="whelp"><div><h2>{tx.help[lang]}</h2><p>{tx.helpP[lang]}</p></div><Link className="btn" href={href(lang, `/contact?msg=${encodeURIComponent(message)}`)}>{tx.ask[lang]}</Link></div></section>
      )}
    </div>
  );
}

/** The form goes in the photo at the top (children is the title), the progress and the report below it. */
export default function WebsiteTest({ lang, photo, children }: { lang: Lang; photo: ReactNode; children: ReactNode }) {
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [test, setTest] = useState<Test>(empty);
  const stop = useRef<AbortController | null>(null);
  const below = useRef<HTMLDivElement>(null);
  useEffect(() => () => stop.current?.abort(), []);

  async function run(e: FormEvent) {
    e.preventDefault();
    if (!url.trim() || busy) return;
    const own = new AbortController();
    stop.current = own;
    const fail = (error: string) => setTest((t) => ({ ...t, error }));
    setTest(empty);
    setBusy(true);
    try {
      const r = await fetch(testUrl, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ url, lang }), signal: own.signal });
      if (r.status === 429) fail(tx.many[lang]);
      else if (!r.ok || !r.body) fail(tx.cut[lang]);
      else {
        let ended = false;
        await readEvents(r.body, (ev) => {
          if (own.signal.aborted) return;
          ended ||= ev.type === "result" || ev.type === "error";
          setTest((t) => add(t, ev));
          if (ev.type === "plan") requestAnimationFrame(() => below.current?.scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
        });
        if (!ended) fail(tx.cut[lang]);
      }
    } catch {
      if (own.signal.aborted) return;
      fail(tx.cut[lang]);
    }
    setBusy(false);
  }

  return (
    <>
      <section className="hero">
        {photo}
        <div className="wrap hero-plain">
          {children}
          <form className="try wtry" onSubmit={run}>
            <label htmlFor="w-url">{tx.label[lang]}</label>
            <div><input id="w-url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder={tx.hint[lang]} inputMode="url" autoCapitalize="none" autoCorrect="off" spellCheck={false} maxLength={2000} required /><button className="btn" disabled={busy}>{busy ? tx.busy[lang] : tx.go[lang]}</button></div>
            <div role="alert">{test.error && <p className="werr">{test.error}</p>}</div>
          </form>
        </div>
      </section>
      <p role="status" className="sr">{busy ? test.steps.find((s) => s.state === "busy")?.label : test.result ? `${test.result.score} ${tx.of[lang]}` : ""}</p>
      <div ref={below} className="wbelow">
        {busy && !test.result && !test.error && test.steps.length > 0 && <Progress t={test} lang={lang} />}
        {test.result && <Report key={test.result.url} r={test.result} lang={lang} />}
      </div>
    </>
  );
}
