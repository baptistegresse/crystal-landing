export default function CTA() {
  return (
    <section id="cta" className="mx-auto max-w-6xl px-6 py-20">
      <div className="node node-ticks relative overflow-hidden rounded-2xl p-10 text-center md:p-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 opacity-60"
          style={{
            background:
              "radial-gradient(600px 280px at 50% 0%, color-mix(in srgb, var(--color-accent) 18%, transparent), transparent 70%)",
          }}
        />
        <p className="eyebrow">Accès anticipé</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Crystallise une fois. Réutilise pour toujours.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-ink-muted">
          Crystal est en développement actif. Laisse ton email pour avoir le
          plugin en avant-première et arrêter de cramer des tokens sur des plans
          qui existent déjà.
        </p>

        <form
          className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          action="https://formspree.io/f/your-id"
          method="POST"
        >
          <input
            type="email"
            name="email"
            required
            placeholder="toi@dev.io"
            className="mono w-full rounded-lg border border-line bg-bg/60 px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-accent"
          />
          <button type="submit" className="btn btn-primary justify-center">
            Accès anticipé
          </button>
        </form>

        <p className="mono mt-5 text-xs text-ink-faint">
          /plugin install crystal &nbsp;·&nbsp; pas de spam, juste le signal de
          lancement
        </p>
      </div>
    </section>
  );
}
