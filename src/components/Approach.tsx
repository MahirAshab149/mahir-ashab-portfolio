import { approachStages } from '../data/portfolio';

export function Approach() {
  return (
    <section id="approach" className="border-b border-line py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-accent">
            Development Approach
          </p>
          <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            How I Approach Problem-Solving
          </h2>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {approachStages.map((stage) => (
            <div
              key={stage.step}
              className="border-t border-line pt-6"
            >
              <span className="font-mono text-xs font-medium tabular-nums text-accent">
                {stage.step}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-ink">
                {stage.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {stage.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
