const FEATURES = [
  {
    title: "Composable, not monolithic",
    body: "API crystals × stack adapters recombine into any integration. One crystal serves dozens of plans — reuse compounds combinatorially.",
  },
  {
    title: "Verified & living",
    body: "Each crystal ships with tests and an API version. CI re-validates against the live API, so a stale crystal gets flagged — not trusted blindly.",
  },
  {
    title: "Hardens with use",
    body: "Every reuse and fix flows back. Crystals get more reliable the more they're used — the asset strengthens instead of being consumed.",
  },
  {
    title: "Adapts to your repo",
    body: "Generic crystals get shaped to your actual codebase and conventions — the right altitude, never generic mush.",
  },
  {
    title: "Open-source registry",
    body: "Crystals live on GitHub, versioned, contributed by PR. A public good that compounds with every integration.",
  },
  {
    title: "No new workflow",
    body: "It's a plugin. The skill activates inside Claude Code's plan mode automatically — nothing new to learn or run.",
  },
];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">Features</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Memoization, for the work agents repeat most.
        </h2>
      </div>

      <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="group bg-bg-2/60 p-6 transition-colors hover:bg-panel/70"
          >
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent transition-transform group-hover:scale-150" />
              <h3 className="text-lg font-semibold">{feature.title}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {feature.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
