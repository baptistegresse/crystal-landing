import BlueprintFlow from "./BlueprintFlow";

export default function Hero() {
  return (
    <section id="top" className="relative mx-auto max-w-6xl px-6 pt-16 pb-8 md:pt-24">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow fade-up">
          Un plugin Claude&nbsp;Code · skill + MCP · registre ouvert
        </p>

        <h1 className="fade-up delay-1 mt-5 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl">
          Arrête de re-planifier
          <br className="hidden sm:block" /> la même intégration.
        </h1>

        <p className="fade-up delay-2 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink-muted">
          Crystal est un plugin avec un registre de{" "}
          <span className="text-ink">cristaux composables et vérifiés</span> —
          connaissance d&apos;API × adaptateurs de stack. Au lieu de
          re-planifier, Claude les compose en un plan taillé pour ton{" "}
          <span className="text-ink">repo exact</span>, pour ~0 token.
        </p>

        <div className="fade-up delay-3 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href="#how" className="btn btn-primary">
            Voir comment ça marche
          </a>
          <a href="#cta" className="btn btn-ghost">
            Accès anticipé
          </a>
        </div>

        <p className="fade-up delay-4 mono mt-6 text-xs tracking-wide text-ink-faint">
          claude › /plugin install crystal
        </p>
      </div>

      {/* la pièce maîtresse — le protocole de crystallisation */}
      <div className="fade-up delay-4 mt-14 rounded-2xl border border-line bg-bg-2/40 p-3 shadow-2xl shadow-black/40 md:p-6">
        <BlueprintFlow />
      </div>
    </section>
  );
}
