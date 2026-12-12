import { Moon, Sun } from 'lucide-react';

export type ThemeMode = 'light' | 'dark';

interface ThemeToggleProps {
  theme: ThemeMode;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-pressed={isDark}
      className="inline-flex min-h-[38px] items-center gap-2 rounded-md border border-line bg-surface px-3.5 py-1.5 text-xs font-medium text-ink whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bright"
    >
      {isDark ? (
        <Sun className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
      ) : (
        <Moon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
      )}
      <span>{isDark ? 'Light Theme' : 'Dark Theme'}</span>
    </button>
  );
}
