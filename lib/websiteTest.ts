/**
 * The website test runs on 127.be (repo 127_BE_KDH, backend/site_test.py), so both sites give the same score.
 * The browser asks it directly: from inside Koodh VDC a container cannot reach the address of its own server.
 */
export const testUrl = process.env.NEXT_PUBLIC_SITE_TEST_URL ?? "https://127.be/api/site-test";

/** What the website test sends, one JSON event per line. Written by backend/site_test.py in 127_BE_KDH. */
export type State = "ok" | "warn" | "bad" | "info";
export type Check = { id: string; category: string; state: State; title: string; finding: string };
export type FileRow = { name: string; host: string; kind: string; size: string; ms: number; status: number | null };
export type Result = {
  url: string;
  score: number;
  categories: { id: string; label: string; score: number; share: number }[];
  metrics: { id: string; label: string; value: string }[];
  improve: (Check & { fix: string; cost: number })[];
  checks: Check[];
  files: (FileRow & { from: number; width: number })[];
  left_out: number;
  note: string | null;
};
export type Step = { id: string; label: string; about: string; state: "waiting" | "busy" | "done"; detail?: string };
export type Event<R = Result> =
  | { type: "plan"; steps: { id: string; label: string; about: string }[] }
  | { type: "step"; id: string; state: "busy" | "done"; detail?: string }
  | ({ type: "file"; done: number; total: number } & FileRow)
  | ({ type: "check" } & Check)
  | ({ type: "result" } & R)
  | { type: "error"; text: string };

export type Test<R = Result> = { steps: Step[]; files: FileRow[]; total: number; checks: Check[]; result: R | null; error: string };
export const empty: Test<never> = { steps: [], files: [], total: 0, checks: [], result: null, error: "" };

/** The state of the test after one more event. */
export function add<R>(t: Test<R>, e: Event<R>): Test<R> {
  switch (e.type) {
    case "plan": return { ...t, steps: e.steps.map((s) => ({ ...s, state: "waiting" })) };
    case "step": return { ...t, steps: t.steps.map((s) => (s.id === e.id ? { ...s, state: e.state, detail: e.detail ?? s.detail } : s)) };
    case "file": return { ...t, files: e.done === 1 ? [e] : [...t.files, e], total: e.total }; // downloaded a few times, each round starts at 1
    case "check": return { ...t, checks: [...t.checks, e] };
    case "result": return { ...t, result: e };
    case "error": return { ...t, error: e.text };
    default: return t;
  }
}

/** Hands over each event as soon as its line is complete. */
export async function readEvents<R = Result>(body: ReadableStream<Uint8Array>, onEvent: (e: Event<R>) => void) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let rest = "";
  for (;;) {
    const { done, value } = await reader.read();
    rest += done ? decoder.decode() : decoder.decode(value, { stream: true });
    const lines = rest.split("\n");
    rest = done ? "" : lines.pop()!;
    for (const line of lines) if (line.trim()) onEvent(JSON.parse(line) as Event<R>);
    if (done) return;
  }
}

export const grade = (score: number): State => (score >= 90 ? "ok" : score >= 50 ? "warn" : "bad");
