import { GraduationCap } from 'lucide-react';
import { educationEntries } from '../data/portfolio';

export function Education() {
  return (
    <section id="education" className="border-b border-line py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold tracking-wide text-accent">Education</p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Academic Background
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Verified academic progression from secondary studies in Sylhet to
              undergraduate Computer Science and Technology.
            </p>
          </div>

          <div className="lg:col-span-8">
            <ol className="divide-y divide-line rounded-xl border border-line bg-surface">
              {educationEntries.map((entry) => (
                <li key={entry.index} className="p-6 sm:p-8">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-line bg-subtle text-accent">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-xs tabular-nums text-muted">
                        {entry.index}
                      </p>
                      <div className="mt-0.5 flex items-start justify-between gap-3 sm:items-baseline sm:gap-4">
                        <h3 className="min-w-0 flex-1 font-display text-lg font-semibold text-ink sm:text-xl">
                          {entry.institution}
                        </h3>
                        <span className="shrink-0 max-w-[7.5rem] text-right font-mono text-xs font-medium leading-snug tabular-nums text-accent sm:max-w-none sm:whitespace-nowrap">
                          {entry.resultLabel}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-muted">
                        {entry.credential}
                      </p>
                      {entry.location && (
                        <p className="mt-0.5 text-xs text-muted">{entry.location}</p>
                      )}
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted sm:pl-14">
                    {entry.summary}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
