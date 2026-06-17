import { Logo } from "./Logo";

const PLANS = [
  { key: "stripe@v1 × fastapi", domain: "payments", hits: "3.1k" },
  { key: "soundcharts@2.3 × django-drf", domain: "music data", hits: "1.2k" },
  { key: "openai@v1 × nextjs", domain: "ai", hits: "5.6k" },
  { key: "twilio@2010 × rails", domain: "sms", hits: "890" },
  { key: "supabase@v2 × remix", domain: "backend", hits: "1.7k" },
];

const CONTRIBUTE = [
  "Hit a cache miss on a new API",
  "Claude generates the plan to spec",
  "Generalize it, then auto-PR",
  "Merged → a hit for everyone next",
];

export default function Registry() {
  return (
    <section id="registry" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">The registry</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          An open plan base that compounds.
        </h2>
        <p className="mt-4 text-lg text-ink-muted">
          Every crystallized plan is a brick in a shared, public library, pinned
          to its API version. The more it&apos;s used, the more it&apos;s worth —
          and the cheaper the next integration gets for everyone.
        </p>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-5">
        {/* registry browser */}
        <div className="node node-ticks overflow-hidden lg:col-span-3">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <span className="mono text-[11px] tracking-widest text-ink-muted">
              PLAN_BASE / crystallized
            </span>
            <span className="mono text-[11px] text-accent">1,240 plans</span>
          </div>
          <ul>
            {PLANS.map((plan, i) => (
              <li
                key={plan.key}
                className={`flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-panel/50 ${
                  i !== PLANS.length - 1 ? "border-b border-line/60" : ""
                }`}
              >
                <Logo className="h-4 w-4 shrink-0 text-accent/80" />
                <span className="mono flex-1 truncate text-sm">{plan.key}</span>
                <span className="mono hidden rounded border border-line px-2 py-0.5 text-[10px] tracking-wide text-ink-faint sm:inline">
                  {plan.domain}
                </span>
                <span className="mono w-14 text-right text-xs text-ink-muted">
                  {plan.hits} hits
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* contribute */}
        <div className="node node-ticks flex flex-col p-6 lg:col-span-2">
          <p className="mono text-[11px] tracking-widest text-accent">
            CONTRIBUTE
          </p>
          <h3 className="mt-3 text-lg font-semibold">
            Misses turn into commits.
          </h3>
          <ol className="mt-4 flex-1 space-y-3">
            {CONTRIBUTE.map((step, i) => (
              <li key={step} className="flex gap-3">
                <span className="mono text-sm text-accent">{i + 1}</span>
                <span className="text-sm text-ink-muted">{step}</span>
              </li>
            ))}
          </ol>
          <a href="#cta" className="btn btn-ghost mt-6 justify-center">
            Browse the registry
          </a>
        </div>
      </div>
    </section>
  );
}
