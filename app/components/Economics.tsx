const STATS = [
  {
    from: "~200k",
    fromLabel: "tokens to plan cold",
    to: "0",
    toLabel: "tokens on a cache hit",
  },
  {
    from: "1×",
    fromLabel: "you crystallize a plan",
    to: "∞",
    toLabel: "reuses, for everyone",
  },
  {
    from: "minutes",
    fromLabel: "of planning per agent",
    to: "seconds",
    toLabel: "to fetch a ready plan",
  },
];

export default function Economics() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">The math</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Pay the planning cost once.
          <br className="hidden sm:block" /> Everyone after gets it free.
        </h2>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {STATS.map((stat) => (
          <div
            key={stat.fromLabel}
            className="node node-ticks card-hover flex items-center justify-between gap-4 p-6"
          >
            <div>
              <p className="mono text-2xl font-semibold text-ink-faint line-through decoration-block/50">
                {stat.from}
              </p>
              <p className="mono mt-1 text-[11px] text-ink-faint">
                {stat.fromLabel}
              </p>
            </div>
            <span className="mono text-accent">→</span>
            <div className="text-right">
              <p className="text-3xl font-semibold text-accent">{stat.to}</p>
              <p className="mono mt-1 text-[11px] text-ink-muted">
                {stat.toLabel}
              </p>
            </div>
          </div>
        ))}
      </div>

      <p className="mono mt-6 text-center text-sm text-ink-faint">
        the only token cost is the first crystallization — amortized across every
        reuse after it.
      </p>
    </section>
  );
}
