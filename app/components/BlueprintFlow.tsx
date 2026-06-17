import {
  REQUEST,
  API_CRYSTAL,
  STACK_ADAPTER,
  CRYSTAL_SAMPLES,
  CRYSTAL_COUNT,
  FLYWHEEL_NOTE,
} from "./blueprintData";

/** Petit glyphe de gemme taillée — un cristal. */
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

/** Schéma desktop — compose cristal d'API × adaptateur de stack → ton pré-plan. */
function SvgSchematic() {
  return (
    <svg
      viewBox="0 0 1040 600"
      className="w-full h-auto"
      role="img"
      aria-label="Composition Crystal : Claude cherche dans le registre, récupère un cristal d'API vérifié et un adaptateur de stack, les compose avec ton repo en un pré-plan taillé pour zéro token ; les miss génèrent de nouveaux cristaux et les poussent en PR."
    >
      <defs>
        <marker id="arrow" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" className="bp-joint" />
        </marker>
        <marker id="arrow-ok" markerWidth="9" markerHeight="9" refX="6" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" className="bp-ok" />
        </marker>
      </defs>

      {/* cadre + repères de coin */}
      <rect x="16" y="16" width="1008" height="568" rx="8" className="bp-frame" />
      <path
        d="M16 44 L16 16 L44 16 M996 16 L1024 16 L1024 44 M1024 556 L1024 584 L996 584 M44 584 L16 584 L16 556"
        className="bp-frame"
        fill="none"
      />

      {/* annotations */}
      <text x="24" y="234" className="bp-meta">01 · DEMANDE</text>
      <text x="204" y="234" className="bp-meta">02 · RECHERCHE</text>
      <text x="372" y="142" className="bp-meta">REGISTRE CRYSTAL · ouvert · versionné</text>
      <text x="712" y="246" textAnchor="middle" className="bp-meta">03 · COMPOSITION</text>

      {/* conteneur du registre (contient les atomes) */}
      <rect x="372" y="150" width="252" height="300" rx="14" fill="none" stroke="var(--color-line)" strokeWidth="1" strokeDasharray="5 5" />

      {/* ---- arêtes ---- */}
      <path d="M180 300 L204 300" className="bp-conn" markerEnd="url(#arrow)" />
      <path d="M354 288 C374 288, 374 220, 388 220" className="bp-conn" markerEnd="url(#arrow)" />
      <path d="M354 312 C374 312, 374 380, 388 380" className="bp-conn" markerEnd="url(#arrow)" />
      <path d="M600 220 C650 220, 668 282, 681 284" className="bp-conn" markerEnd="url(#arrow)" />
      <path d="M600 380 C650 380, 668 318, 681 316" className="bp-conn" markerEnd="url(#arrow)" />
      <path d="M748 300 L812 300" className="bp-conn" markerEnd="url(#arrow-ok)" />
      {/* miss */}
      <path d="M230 350 C230 470, 300 510, 372 510" className="bp-conn" markerEnd="url(#arrow)" />
      <text x="246" y="436" className="bp-warn mono" style={{ fontSize: 10, fontWeight: 700 }}>MISS</text>
      {/* PR retour */}
      <path d="M498 470 L498 450" className="bp-conn" markerEnd="url(#arrow)" />
      <text x="506" y="466" className="bp-tag" style={{ fontSize: 9 }}>PR</text>

      {/* ---- nœuds ---- */}
      {/* A : Claude + skill */}
      <rect x="24" y="250" width="156" height="100" rx="12" className="bp-card" />
      <rect x="24" y="250" width="3" height="100" rx="1.5" className="bp-joint" />
      <text x="40" y="282" className="bp-tag">CRYSTAL · SKILL</text>
      <text x="40" y="306" className="bp-detail">intègre {REQUEST.provider}</text>
      <text x="40" y="326" className="bp-detail">{REQUEST.detail}</text>

      {/* B : recherche */}
      <rect x="196" y="242" width="166" height="116" rx="16" className="bp-glow bp-center-pulse" />
      <rect x="204" y="250" width="150" height="100" rx="14" className="bp-card-strong" />
      <text x="220" y="282" className="bp-tag">CRYSTAL · MCP</text>
      <text x="220" y="308" className="bp-title" style={{ fontSize: 16 }}>cherche</text>
      <text x="220" y="330" className="bp-detail">api × stack</text>

      {/* C1 : cristal d'API */}
      <rect x="388" y="176" width="212" height="88" rx="11" className="bp-card" />
      <text x="404" y="202" className="bp-tag">CRISTAL API</text>
      <text x="556" y="202" className="bp-ok mono" style={{ fontSize: 10, fontWeight: 700 }}>✓ vérifié</text>
      <text x="404" y="226" className="bp-title" style={{ fontSize: 15 }}>{API_CRYSTAL.name}</text>
      <text x="404" y="248" className="bp-detail" style={{ fontSize: 10 }}>{API_CRYSTAL.detail}</text>

      {/* C2 : adaptateur de stack */}
      <rect x="388" y="336" width="212" height="88" rx="11" className="bp-card" />
      <text x="404" y="362" className="bp-tag">ADAPTATEUR STACK</text>
      <text x="556" y="362" className="bp-ok mono" style={{ fontSize: 10, fontWeight: 700 }}>✓ vérifié</text>
      <text x="404" y="386" className="bp-title" style={{ fontSize: 15 }}>{STACK_ADAPTER.name}</text>
      <text x="404" y="408" className="bp-detail" style={{ fontSize: 10 }}>{STACK_ADAPTER.detail}</text>

      {/* COMPOSITION */}
      <circle cx="712" cy="300" r="38" className="bp-glow" stroke="var(--color-accent)" strokeWidth="1.4" />
      <text x="712" y="312" textAnchor="middle" className="bp-title" style={{ fontSize: 30, fill: "var(--color-accent)" }}>×</text>
      <text x="712" y="356" textAnchor="middle" className="bp-meta">+ ton repo + intention</text>

      {/* D : pré-plan */}
      <rect x="812" y="250" width="200" height="100" rx="12" className="bp-card-strong" />
      <text x="828" y="282" className="bp-ok mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em" }}>PRÉ-PLAN</text>
      <text x="828" y="306" className="bp-title" style={{ fontSize: 15 }}>Taillé &amp; prêt</text>
      <text x="828" y="328" className="bp-detail">ton repo · 0 token</text>
      <path d="M992 298 l4 5 l8 -11" fill="none" stroke="var(--color-ok)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* E : miss -> génère des cristaux */}
      <rect x="372" y="470" width="252" height="80" rx="12" className="bp-card" />
      <text x="388" y="498" className="bp-warn mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em" }}>CACHE MISS</text>
      <text x="388" y="522" className="bp-title" style={{ fontSize: 14 }}>Génère des cristaux</text>
      <text x="388" y="542" className="bp-detail" style={{ fill: "var(--color-accent)" }}>→ PR, versionné</text>

      {/* icône cristaux du registre */}
      <Gem cx={604} cy={166} s={9} />

      {/* légende flywheel */}
      <text x="430" y="574" textAnchor="middle" className="bp-meta" style={{ fill: "var(--color-accent)", letterSpacing: "0.05em" }}>
        ⟲ {FLYWHEEL_NOTE}
      </text>

      {/* cartouche */}
      <rect x="812" y="510" width="200" height="40" rx="6" className="bp-card" />
      <text x="826" y="535" className="bp-meta">CRYSTAL · PROTOCOLE COMPOSE</text>
    </svg>
  );
}

/** Fallback mobile — même histoire, empilée. */
function MobileFlow() {
  return (
    <div className="flex flex-col">
      <p className="eyebrow mb-3">01 · Demande</p>
      <div className="node node-ticks p-4">
        <p className="mono text-[10px] tracking-widest text-accent">CRYSTAL · SKILL</p>
        <p className="mt-1 text-sm">intègre {REQUEST.provider}</p>
        <p className="mono text-[11px] text-ink-muted">{REQUEST.detail}</p>
      </div>

      <div className="connector-v" />

      <p className="eyebrow mb-3">02 · Recherche</p>
      <div className="node node-ticks border-accent/40 p-4">
        <p className="mono text-[10px] tracking-widest text-accent">CRYSTAL · MCP</p>
        <p className="mt-1 font-semibold">cherche</p>
        <p className="mono text-[11px] text-ink-muted">api × stack</p>
      </div>

      <div className="connector-v" />

      <p className="eyebrow mb-3">Cristaux du registre</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="node node-ticks p-3">
          <div className="flex items-center justify-between">
            <p className="mono text-[10px] tracking-widest text-accent">CRISTAL API</p>
            <span className="mono text-[10px] font-bold text-ok">✓</span>
          </div>
          <p className="mt-1 text-sm font-semibold">{API_CRYSTAL.name}</p>
          <p className="mono text-[10px] text-ink-muted">{API_CRYSTAL.detail}</p>
        </div>
        <div className="node node-ticks p-3">
          <div className="flex items-center justify-between">
            <p className="mono text-[10px] tracking-widest text-accent">ADAPTATEUR STACK</p>
            <span className="mono text-[10px] font-bold text-ok">✓</span>
          </div>
          <p className="mt-1 text-sm font-semibold">{STACK_ADAPTER.name}</p>
          <p className="mono text-[10px] text-ink-muted">{STACK_ADAPTER.detail}</p>
        </div>
      </div>

      <p className="mono my-3 text-center text-[12px] text-accent">
        × compose + ton repo ↓
      </p>

      <div className="node node-ticks border-ok/40 p-4">
        <p className="mono text-[10px] tracking-widest text-ok">PRÉ-PLAN</p>
        <p className="mt-1 text-sm font-semibold">Taillé &amp; prêt</p>
        <p className="mono text-[11px] text-ink-muted">ton repo · 0 token</p>
      </div>

      <div className="connector-v" />

      <p className="mono mb-2 text-[10px] font-bold tracking-widest text-warn">△ MISS</p>
      <div className="node node-ticks p-4">
        <p className="text-sm font-semibold">Génère des cristaux aux standards</p>
        <p className="mono text-[11px] text-ink-muted">→ PR, versionné</p>
      </div>

      <div className="connector-v" />

      <p className="eyebrow mb-3">Registre de cristaux</p>
      <div className="node node-ticks p-4">
        <p className="mono text-[10px] tracking-widest text-accent">REGISTRE · GitHub</p>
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
