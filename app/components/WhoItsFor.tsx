const AUDIENCES = [
  {
    tag: "VIBE CODERS",
    title: "Skip the expensive part",
    body: "Keep shipping fast with AI — just don't pay 200k tokens to re-plan an integration the world already figured out.",
  },
  {
    tag: "TEAMS",
    title: "Stop re-planning across the org",
    body: "One crystallized plan per API, reused by every dev and every agent. Capitalize on integration work instead of repeating it.",
  },
  {
    tag: "API PROVIDERS",
    title: "Ship an official plan",
    body: "Publish a crystallized plan for your API so agents integrate you correctly, the first time — straight from the source.",
  },
];

export default function WhoItsFor() {
  return (
    <section id="why" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">Who it&apos;s for</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Anyone who plans the same integration twice.
        </h2>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {AUDIENCES.map((a) => (
          <div key={a.tag} className="node node-ticks card-hover p-6">
            <p className="mono text-[11px] tracking-widest text-accent">
              {a.tag}
            </p>
            <h3 className="mt-3 text-lg font-semibold">{a.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {a.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
