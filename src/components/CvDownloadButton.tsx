import { Download } from 'lucide-react';
import { siteConfig } from '../data/portfolio';

/**
 * Renders a real CV download control only once a verified PDF path is set
 * in siteConfig.cvPath. Prevents nonfunctional or fabricated resume buttons.
 */
export function CvDownloadButton() {
  if (!siteConfig.cvPath) {
    return null;
  }

  return (
    <a
      href={siteConfig.cvPath}
      download
      className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink whitespace-nowrap shrink-0 transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-bright"
    >
      <Download className="h-4 w-4" aria-hidden="true" />
      Download CV
    </a>
  );
}
