import { skillCategories } from '../data/portfolio';

export function Skills() {
  return (
    <section id="skills" className="border-b border-line py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-accent">
              Skills &amp; Technologies
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Foundations, Learning Areas, and Technical Interests
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Formal classification separating established technical foundations
            from active study areas and strategic focus domains.
          </p>
        </div>

        <div className="mt-12 overflow-hidden rounded-xl border border-line bg-surface">
          <div className="hidden grid-cols-12 border-b border-line bg-subtle px-7 py-3.5 text-xs font-semibold text-muted md:grid">
            <div className="col-span-4">Domain</div>
            <div className="col-span-5">Competencies &amp; Scope</div>
            <div className="col-span-3 text-right">Classification</div>
          </div>

          <div className="divide-y divide-line">
            {skillCategories.map((category) => (
              <div
                key={category.index}
                className="grid gap-6 p-6 sm:p-7 md:grid-cols-12 md:items-start md:gap-8"
              >
                <div className="md:col-span-4">
                  <span className="font-mono text-xs tabular-nums text-accent">
                    {category.index}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-ink">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {category.description}
                  </p>
                </div>

                <div className="md:col-span-8">
                  <ul className="divide-y divide-line/80 border-t border-line md:border-t-0">
                    {category.items.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between gap-4 py-3 first:pt-2 last:pb-0 text-sm"
                      >
                        <span className="font-medium text-ink">{item.name}</span>
                        <span className="text-xs font-medium text-muted shrink-0">
                          {item.classification}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
