import { useState } from 'react';
import { Layers, LayoutGrid } from 'lucide-react';

interface ProjectVisualProps {
  src: string;
  alt: string;
  slug: string;
  title: string;
  interactiveHover?: boolean;
}

export function ProjectVisual({
  src,
  alt,
  slug,
  title,
  interactiveHover = false,
}: ProjectVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="flex aspect-[4/3] w-full flex-col justify-between bg-subtle p-6"
      >
        <div className="flex items-center justify-between text-xs text-muted">
          <span className="font-medium text-accent">{title}</span>
          <span>Visual Preview</span>
        </div>
        <div className="my-auto flex flex-col items-center justify-center gap-3 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-lg border border-line bg-surface text-accent">
            {slug === 'iridss' ? (
              <Layers className="h-6 w-6" aria-hidden="true" />
            ) : (
              <LayoutGrid className="h-6 w-6" aria-hidden="true" />
            )}
          </div>
          <p className="font-display text-base font-semibold text-ink">{title}</p>
        </div>
        <div className="border-t border-line pt-3 text-xs text-muted">
          Syed Mahir Ashab
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden bg-subtle">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${
          interactiveHover
            ? 'transition-transform duration-300 ease-out group-hover:scale-[1.02]'
            : ''
        }`}
      />
    </div>
  );
}
