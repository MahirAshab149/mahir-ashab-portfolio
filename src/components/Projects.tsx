import { ArrowUpRight } from 'lucide-react';
import { projects } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectsProps {
  onNavigate: (href: string) => void;
}

export function Projects({ onNavigate }: ProjectsProps) {
  return (
    <section id="projects" className="border-b border-line py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-sm font-semibold tracking-wide text-accent">
              Featured Projects
            </p>
            <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Selected Academic &amp; Concept Work
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted">
            Detailed project briefs documenting system architecture, technical
            scope, and verified development status.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-line bg-surface transition-colors duration-150 hover:border-ink/35"
            >
              <div className="flex flex-1 flex-col">
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/projects/${project.slug}`);
                  }}
                  aria-label={`View project brief for ${project.title}`}
                  className="block border-b border-line focus-visible:outline-2 focus-visible:outline-accent-bright"
                >
                  <ProjectVisual
                    src={project.thumbnailSrc}
                    alt={project.thumbnailAlt}
                    slug={project.slug}
                    title={project.title}
                    interactiveHover
                  />
                </a>

                <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                      <span className="font-medium text-accent">{project.category}</span>
                      <span className="font-medium text-ink shrink-0">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink">
                      <span className="mr-2 font-mono text-base font-normal tabular-nums text-muted">
                        {project.number}
                      </span>
                      {project.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-ink/85">
                      {project.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 space-y-3 border-t border-line pt-4 text-xs">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-semibold text-ink">Scope</span>
                      <span className="text-muted">{project.scopeSummary}</span>
                    </div>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-line/60 pt-3">
                      <span className="font-semibold text-ink">Stack</span>
                      <span className="text-muted">
                        {project.technologies.join(' · ')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line bg-subtle/50 px-7 py-4 sm:px-8">
                <a
                  href={`/projects/${project.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/projects/${project.slug}`);
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-ink whitespace-nowrap shrink-0 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bright"
                >
                  View Project Brief
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>

                {(project.repoUrl || project.liveUrl) && (
                  <div className="flex items-center gap-4 text-xs">
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-ink underline underline-offset-4 hover:text-accent"
                      >
                        GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-ink underline underline-offset-4 hover:text-accent"
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
