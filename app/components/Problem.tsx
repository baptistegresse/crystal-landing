const PAINS = [
  {
    code: "GASPILLAGE · REDONDANT",
    title: "Tout le monde re-dérive le même plan",
    body: "« Intégrer Stripe en FastAPI » est planifié de zéro des milliers de fois par jour. Même API, même stack, même raisonnement — encore et encore.",
  },
  {
    code: "GASPILLAGE · TOKENS",
    title: "~200k tokens, puis envolés",
    body: "Un bon plan d'intégration coûte une fortune en exploration et raisonnement — et il s'évapore dès que la session se termine.",
  },
  {
    code: "GASPILLAGE · CLOISONNÉ",
    title: "Ton meilleur plan ne sert à personne",
    body: "Le plan que tu viens de durement bâtir meurt dans ta fenêtre de contexte. Le dev suivant — et l'agent suivant — repart de zéro.",
  },
];

export default function Problem() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">Le problème</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Les agents repaient plein tarif pour la même réflexion.
        </h2>
        <p className="mt-4 text-lg text-ink-muted">
          Planifier une intégration d&apos;API, c&apos;est du raisonnement
          coûteux — et quasi jamais réutilisé. Du compute éphémère, redondant,
          prisonnier d&apos;une seule session.
        </p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {PAINS.map((pain) => (
          <div key={pain.code} className="node node-ticks card-hover p-6">
            <p className="mono text-[11px] tracking-widest text-block">
              {pain.code}
            </p>
            <h3 className="mt-3 text-lg font-semibold">{pain.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {pain.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
