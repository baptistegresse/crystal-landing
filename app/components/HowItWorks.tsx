const STEPS = [
  {
    n: "01",
    title: "Demande à Claude d'intégrer une API",
    body: "Bosse comme d'hab — « ajoute ces 3 endpoints Soundcharts en Django REST ». Le skill Crystal s'active tout seul.",
    tag: "DEMANDE",
  },
  {
    n: "02",
    title: "Crystal cherche dans le registre",
    body: "Via MCP, le skill récupère les briques : un cristal d'API (la vraie forme de l'API) et un adaptateur de stack (les idiomes de ton framework).",
    tag: "RECHERCHE",
  },
  {
    n: "03",
    title: "Compose, puis adapte à ton repo",
    body: "Il compose cristal d'API × adaptateur de stack avec ton intention et ton code réel — un pré-plan prêt, pour ~0 token.",
    tag: "COMPOSITION",
  },
  {
    n: "04",
    title: "Pas de cristal ? Génère, puis crystallise",
    body: "Il manque un cristal ? Claude le génère aux standards et propose de le pusher en PR — vérifié et épinglé à la version de l'API.",
    tag: "CRYSTALLISER",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">Comment ça marche</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Un cache pour le raisonnement des agents — en quatre étapes.
        </h2>
      </div>

      <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <li key={step.n} className="relative">
            <div className="node node-ticks card-hover h-full p-6">
              <div className="flex items-center justify-between">
                <span className="mono text-3xl font-semibold text-accent/80">
                  {step.n}
                </span>
                <span className="mono rounded border border-line px-2 py-0.5 text-[10px] tracking-widest text-ink-faint">
                  {step.tag}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {step.body}
              </p>
            </div>
            {i < STEPS.length - 1 && (
              <span
                aria-hidden
                className="mono absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-accent lg:block"
              >
                →
              </span>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
