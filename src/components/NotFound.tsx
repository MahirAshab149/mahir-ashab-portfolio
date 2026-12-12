interface NotFoundProps {
  onNavigate: (href: string) => void;
}

export function NotFound({ onNavigate }: NotFoundProps) {
  return (
    <section className="flex flex-1 items-center justify-center px-6 py-24">
      <div className="max-w-md text-center">
        <p className="font-mono text-xs font-medium text-accent">404</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          The page you are looking for does not exist or has been moved.
        </p>
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/');
          }}
          className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-md bg-ink px-6 py-2.5 text-sm font-medium text-canvas transition-colors hover:bg-accent"
        >
          Return Home
        </a>
      </div>
    </section>
  );
}
