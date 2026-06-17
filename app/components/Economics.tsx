const STATS = [
  {
    from: "~200k",
    fromLabel: "tokens pour planifier à froid",
    to: "0",
    toLabel: "token sur un cache hit",
  },
  {
    from: "1×",
    fromLabel: "tu crystallises un cristal",
    to: "∞",
    toLabel: "réutilisations, pour tous",
  },
  {
    from: "minutes",
    fromLabel: "de planif par agent",
    to: "secondes",
    toLabel: "pour récupérer un cristal",
  },
];

export default function Economics() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">Le calcul</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Paie la planification une fois.
          <br className="hidden sm:block" /> Tous les suivants l&apos;ont
          gratuite.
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
        le seul coût en tokens, c&apos;est la première crystallisation —
        amortie sur toutes les réutilisations suivantes.
      </p>
    </section>
  );
}
