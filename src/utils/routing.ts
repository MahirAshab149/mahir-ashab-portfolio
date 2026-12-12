export type AppRoute =
  | { view: 'home' }
  | { view: 'project'; slug: string }
  | { view: 'not-found'; path: string };

export function normalizePathname(pathname: string): string {
  const cleaned = pathname.split('?')[0].split('#')[0].trim();
  if (!cleaned || cleaned === '/') {
    return '/';
  }
  return cleaned.endsWith('/') ? cleaned.slice(0, -1) : cleaned;
}

export function resolveRoute(pathname: string, knownSlugs: readonly string[]): AppRoute {
  const normalized = normalizePathname(pathname);

  if (normalized === '/') {
    return { view: 'home' };
  }

  if (normalized.startsWith('/projects/')) {
    const slug = normalized.slice('/projects/'.length);
    if (slug && !slug.includes('/') && knownSlugs.includes(slug)) {
      return { view: 'project', slug };
    }
  }

  return { view: 'not-found', path: normalized };
}
