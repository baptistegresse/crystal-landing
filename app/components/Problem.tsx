const PAINS = [
  {
    code: "WASTE · REDUNDANT",
    title: "Everyone re-derives the same plan",
    body: "“Integrate Stripe in FastAPI” gets planned from scratch thousands of times a day. Same API, same stack, same reasoning — over and over.",
  },
  {
    code: "WASTE · TOKENS",
    title: "~200k tokens, then gone",
    body: "A solid integration plan costs a fortune in exploration and reasoning — and it evaporates the moment the session ends.",
  },
  {
    code: "WASTE · SILOED",
    title: "Your best plan helps no one",
    body: "The hard-won plan you just made dies in your context window. The next dev — and the next agent — starts from zero.",
  },
];

export default function Problem() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">The problem</p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
          Agents keep paying full price to think the same thought.
        </h2>
        <p className="mt-4 text-lg text-ink-muted">
          Planning an API integration is expensive reasoning — and it&apos;s
          almost never reused. The compute is ephemeral, redundant, and trapped
          in one session.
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
