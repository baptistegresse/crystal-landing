import {
  REQUEST,
  API_CRYSTAL,
  STACK_ADAPTER,
  CRYSTAL_SAMPLES,
  CRYSTAL_COUNT,
  FLYWHEEL_NOTE,
} from "./blueprintData";

/** A small cut-gem glyph — a crystal. */
function Gem({ cx, cy, s }: { cx: number; cy: number; s: number }) {
  const top = `${cx},${cy - s}`;
  const right = `${cx + 0.8 * s},${cy - 0.3 * s}`;
  const left = `${cx - 0.8 * s},${cy - 0.3 * s}`;
  const bottom = `${cx},${cy + s}`;
  const cl = `${cx - 0.4 * s},${cy - 0.3 * s}`;
  const cr = `${cx + 0.4 * s},${cy - 0.3 * s}`;
  return (
    <g>
      <path d={`M${top} L${right} L${bottom} L${left} Z`} className="bp-glow" stroke="var(--color-accent)" strokeWidth="1.1" />
      <path
        d={`M${left} L${right} M${top} L${cl} M${top} L${cr} M${cl} L${bottom} M${cr} L${bottom}`}
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="0.8"
        opacity="0.7"
      />
    </g>
  );
}

/** Desktop schematic — compose API crystal × stack adapter → your pre-plan. */
function SvgSchematic() {
  return (
    <svg
      viewBox="0 0 1040 600"
      className="w-full h-auto"
      role="img"
      aria-label="Crystal composition: Claude searches the registry, gets a verified API crystal and a stack adapter, composes them with your repo into a tailored pre-plan for zero tokens; misses generate new crystals and PR them back."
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
      <text x="24" y="234" className="bp-meta">01 · REQUEST</text>
      <text x="204" y="234" className="bp-meta">02 · SEARCH</text>
      <text x="372" y="142" className="bp-meta">CRYSTAL REGISTRY · open · versioned</text>
      <text x="712" y="246" textAnchor="middle" className="bp-meta">03 · COMPOSE</text>

      {/* registry container (holds the atoms) */}
      <rect x="372" y="150" width="252" height="300" rx="14" fill="none" stroke="var(--color-line)" strokeWidth="1" strokeDasharray="5 5" />

      {/* ---- edges ---- */}
      <path d="M180 300 L204 300" className="bp-conn" markerEnd="url(#arrow)" />
      <path d="M354 288 C374 288, 374 220, 388 220" className="bp-conn" markerEnd="url(#arrow)" />
      <path d="M354 312 C374 312, 374 380, 388 380" className="bp-conn" markerEnd="url(#arrow)" />
      <path d="M600 220 C650 220, 668 282, 681 284" className="bp-conn" markerEnd="url(#arrow)" />
      <path d="M600 380 C650 380, 668 318, 681 316" className="bp-conn" markerEnd="url(#arrow)" />
      <path d="M748 300 L812 300" className="bp-conn" markerEnd="url(#arrow-ok)" />
      {/* miss */}
      <path d="M230 350 C230 470, 300 510, 372 510" className="bp-conn" markerEnd="url(#arrow)" />
      <text x="246" y="436" className="bp-warn mono" style={{ fontSize: 10, fontWeight: 700 }}>MISS</text>
      {/* PR back */}
      <path d="M498 470 L498 450" className="bp-conn" markerEnd="url(#arrow)" />
      <text x="506" y="466" className="bp-tag" style={{ fontSize: 9 }}>PR</text>

      {/* ---- nodes ---- */}
      {/* A: Claude + skill */}
      <rect x="24" y="250" width="156" height="100" rx="12" className="bp-card" />
      <rect x="24" y="250" width="3" height="100" rx="1.5" className="bp-joint" />
      <text x="40" y="282" className="bp-tag">CRYSTAL · SKILL</text>
      <text x="40" y="306" className="bp-detail">integrate {REQUEST.provider}</text>
      <text x="40" y="326" className="bp-detail">{REQUEST.detail}</text>

      {/* B: search */}
      <rect x="196" y="242" width="166" height="116" rx="16" className="bp-glow bp-center-pulse" />
      <rect x="204" y="250" width="150" height="100" rx="14" className="bp-card-strong" />
      <text x="220" y="282" className="bp-tag">CRYSTAL · MCP</text>
      <text x="220" y="308" className="bp-title" style={{ fontSize: 16 }}>search</text>
      <text x="220" y="330" className="bp-detail">api × stack</text>

      {/* C1: API crystal */}
      <rect x="388" y="176" width="212" height="88" rx="11" className="bp-card" />
      <text x="404" y="202" className="bp-tag">API CRYSTAL</text>
      <text x="556" y="202" className="bp-ok mono" style={{ fontSize: 10, fontWeight: 700 }}>✓ verified</text>
      <text x="404" y="226" className="bp-title" style={{ fontSize: 15 }}>{API_CRYSTAL.name}</text>
      <text x="404" y="248" className="bp-detail" style={{ fontSize: 10 }}>{API_CRYSTAL.detail}</text>

      {/* C2: stack adapter */}
      <rect x="388" y="336" width="212" height="88" rx="11" className="bp-card" />
      <text x="404" y="362" className="bp-tag">STACK ADAPTER</text>
      <text x="556" y="362" className="bp-ok mono" style={{ fontSize: 10, fontWeight: 700 }}>✓ verified</text>
      <text x="404" y="386" className="bp-title" style={{ fontSize: 15 }}>{STACK_ADAPTER.name}</text>
      <text x="404" y="408" className="bp-detail" style={{ fontSize: 10 }}>{STACK_ADAPTER.detail}</text>

      {/* COMPOSE */}
      <circle cx="712" cy="300" r="38" className="bp-glow" stroke="var(--color-accent)" strokeWidth="1.4" />
      <text x="712" y="312" textAnchor="middle" className="bp-title" style={{ fontSize: 30, fill: "var(--color-accent)" }}>×</text>
      <text x="712" y="356" textAnchor="middle" className="bp-meta">+ your repo + intent</text>

      {/* D: pre-plan */}
      <rect x="812" y="250" width="200" height="100" rx="12" className="bp-card-strong" />
      <text x="828" y="282" className="bp-ok mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em" }}>PRE-PLAN</text>
      <text x="828" y="306" className="bp-title" style={{ fontSize: 15 }}>Tailored &amp; ready</text>
      <text x="828" y="328" className="bp-detail">your repo · 0 tokens</text>
      <path d="M992 298 l4 5 l8 -11" fill="none" stroke="var(--color-ok)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* E: miss -> generate atoms */}
      <rect x="372" y="470" width="252" height="80" rx="12" className="bp-card" />
      <text x="388" y="498" className="bp-warn mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em" }}>CACHE MISS</text>
      <text x="388" y="522" className="bp-title" style={{ fontSize: 14 }}>Generate crystals to spec</text>
      <text x="388" y="542" className="bp-detail" style={{ fill: "var(--color-accent)" }}>→ PR, versioned</text>

      {/* registry crystals icon */}
      <Gem cx={604} cy={166} s={9} />

      {/* flywheel caption */}
      <text x="430" y="574" textAnchor="middle" className="bp-meta" style={{ fill: "var(--color-accent)", letterSpacing: "0.05em" }}>
        ⟲ {FLYWHEEL_NOTE}
      </text>

      {/* title block */}
      <rect x="812" y="510" width="200" height="40" rx="6" className="bp-card" />
      <text x="826" y="535" className="bp-meta">CRYSTAL · COMPOSE PROTOCOL</text>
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
        <p className="mono text-[11px] text-ink-muted">api × stack</p>
      </div>

      <div className="connector-v" />

      <p className="eyebrow mb-3">Crystals from the registry</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="node node-ticks p-3">
          <div className="flex items-center justify-between">
            <p className="mono text-[10px] tracking-widest text-accent">API CRYSTAL</p>
            <span className="mono text-[10px] font-bold text-ok">✓</span>
          </div>
          <p className="mt-1 text-sm font-semibold">{API_CRYSTAL.name}</p>
          <p className="mono text-[10px] text-ink-muted">{API_CRYSTAL.detail}</p>
        </div>
        <div className="node node-ticks p-3">
          <div className="flex items-center justify-between">
            <p className="mono text-[10px] tracking-widest text-accent">STACK ADAPTER</p>
            <span className="mono text-[10px] font-bold text-ok">✓</span>
          </div>
          <p className="mt-1 text-sm font-semibold">{STACK_ADAPTER.name}</p>
          <p className="mono text-[10px] text-ink-muted">{STACK_ADAPTER.detail}</p>
        </div>
      </div>

      <p className="mono my-3 text-center text-[12px] text-accent">
        × compose + your repo ↓
      </p>

      <div className="node node-ticks border-ok/40 p-4">
        <p className="mono text-[10px] tracking-widest text-ok">PRE-PLAN</p>
        <p className="mt-1 text-sm font-semibold">Tailored &amp; ready</p>
        <p className="mono text-[11px] text-ink-muted">your repo · 0 tokens</p>
      </div>

      <div className="connector-v" />

      <p className="mono mb-2 text-[10px] font-bold tracking-widest text-warn">△ MISS</p>
      <div className="node node-ticks p-4">
        <p className="text-sm font-semibold">Generate crystals to spec</p>
        <p className="mono text-[11px] text-ink-muted">→ PR, versioned</p>
      </div>

      <div className="connector-v" />

      <p className="eyebrow mb-3">Crystal registry</p>
      <div className="node node-ticks p-4">
        <p className="mono text-[10px] tracking-widest text-accent">REGISTRY · GitHub</p>
        <ul className="mt-2 space-y-1">
          {CRYSTAL_SAMPLES.slice(0, 4).map((c) => (
            <li key={c.key} className="flex items-center gap-2 mono text-[12px]">
              <span className={c.kind === "api" ? "text-accent" : "text-ink"}>▸ {c.key}</span>
              <span className="text-[9px] tracking-widest text-ink-faint">
                {c.kind === "api" ? "API" : "ADAPTER"}
              </span>
            </li>
          ))}
          <li className="mono text-[11px] text-ink-faint">+ {CRYSTAL_COUNT}</li>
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
