'use client';

import { useTranslations } from 'next-intl';
import { LuArrowUpToLine } from 'react-icons/lu';

/** Floats at the bottom right while reading and comes to rest just above the footer. */
export default function ScrollToTopButton() {
  const t = useTranslations('nav');

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'instant' : 'smooth' });
  };

  // Zero height, so the button overlays the page instead of adding space above the footer.
  return (
    <div className="sticky bottom-4 z-20 -mt-4 mb-4 h-0">
      <button
        type="button"
        aria-label={t('backToTop')}
        onClick={scrollToTop}
        className="absolute bottom-0 right-4 flex size-11 cursor-pointer items-center justify-center border border-background bg-foreground text-background"
      >
        <LuArrowUpToLine className="size-5" />
      </button>
    </div>
  );
}
