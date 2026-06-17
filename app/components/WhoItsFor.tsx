const AUDIENCES = [
  {
    tag: "VIBE CODERS",
    title: "Saute la partie chère",
    body: "Continue à ship vite avec l'IA — arrête juste de payer 200k tokens pour re-planifier une intégration que le monde a déjà résolue.",
  },
  {
    tag: "ÉQUIPES",
    title: "Stop au re-planning dans toute la boîte",
    body: "Un cristal par API, réutilisé par chaque dev et chaque agent. Capitalisez sur le travail d'intégration au lieu de le répéter.",
  },
  {
    tag: "FOURNISSEURS D'API",
    title: "Publiez un cristal officiel",
    body: "Publiez un cristal officiel pour votre API : les agents vous intègrent correctement, du premier coup — directement à la source.",
  },
];

export default function WhoItsFor() {
  return (
    <section id="why" className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">Pour qui</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Pour quiconque planifie deux fois la même intégration.
        </h2>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {AUDIENCES.map((a) => (
          <div key={a.tag} className="node node-ticks card-hover p-6">
            <p className="mono text-[11px] tracking-widest text-accent">
              {a.tag}
            </p>
            <h3 className="mt-3 text-lg font-semibold">{a.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {a.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
