import BlueprintFlow from "./BlueprintFlow";

export default function Hero() {
  return (
    <section id="top" className="relative mx-auto max-w-6xl px-6 pt-16 pb-8 md:pt-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow fade-up">
          A Claude&nbsp;Code plugin · skill + MCP · open registry
        </p>

        <h1 className="fade-up delay-1 mt-5 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
          Stop re-planning the
          <br className="hidden sm:block" /> same integration.
        </h1>

        <p className="fade-up delay-2 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
          Crystal is a plugin that gives Claude a{" "}
          <span className="text-ink">registry of crystallized integration plans</span>
          . Before it burns ~200k tokens planning, Claude finds a generic plan
          someone already made — and adapts it to your{" "}
          <span className="text-ink">exact stack and codebase</span>.
        </p>

        <div className="fade-up delay-3 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#how" className="btn btn-primary">
            See how it works
          </a>
          <a href="#cta" className="btn btn-ghost">
            Get early access
          </a>
        </div>

        <p className="fade-up delay-4 mono mt-6 text-xs tracking-wide text-ink-faint">
          claude › /plugin install crystal
        </p>
      </div>

      {/* the money shot — the crystallization protocol */}
      <div className="fade-up delay-4 mt-14 rounded-2xl border border-line bg-bg-2/40 p-3 shadow-2xl shadow-black/40 md:p-6">
        <BlueprintFlow />
      </div>
    </section>
  );
}
