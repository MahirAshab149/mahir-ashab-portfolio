import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Info } from 'lucide-react';
import { ProjectItem, projects } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

import { ThemeMode, ThemeToggle } from './ThemeToggle';

interface ProjectDetailProps {
  project: ProjectItem;
  onNavigate: (href: string) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function ProjectDetail({
  project,
  onNavigate,
  theme,
  onToggleTheme,
}: ProjectDetailProps) {
  const [activeConcept, setActiveConcept] = useState<'homepage' | 'login'>('homepage');
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <article className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <a
            href="/#projects"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/#projects');
            }}
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bright"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Projects
          </a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>

        <header className="mt-8 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
            <span className="font-semibold text-accent">
              Project <span className="font-mono tabular-nums">{project.number}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.roleNote}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-ink">{project.status}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 text-lg font-medium text-muted sm:text-xl">
            {project.subtitle}
          </p>
          <p className="mt-2 text-sm text-muted">{project.category}</p>
        </header>

        <div className="mt-10 overflow-hidden rounded-xl border border-line bg-surface">
          <ProjectVisual
            src={project.thumbnailSrc}
            alt={project.thumbnailAlt}
            slug={project.slug}
            title={project.title}
          />
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            <section aria-labelledby="overview-heading">
              <h2 id="overview-heading" className="font-display text-xl font-semibold text-ink">
                Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">{project.summary}</p>
              <p className="mt-4 text-base leading-relaxed text-muted">{project.overview}</p>
            </section>

            {project.plannedComponents && (
              <section aria-labelledby="components-heading">
                <h2
                  id="components-heading"
                  className="font-display text-xl font-semibold text-ink"
                >
                  Planned System Components
                </h2>
                <p className="mt-2 text-sm text-muted">
                  End-to-end analytical pipeline structured across seven planned stages.
                </p>

                <ol className="mt-6 divide-y divide-line rounded-xl border border-line bg-surface">
                  {project.plannedComponents.map((component) => (
                    <li key={component.step} className="flex gap-5 p-5 sm:p-6">
                      <span className="font-mono text-xs font-medium tabular-nums text-accent pt-1 shrink-0">
                        {component.step}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-ink">
                          {component.name}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-muted">
                          {component.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {project.interfaceConcepts && (
              <section aria-labelledby="concepts-heading">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2
                      id="concepts-heading"
                      className="font-display text-xl font-semibold text-ink"
                    >
                      Interface Concepts
                    </h2>
                    <p className="mt-1 text-sm text-muted">
                      Switch between the static HTML5 and CSS3 layout concepts.
                    </p>
                  </div>

                  <div
                    role="tablist"
                    aria-label="TuitionMate interface concept views"
                    className="inline-flex items-center gap-1 rounded-lg border border-line bg-subtle p-1"
                  >
                    {project.interfaceConcepts.map((concept) => {
                      const active = activeConcept === concept.id;
                      return (
                        <button
                          key={concept.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveConcept(concept.id)}
                          className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                            active
                              ? 'bg-surface text-ink shadow-xs'
                              : 'text-muted hover:text-ink'
                          }`}
                        >
                          {concept.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6 rounded-xl border border-line bg-surface p-6 sm:p-8">
                  {activeConcept === 'homepage' ? (
                    <div aria-label="TuitionMate homepage structural layout">
                      <div className="flex items-center justify-between border-b border-line pb-4">
                        <span className="font-display text-sm font-semibold text-ink">
                          TuitionMate — Homepage Layout
                        </span>
                        <span className="text-xs text-muted">CSS Grid · Flexbox</span>
                      </div>
                      <div className="mt-5 space-y-5">
                        <div className="rounded-lg border border-line bg-canvas p-5">
                          <p className="text-xs font-semibold text-accent">
                            Hero &amp; Navigation Region
                          </p>
                          <p className="mt-1.5 font-display text-base font-semibold text-ink">
                            Clear tuition discovery &amp; student-tutor overview
                          </p>
                          <p className="mt-1 text-sm text-muted">
                            Structured header bar leading into an introductory headline and
                            primary action links.
                          </p>
                        </div>
                        <div className="grid gap-4 sm:grid-cols-3">
                          <div className="rounded-lg border border-line bg-canvas p-4">
                            <p className="text-xs font-semibold text-ink">Tutor Profiles</p>
                            <p className="mt-1 text-xs text-muted">
                              Responsive multi-column card grid
                            </p>
                          </div>
                          <div className="rounded-lg border border-line bg-canvas p-4">
                            <p className="text-xs font-semibold text-ink">Schedule Overview</p>
                            <p className="mt-1 text-xs text-muted">
                              Clean Flexbox alignment across viewports
                            </p>
                          </div>
                          <div className="rounded-lg border border-line bg-canvas p-4">
                            <p className="text-xs font-semibold text-ink">Guardian Access</p>
                            <p className="mt-1 text-xs text-muted">
                              Accessible typography and contrast
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div aria-label="TuitionMate login structural layout">
                      <div className="flex items-center justify-between border-b border-line pb-4">
                        <span className="font-display text-sm font-semibold text-ink">
                          TuitionMate — Login Interface Layout
                        </span>
                        <span className="text-xs text-muted">Static UI Concept</span>
                      </div>
                      <div className="mx-auto mt-6 max-w-sm rounded-lg border border-line bg-canvas p-6">
                        <p className="font-display text-base font-semibold text-ink">
                          Sign in to TuitionMate
                        </p>
                        <p className="mt-1 text-xs text-muted">
                          Centered single-column authentication layout designed for clear
                          form hierarchy on desktop and mobile.
                        </p>
                        <div className="mt-5 space-y-3 text-xs">
                          <div className="rounded-md border border-line bg-surface px-3 py-2.5 text-muted">
                            Email Address Field
                          </div>
                          <div className="rounded-md border border-line bg-surface px-3 py-2.5 text-muted">
                            Password Field
                          </div>
                          <div className="rounded-md bg-ink px-3 py-2.5 text-center font-medium text-canvas">
                            Sign In Action
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="rounded-xl border border-line bg-surface p-6">
              <h2 className="text-xs font-semibold tracking-wide text-muted">
                Technologies &amp; Concepts
              </h2>
              <ul className="mt-4 divide-y divide-line border-t border-line">
                {project.technologies.map((tech) => (
                  <li key={tech} className="py-2.5 text-sm font-medium text-ink">
                    {tech}
                  </li>
                ))}
              </ul>

              {(project.repoUrl || project.liveUrl) && (
                <div className="mt-6 flex flex-col gap-3 border-t border-line pt-5">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center justify-between rounded-md border border-line px-4 py-2 text-sm font-medium text-ink hover:border-ink"
                    >
                      View Repository
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center justify-between rounded-md bg-ink px-4 py-2 text-sm font-medium text-canvas hover:bg-accent"
                    >
                      Live Preview
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-line bg-subtle p-6">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <h2 className="text-xs font-semibold text-ink">Project Scope Note</h2>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {project.scopeNote}
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/#contact');
            }}
            className="text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            Interested in discussing {project.title}? Get in touch
          </a>

          {nextProject && nextProject.slug !== project.slug && (
            <a
              href={`/projects/${nextProject.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/projects/${nextProject.slug}`);
              }}
              className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
            >
              Next Project: {nextProject.title}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
