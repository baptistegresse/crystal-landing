import { Logo } from "./Logo";

const CRYSTALS = [
  { key: "openai@v1", kind: "API", hits: "6.0k" },
  { key: "nextjs-app-router", kind: "ADAPTER", hits: "5.6k" },
  { key: "django-drf", kind: "ADAPTER", hits: "4.4k" },
  { key: "stripe@v1", kind: "API", hits: "3.1k" },
  { key: "soundcharts@2.3", kind: "API", hits: "1.2k" },
];

const CONTRIBUTE = [
  "Hit a miss on a new API or stack",
  "Claude generates the crystal to spec",
  "Tests pass → auto-PR, versioned",
  "Merged → composable for everyone",
];

export default function Registry() {
  return (
    <section id="registry" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">The registry</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          A library of crystals that compounds.
        </h2>
        <p className="mt-4 text-lg text-ink-muted">
          API crystals and stack adapters, each verified and pinned to a version.
          They recombine into any integration — and every reuse makes the next
          one cheaper for everyone.
        </p>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-5">
        {/* registry browser */}
        <div className="node node-ticks overflow-hidden lg:col-span-3">
          <div className="flex items-center justify-between border-b border-line px-5 py-3">
            <span className="mono text-[11px] tracking-widest text-ink-muted">
              CRYSTAL_REGISTRY
            </span>
            <span className="mono text-[11px] text-accent">1,240 crystals</span>
          </div>
          <ul>
            {CRYSTALS.map((c, i) => (
              <li
                key={c.key}
                className={`flex items-center gap-3 px-5 py-3.5 transition-colors hover:bg-panel/50 ${
                  i !== CRYSTALS.length - 1 ? "border-b border-line/60" : ""
                }`}
              >
                <Logo className="h-4 w-4 shrink-0 text-accent/80" />
                <span className="mono flex-1 truncate text-sm">{c.key}</span>
                <span className="mono text-[10px] font-bold text-ok">✓</span>
                <span className="mono hidden w-16 rounded border border-line px-2 py-0.5 text-center text-[10px] tracking-wide text-ink-faint sm:inline">
                  {c.kind}
                </span>
                <span className="mono w-14 text-right text-xs text-ink-muted">
                  {c.hits} hits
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
            Misses turn into crystals.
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
