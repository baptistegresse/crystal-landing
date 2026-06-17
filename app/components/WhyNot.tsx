const OBJECTIONS = [
  {
    q: "« Prends juste des docs-pour-LLM (Context7, llms.txt). »",
    a: "Les docs disent comment une API marche. Elles ne portent pas les décisions — le modèle de données, les pièges, les trois approches qui ont échoué, les tests qui passent. Un cristal encode le chemin qui a vraiment marché.",
  },
  {
    q: "« Le plan mode planifie déjà. »",
    a: "Et il re-dérive à chaque fois, dans ton contexte, puis jette tout à la fin de la session. Crystal est la couche mémoire qui manque au plan mode — réutilisable, vérifiée, partagée.",
  },
  {
    q: "« On commit nos plans dans le repo. »",
    a: "Ça t'aide, une fois, dans un repo. Les cristaux sont des atomes composables partagés entre projets, équipes et personnes — et épinglés à la version exacte de l'API.",
  },
  {
    q: "« C'est pas juste du prompt caching ? »",
    a: "Le prompt caching réutilise un prompt dans une session. Crystal réutilise le raisonnement entre sessions, repos et développeurs — et ça se cumule à mesure que le registre grandit.",
  },
];

export default function WhyNot() {
  return (
    <section id="why-not" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">Pourquoi pas juste…</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Les objections évidentes — désamorcées.
        </h2>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {OBJECTIONS.map((o) => (
          <div key={o.q} className="node node-ticks card-hover p-6">
            <p className="mono text-sm text-ink-faint">{o.q}</p>
            <div className="mt-3 flex gap-3">
              <span className="mt-1 h-4 w-0.5 shrink-0 rounded bg-accent" />
              <p className="text-sm leading-relaxed text-ink">{o.a}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
