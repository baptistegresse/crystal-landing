const FEATURES = [
  {
    title: "Composable, pas monolithique",
    body: "Cristaux d'API × adaptateurs de stack se recombinent en n'importe quelle intégration. Un cristal sert des dizaines de plans — la réutilisation se cumule de façon combinatoire.",
  },
  {
    title: "Vérifié & vivant",
    body: "Chaque cristal embarque des tests et une version d'API. Un CI revalide contre l'API live, donc un cristal périmé est signalé — jamais cru aveuglément.",
  },
  {
    title: "Se renforce à l'usage",
    body: "Chaque réutilisation et correctif remonte. Les cristaux deviennent plus fiables à mesure qu'on les utilise — l'actif se renforce au lieu d'être consommé.",
  },
  {
    title: "S'adapte à ton repo",
    body: "Les cristaux génériques sont façonnés à ton code et tes conventions — la bonne altitude, jamais de bouillie générique.",
  },
  {
    title: "Registre open-source",
    body: "Les cristaux vivent sur GitHub, versionnés, contribués par PR. Un bien commun qui se cumule à chaque intégration.",
  },
  {
    title: "Aucun nouveau workflow",
    body: "C'est un plugin. Le skill s'active dans le plan mode de Claude Code automatiquement — rien de neuf à apprendre ou lancer.",
  },
];

export default function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">Fonctionnalités</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          De la memoization, pour ce que les agents répètent le plus.
        </h2>
      </div>

      <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => (
          <div
            key={feature.title}
            className="group bg-bg-2/60 p-6 transition-colors hover:bg-panel/70"
          >
            <div className="flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent transition-transform group-hover:scale-150" />
              <h3 className="text-lg font-semibold">{feature.title}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {feature.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
