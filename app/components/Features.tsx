const FEATURES = [
  {
    title: "Adapts, doesn't dump",
    body: "Plans are generic on purpose, then tailored to your real stack and codebase. The right altitude — reusable, but never generic mush.",
  },
  {
    title: "Zero-token hits",
    body: "When a plan exists, Claude reuses and adapts it instead of re-deriving from scratch. Planning cost drops to nearly nothing.",
  },
  {
    title: "Pinned to API versions",
    body: "Every plan is tied to the API version it was built against — so a hit is one you can trust, not a stale guess.",
  },
  {
    title: "Standards-normalized",
    body: "Generated plans follow a shared format, so they're actually reusable by the next person — not one dev's scratch notes.",
  },
  {
    title: "Open-source registry",
    body: "The plan base lives on GitHub. Anyone reads it; new plans land via PR. A public good that compounds with use.",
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
