import {
  REQUEST,
  GENERIC_PLAN,
  REGISTRY_SAMPLES,
  REGISTRY_COUNT,
  FLYWHEEL_NOTE,
} from "./blueprintData";

/** A small cut-gem glyph — the crystallized plan. */
function Gem({ cx, cy, s }: { cx: number; cy: number; s: number }) {
  const top = `${cx},${cy - s}`;
  const right = `${cx + 0.8 * s},${cy - 0.3 * s}`;
  const left = `${cx - 0.8 * s},${cy - 0.3 * s}`;
  const bottom = `${cx},${cy + s}`;
  const cl = `${cx - 0.4 * s},${cy - 0.3 * s}`;
  const cr = `${cx + 0.4 * s},${cy - 0.3 * s}`;
  return (
    <g>
      <path
        d={`M${top} L${right} L${bottom} L${left} Z`}
        className="bp-glow"
        stroke="var(--color-accent)"
        strokeWidth="1.2"
      />
      <path
        d={`M${left} L${right} M${top} L${cl} M${top} L${cr} M${cl} L${bottom} M${cr} L${bottom}`}
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="0.9"
        opacity="0.7"
      />
    </g>
  );
}

/** Desktop schematic — generic plan → ADAPT → your pre-plan, with the contribution flywheel. */
function SvgSchematic() {
  return (
    <svg
      viewBox="0 0 1040 600"
      className="w-full h-auto"
      role="img"
      aria-label="Crystal protocol: Claude searches the registry, gets a generic API-versioned plan, adapts it to your exact stack and repo into a pre-plan for zero tokens; on a miss it generates one to standards and PRs it back, growing the registry."
    >
      <defs>
        <marker id="arrow" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" className="bp-joint" />
        </marker>
        <marker id="arrow-ok" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" className="bp-ok" />
        </marker>
      </defs>

      {/* sheet frame + corner ticks */}
      <rect x="16" y="16" width="1008" height="568" rx="8" className="bp-frame" />
      <path
        d="M16 44 L16 16 L44 16 M996 16 L1024 16 L1024 44 M1024 556 L1024 584 L996 584 M44 584 L16 584 L16 556"
        className="bp-frame"
        fill="none"
      />

      {/* callouts */}
      <text x="30" y="84" className="bp-meta">01 · REQUEST</text>
      <text x="268" y="84" className="bp-meta">02 · SEARCH</text>
      <text x="488" y="360" className="bp-meta">03 · PLAN BASE</text>

      {/* ---- top spine edges ---- */}
      <path d="M218 148 L268 148" className="bp-conn" markerEnd="url(#arrow)" />
      <path d="M438 148 L488 148" className="bp-conn" markerEnd="url(#arrow-ok)" />
      <text x="450" y="138" className="bp-ok mono" style={{ fontSize: 10, fontWeight: 700 }}>HIT</text>
      <path d="M668 148 L702 148" className="bp-conn" markerEnd="url(#arrow)" />
      <path d="M786 148 L820 148" className="bp-conn" markerEnd="url(#arrow-ok)" />
      <text x="744" y="118" textAnchor="middle" className="bp-meta">
        your stack + repo
      </text>

      {/* ---- registry / miss edges ---- */}
      {/* registry serves the generic plan up to C */}
      <path d="M593 372 L593 200" className="bp-conn" markerEnd="url(#arrow)" />
      <text x="602" y="296" className="bp-meta">served</text>
      {/* search -> generate (miss) */}
      <path d="M353 200 C353 300, 340 300, 340 372" className="bp-conn" markerEnd="url(#arrow)" />
      <text x="298" y="300" className="bp-warn mono" style={{ fontSize: 10, fontWeight: 700 }}>MISS</text>
      {/* generate -> registry (PR) */}
      <path d="M440 432 L488 432" className="bp-conn" markerEnd="url(#arrow)" />
      {/* flywheel: registry -> search */}
      <path d="M520 528 C240 558, 226 250, 268 178" className="bp-conn" markerEnd="url(#arrow)" opacity="0.5" />
      <text x="360" y="556" textAnchor="middle" className="bp-meta" style={{ fill: "var(--color-accent)", letterSpacing: "0.06em" }}>
        {FLYWHEEL_NOTE}
      </text>

      {/* ---- nodes ---- */}
      {/* A: Claude + Crystal skill */}
      <rect x="30" y="96" width="188" height="104" rx="12" className="bp-card" />
      <rect x="30" y="96" width="3" height="104" rx="1.5" className="bp-joint" />
      <text x="48" y="126" className="bp-tag">CRYSTAL · SKILL</text>
      <text x="48" y="150" className="bp-detail">integrate {REQUEST.provider}</text>
      <text x="48" y="170" className="bp-detail">{REQUEST.detail}</text>

      {/* B: search (MCP hub) */}
      <rect x="260" y="88" width="186" height="120" rx="16" className="bp-glow bp-center-pulse" />
      <rect x="268" y="96" width="170" height="104" rx="14" className="bp-card-strong" />
      <text x="284" y="126" className="bp-tag">CRYSTAL · MCP</text>
      <text x="284" y="152" className="bp-title" style={{ fontSize: 16 }}>search</text>
      <text x="284" y="174" className="bp-detail">api@ver × stack</text>

      {/* C: generic plan */}
      <rect x="488" y="96" width="180" height="104" rx="12" className="bp-card" />
      <text x="504" y="126" className="bp-tag">GENERIC PLAN</text>
      <text x="504" y="152" className="bp-title" style={{ fontSize: 16 }}>Reusable</text>
      <text x="504" y="174" className="bp-detail">{GENERIC_PLAN.version} · {GENERIC_PLAN.note}</text>
      <Gem cx={640} cy={150} s={16} />

      {/* ADAPT transform */}
      <rect x="702" y="130" width="84" height="36" rx="10" className="bp-card-strong" />
      <text x="744" y="153" textAnchor="middle" className="bp-tag" style={{ fontSize: 12, letterSpacing: "0.18em" }}>
        ADAPT
      </text>

      {/* D: your pre-plan */}
      <rect x="820" y="96" width="188" height="104" rx="12" className="bp-card-strong" />
      <text x="836" y="126" className="bp-ok mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em" }}>
        YOUR PRE-PLAN
      </text>
      <text x="836" y="152" className="bp-title" style={{ fontSize: 16 }}>Tailored &amp; ready</text>
      <text x="836" y="174" className="bp-detail">exact context · 0 tokens</text>
      <path d="M984 146 l4 5 l8 -11" fill="none" stroke="var(--color-ok)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* E: generate (miss) */}
      <rect x="240" y="372" width="200" height="120" rx="12" className="bp-card" />
      <text x="256" y="402" className="bp-warn mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em" }}>
        CACHE MISS
      </text>
      <text x="256" y="426" className="bp-title" style={{ fontSize: 15 }}>Generate w/ standards</text>
      <text x="256" y="448" className="bp-detail">~200k tokens · once</text>
      <text x="256" y="468" className="bp-detail" style={{ fill: "var(--color-accent)" }}>→ generalize, then PR</text>

      {/* F: plan base */}
      <rect x="488" y="372" width="210" height="158" rx="12" className="bp-card" />
      <text x="508" y="402" className="bp-tag">PLAN_BASE</text>
      <text x="508" y="426" className="bp-title" style={{ fontSize: 16 }}>Open registry</text>
      <text x="508" y="446" className="bp-detail">GitHub · API-versioned</text>
      <line x1="508" y1="458" x2="678" y2="458" className="bp-frame" />
      {REGISTRY_SAMPLES.slice(0, 2).map((entry, i) => (
        <text
          key={entry.key}
          x="508"
          y={480 + i * 20}
          className={entry.active ? "bp-row" : "bp-detail"}
          style={{ fontSize: 11.5, fill: entry.active ? "var(--color-accent)" : undefined }}
        >
          ▸ {entry.key}
        </text>
      ))}
      <text x="508" y="522" className="bp-meta">+ {REGISTRY_COUNT}</text>
      <Gem cx={668} cy={398} s={11} />

      {/* title block */}
      <rect x="708" y="540" width="300" height="30" rx="6" className="bp-card" />
      <text x="722" y="560" className="bp-meta">CRYSTAL · CRYSTALLIZATION PROTOCOL</text>
    </svg>
  );
}

/** Mobile fallback — same story, stacked. */
function MobileFlow() {
  return (
    <div className="flex flex-col">
      <p className="eyebrow mb-3">01 · Request</p>
      <div className="node node-ticks p-4">
        <p className="mono text-[10px] tracking-widest text-accent">CRYSTAL · SKILL</p>
        <p className="mt-1 text-sm">integrate {REQUEST.provider}</p>
        <p className="mono text-[11px] text-ink-muted">{REQUEST.detail}</p>
      </div>

      <div className="connector-v" />

      <p className="eyebrow mb-3">02 · Search</p>
      <div className="node node-ticks border-accent/40 p-4">
        <p className="mono text-[10px] tracking-widest text-accent">CRYSTAL · MCP</p>
        <p className="mt-1 font-semibold">search</p>
        <p className="mono text-[11px] text-ink-muted">api@ver × stack</p>
      </div>

      <div className="connector-v" />

      {/* HIT path */}
      <p className="mono mb-2 text-[10px] font-bold tracking-widest text-ok">✓ HIT</p>
      <div className="flex items-stretch gap-2">
        <div className="node node-ticks flex-1 p-3">
          <p className="mono text-[10px] tracking-widest text-accent">GENERIC PLAN</p>
          <p className="mt-1 text-sm font-semibold">{GENERIC_PLAN.version}</p>
          <p className="mono text-[10px] text-ink-muted">reusable</p>
        </div>
        <div className="flex items-center">
          <span className="mono rounded border border-accent/50 px-2 py-1 text-[10px] tracking-widest text-accent">
            ADAPT →
          </span>
        </div>
        <div className="node node-ticks flex-1 border-ok/40 p-3">
          <p className="mono text-[10px] tracking-widest text-ok">PRE-PLAN</p>
          <p className="mt-1 text-sm font-semibold">tailored</p>
          <p className="mono text-[10px] text-ink-muted">0 tokens</p>
        </div>
      </div>

      <div className="connector-v" />

      {/* MISS path */}
      <p className="mono mb-2 text-[10px] font-bold tracking-widest text-warn">△ MISS</p>
      <div className="node node-ticks p-4">
        <p className="text-sm font-semibold">Generate w/ standards</p>
        <p className="mono text-[11px] text-ink-muted">~200k once → generalize → PR (vAPI)</p>
      </div>

      <div className="connector-v" />

      <p className="eyebrow mb-3">03 · Plan base</p>
      <div className="node node-ticks p-4">
        <p className="mono text-[10px] tracking-widest text-accent">PLAN_BASE</p>
        <p className="mt-1 font-semibold">Open registry · GitHub</p>
        <ul className="mt-2 space-y-1">
          {REGISTRY_SAMPLES.map((entry) => (
            <li
              key={entry.key}
              className={`mono text-[12px] ${entry.active ? "text-accent" : "text-ink-muted"}`}
            >
              ▸ {entry.key}
            </li>
          ))}
          <li className="mono text-[11px] text-ink-faint">+ {REGISTRY_COUNT}</li>
        </ul>
      </div>

      <p className="mono mt-5 text-center text-[11px] text-accent/80">⟲ {FLYWHEEL_NOTE}</p>
    </div>
  );
}

export default function BlueprintFlow() {
  return (
    <div className="w-full">
      <div className="hidden md:block">
        <SvgSchematic />
      </div>
      <div className="md:hidden">
        <MobileFlow />
      </div>
    </div>
  );
}
