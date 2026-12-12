import { useState } from 'react';
import { siteConfig } from '../data/portfolio';

export function HeroVisual() {
  const [hasError, setHasError] = useState(false);
  const src = siteConfig.portraitSrc || siteConfig.heroVisualSrc;
  const alt = siteConfig.portraitSrc
    ? `Portrait of ${siteConfig.name}`
    : siteConfig.heroVisualAlt;

  if (hasError) {
    return (
      <figure className="flex aspect-[3/4] w-full max-w-md flex-col justify-between rounded-xl border border-line bg-surface p-7">
        <div className="flex items-center justify-between border-b border-line pb-4 text-xs text-muted">
          <span className="font-medium text-ink">{siteConfig.name}</span>
          <span>{siteConfig.locationShort}</span>
        </div>
        <div className="my-auto py-8 text-center">
          <p className="font-display text-2xl font-semibold text-ink">
            {siteConfig.program}
          </p>
          <p className="mt-2 text-sm text-muted">{siteConfig.university}</p>
        </div>
        <figcaption className="border-t border-line pt-4 text-xs text-muted">
          Artificial Intelligence · Machine Learning · Software Engineering
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="w-full max-w-md overflow-hidden rounded-xl border border-line bg-surface">
      <div className="aspect-[4/5] w-full overflow-hidden bg-subtle">
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={`h-full w-full object-cover ${
            siteConfig.portraitSrc ? 'object-[50%_20%]' : ''
          }`}
        />
      </div>
      <figcaption className="flex items-center justify-between gap-4 border-t border-line px-5 py-3.5 text-xs text-muted">
        <span className="font-medium text-ink">
          {siteConfig.portraitSrc ? siteConfig.name : siteConfig.program}
        </span>
        <span className="shrink-0">
          {siteConfig.portraitSrc ? siteConfig.university : siteConfig.locationShort}
        </span>
      </figcaption>
    </figure>
  );
}
