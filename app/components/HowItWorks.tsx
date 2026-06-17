const STEPS = [
  {
    n: "01",
    title: "Ask Claude to integrate an API",
    body: "Work like always — “add these 3 Soundcharts endpoints in Django REST.” The Crystal skill activates on its own.",
    tag: "REQUEST",
  },
  {
    n: "02",
    title: "Crystal searches the registry",
    body: "Over MCP, the skill looks up a crystallized plan keyed by API@version × stack — before spending a single planning token.",
    tag: "SEARCH",
  },
  {
    n: "03",
    title: "Adapt the plan to your exact context",
    body: "On a hit, it pulls the generic plan and tailors it to your real stack and existing codebase — a ready pre-plan, for ~0 tokens.",
    tag: "ADAPT",
  },
  {
    n: "04",
    title: "Miss? Generate, then crystallize",
    body: "No plan yet? Claude generates one to Crystal's standards, generalizes it, and offers to PR it back — pinned to the API version.",
    tag: "CRYSTALLIZE",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">How it works</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          A cache for agent reasoning — in four steps.
        </h2>
      </div>

      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <li key={step.n} className="relative">
            <div className="node node-ticks card-hover h-full p-6">
              <div className="flex items-center justify-between">
                <span className="mono text-3xl font-semibold text-accent/80">
                  {step.n}
                </span>
                <span className="mono rounded border border-line px-2 py-0.5 text-[10px] tracking-widest text-ink-faint">
                  {step.tag}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {step.body}
              </p>
            </div>
            {i < STEPS.length - 1 && (
              <span
                aria-hidden
                className="mono absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-accent lg:block"
              >
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
