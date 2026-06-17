const PIECES = [
  {
    tag: "THE SKILL",
    title: "Runs inside Claude Code",
    body: "A plugin skill that knows the protocol. It activates on integration work — no new tool, no context switch.",
  },
  {
    tag: "THE MCP",
    title: "Talks to the registry",
    body: "The Crystal MCP server exposes three calls: search crystals, fetch them, submit new ones. That's the whole surface.",
  },
  {
    tag: "THE CRYSTALS",
    title: "Composable, verified atoms",
    body: "Not monolithic plans — API crystals and stack adapters that recombine. Each carries tests and an API version, on open GitHub.",
  },
];

const VERBS = [
  { verb: "SEARCH", body: "match API × stack atoms" },
  { verb: "COMPOSE", body: "API crystal × stack adapter" },
  { verb: "ADAPT", body: "shape it to your repo" },
  { verb: "CONTRIBUTE", body: "PR new crystals back" },
];

export default function Protocol() {
  return (
    <section id="protocol" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">The protocol</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          One plugin. One protocol. Four moves.
        </h2>
        <p className="mt-4 text-lg text-ink-muted">
          Crystal is a Claude&nbsp;Code plugin — a skill plus an MCP server — that
          implements the{" "}
          <span className="text-ink">Crystallization Protocol</span>: a contract
          for finding, composing, and sharing reusable integration crystals.
        </p>
      </div>

      {/* the three pieces */}
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {PIECES.map((piece) => (
          <div key={piece.tag} className="node node-ticks card-hover p-6">
            <p className="mono text-[11px] tracking-widest text-accent">
              {piece.tag}
            </p>
            <h3 className="mt-3 text-lg font-semibold">{piece.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {piece.body}
            </p>
          </div>
        ))}
      </div>

      {/* the four verbs */}
      <div className="mt-4 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {VERBS.map((v, i) => (
          <div key={v.verb} className="flex items-center gap-3 bg-bg-2/60 p-5">
            <span className="mono text-sm text-accent/70">0{i + 1}</span>
            <div>
              <p className="mono text-sm font-semibold tracking-wide">{v.verb}</p>
              <p className="mono mt-0.5 text-[11px] text-ink-muted">{v.body}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
