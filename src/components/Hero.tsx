import { ArrowRight, Github, Mail } from 'lucide-react';
import { siteConfig } from '../data/portfolio';
import { HeroVisual } from './HeroVisual';
import { CvDownloadButton } from './CvDownloadButton';
import { ThemeMode, ThemeToggle } from './ThemeToggle';

interface HeroProps {
  onNavigate: (href: string) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Hero({ onNavigate, theme, onToggleTheme }: HeroProps) {
  return (
    <section id="home" className="border-b border-line py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <p className="text-sm font-semibold tracking-wide text-accent">
            {siteConfig.name} · {siteConfig.university}
          </p>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <h1 className="max-w-2xl font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
              Building Intelligent Solutions for Real-World Problems.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              I&apos;m Syed Mahir Ashab, a Computer Science and Technology student at
              Metropolitan University, exploring the intersection of Artificial
              Intelligence, Machine Learning, and business-driven innovation.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="/#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/#projects');
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-ink px-6 py-2.5 text-sm font-medium text-canvas whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bright"
              >
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/#contact');
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-line bg-surface px-6 py-2.5 text-sm font-medium text-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bright"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                Contact Me
              </a>

              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 px-3 py-2 text-sm font-medium text-muted whitespace-nowrap shrink-0 transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bright"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>

              <CvDownloadButton />
            </div>
          </div>

          <div className="flex justify-start lg:col-span-5 lg:justify-end">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
