const PIECES = [
  {
    tag: "LE SKILL",
    title: "Tourne dans Claude Code",
    body: "Un skill qui connaît le protocole. Il s'active sur le travail d'intégration — aucun nouvel outil, aucun changement de contexte.",
  },
  {
    tag: "LE MCP",
    title: "Parle au registre",
    body: "Le serveur MCP Crystal expose trois appels : chercher des cristaux, les récupérer, en soumettre. Toute la surface tient là.",
  },
  {
    tag: "LES CRISTAUX",
    title: "Des atomes composables et vérifiés",
    body: "Pas des plans monolithiques — des cristaux d'API et des adaptateurs de stack qui se recombinent. Chacun porte des tests et une version d'API, sur GitHub ouvert.",
  },
];

const VERBS = [
  { verb: "RECHERCHER", body: "matche les atomes API × stack" },
  { verb: "COMPOSER", body: "cristal d'API × adaptateur de stack" },
  { verb: "ADAPTER", body: "le façonne à ton repo" },
  { verb: "CONTRIBUER", body: "PR de nouveaux cristaux" },
];

export default function Protocol() {
  return (
    <section id="protocol" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">Le protocole</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Un plugin. Un protocole. Quatre gestes.
        </h2>
        <p className="mt-4 text-lg text-ink-muted">
          Crystal est un plugin Claude&nbsp;Code — un skill plus un serveur MCP —
          qui implémente le{" "}
          <span className="text-ink">Crystallization Protocol</span> : un contrat
          pour trouver, composer et partager des cristaux d&apos;intégration
          réutilisables.
        </p>
      </div>

      {/* les trois pièces */}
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

      {/* les quatre verbes */}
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
