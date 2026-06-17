const OBJECTIONS = [
  {
    q: "“Just use docs-for-LLM (Context7, llms.txt).”",
    a: "Docs say how an API works. They don't carry the decisions — the data model, the gotchas, the three approaches that failed, the passing tests. A crystal encodes the path that actually worked.",
  },
  {
    q: "“Plan mode already plans.”",
    a: "And re-derives it every time, inside your context, then throws it away when the session ends. Crystal is plan mode's missing memory layer — reusable, verified, shared.",
  },
  {
    q: "“We commit our plans to the repo.”",
    a: "That helps you, once, in one repo. Crystals are composable atoms shared across projects, teams, and people — and pinned to the exact API version.",
  },
  {
    q: "“Isn't this just prompt caching?”",
    a: "Prompt caching reuses one prompt within a session. Crystal reuses reasoning across sessions, repos, and developers — and it compounds as the registry grows.",
  },
];

export default function WhyNot() {
  return (
    <section id="why-not" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">Why not just…</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          The obvious objections — answered.
        </h2>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {OBJECTIONS.map((o) => (
          <div key={o.q} className="node node-ticks card-hover p-6">
            <p className="mono text-sm text-ink-faint">{o.q}</p>
            <div className="mt-3 flex gap-3">
              <span className="mt-1 h-4 w-0.5 shrink-0 rounded bg-accent" />
              <p className="text-sm leading-relaxed text-ink">{o.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
