import { useCallback, useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { navLinks, projects, siteConfig } from './data/portfolio';
import { resolveRoute } from './utils/routing';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Approach } from './components/Approach';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectDetail } from './components/ProjectDetail';
import { NotFound } from './components/NotFound';
import { ThemeMode } from './components/ThemeToggle';

const projectSlugs = projects.map((project) => project.slug);
const THEME_STORAGE_KEY = 'portfolio-theme';

function getInitialTheme(): ThemeMode {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const route = resolveRoute(pathname, projectSlugs);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const scrollToHash = useCallback((hash: string) => {
    const id = hash.replace(/^#/, '');
    if (!id) {
      window.scrollTo({ top: 0 });
      return;
    }

    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const [rawPath, rawHash] = href.split('#');
      const targetPath = rawPath || '/';
      const hash = rawHash ? `#${rawHash}` : '';

      if (targetPath !== window.location.pathname || hash !== window.location.hash) {
        window.history.pushState(null, '', `${targetPath}${hash}`);
      }

      setPathname(targetPath);

      if (hash) {
        scrollToHash(hash);
      } else {
        window.scrollTo({ top: 0 });
      }
    },
    [scrollToHash]
  );

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
      if (window.location.hash) {
        scrollToHash(window.location.hash);
      } else {
        window.scrollTo({ top: 0 });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [scrollToHash]);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (route.view !== 'home') {
      setActiveSection('projects');
      return;
    }

    const sections = navLinks
      .map((item) => document.getElementById(item.sectionId))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    for (const section of sections) {
      observer.observe(section);
    }

    return () => observer.disconnect();
  }, [route.view]);

  useEffect(() => {
    if (route.view === 'project') {
      const project = projects.find((item) => item.slug === route.slug);
      if (project) {
        document.title = `${project.title} — ${project.subtitle} | ${siteConfig.name}`;
        return;
      }
    } else if (route.view === 'not-found') {
      document.title = `Page Not Found | ${siteConfig.name}`;
      return;
    }

    document.title = `${siteConfig.name} — Computer Science & AI Portfolio`;
  }, [route]);

  const activeProject =
    route.view === 'project'
      ? projects.find((item) => item.slug === route.slug)
      : undefined;

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink transition-colors duration-200">
      <Navbar onNavigate={navigate} activeSection={activeSection} />

      <main className="flex-1">
        {route.view === 'home' && (
          <>
            <Hero
              onNavigate={navigate}
              theme={theme}
              onToggleTheme={toggleTheme}
            />
            <About />
            <Education />
            <Skills />
            <Projects onNavigate={navigate} />
            <Approach />
            <Contact />
          </>
        )}

        {route.view === 'project' && activeProject && (
          <ProjectDetail
            project={activeProject}
            onNavigate={navigate}
            theme={theme}
            onToggleTheme={toggleTheme}
          />
        )}

        {route.view === 'not-found' && <NotFound onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          className="fixed right-6 bottom-6 z-40 inline-flex h-11 w-11 items-center justify-center rounded-md border border-line bg-surface text-ink shadow-sm transition-colors hover:border-ink/40 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bright"
        >
          <ArrowUp className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
