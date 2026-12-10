'use client';

import { useEffect, useState } from 'react';
import type { TocEntry } from '@/sanity/lib/post';

type TocProps = {
  entries: TocEntry[];
  label: string;
};

/** Tracks the heading the reader is currently in: the last one scrolled past the top third. */
function useActiveHeading(entries: TocEntry[]) {
  const [active, setActive] = useState(entries[0]?.id);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight / 3;
      let current = entries[0]?.id;
      for (const { id } of entries) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [entries]);

  return active;
}

function jumpTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  history.replaceState(null, '', `#${id}`);
}

/** Desktop: sticky list beside the article. */
export function TableOfContents({ entries, label }: TocProps) {
  const active = useActiveHeading(entries);
  if (!entries.length) return null;

  return (
    <nav aria-label={label} className="sticky top-6 flex flex-col gap-2.5">
      <div aria-hidden className="h-0.5 w-full bg-heavy" />
      <h2 className="font-heading text-[27px] leading-[34px] text-foreground">{label}</h2>
      <ol className="border-t border-divider">
        {entries.map((entry, index) => (
          <li key={entry.id} className="border-b border-divider">
            <button
              type="button"
              onClick={() => jumpTo(entry.id)}
              aria-current={active === entry.id ? 'location' : undefined}
              className="flex min-h-[45px] w-full cursor-pointer items-baseline gap-3.5 px-px py-2.5 text-left"
            >
              <span className="shrink-0 font-sans text-[11px] leading-[18px] text-subtle">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span
                className={`font-serif text-[19px] leading-6 text-foreground ${
                  active === entry.id ? 'font-bold' : ''
                }`}
              >
                {entry.text}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/**
 * Phones and tablets: once the masthead scrolls away, a bar pins to the top with the
 * headline and a button that opens the contents as a dropdown.
 */
export function PinnedArticleHeader({
  entries,
  label,
  title,
  closeLabel,
}: TocProps & { title: string; closeLabel: string }) {
  const active = useActiveHeading(entries);
  const [pinned, setPinned] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const start = document.getElementById('article-start');
    if (!start) return;
    const observer = new IntersectionObserver(([entry]) =>
      setPinned(entry.boundingClientRect.top < 0 && !entry.isIntersecting),
    );
    observer.observe(start);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  if (!pinned) return null;

  return (
    <div className="fixed inset-x-0 top-0 z-40 lg:hidden">
      <div className="mx-auto flex h-14 max-w-[834px] items-center gap-4 border-b-2 border-heavy bg-background px-5 md:px-[42px]">
        <p className="min-w-0 flex-1 truncate font-heading text-[17px] text-foreground">{title}</p>
        {entries.length > 0 && (
          <button
            type="button"
            aria-label={label}
            aria-expanded={open}
            aria-controls="toc-dropdown"
            onClick={() => setOpen((v) => !v)}
            className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icons/toc.svg" alt="" width={26} height={26} className="dark:invert" />
          </button>
        )}
      </div>

      {open && (
        <>
          <button
            type="button"
            aria-label={closeLabel}
            tabIndex={-1}
            onClick={() => setOpen(false)}
            className="fixed inset-0 top-14 cursor-default"
          />
          <nav
            id="toc-dropdown"
            aria-label={label}
            className="absolute right-5 top-16 max-h-[calc(100dvh-5rem)] w-[min(300px,calc(100vw-40px))] overflow-y-auto border border-rule bg-background px-[15px] pb-4 md:right-[42px]"
          >
            <div className="flex items-center justify-between">
              <h2 className="py-4 font-serif text-[18px] italic leading-6 text-foreground">
                {label}
              </h2>
              <button
                type="button"
                aria-label={closeLabel}
                onClick={() => setOpen(false)}
                className="-mr-3 flex size-11 cursor-pointer items-center justify-center font-serif text-[28px] italic text-foreground"
              >
                ×
              </button>
            </div>
            <ol>
              {entries.map((entry) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      jumpTo(entry.id);
                    }}
                    aria-current={active === entry.id ? 'location' : undefined}
                    className={`flex min-h-11 w-full cursor-pointer items-center py-2.5 text-left font-serif text-[18px] leading-6 text-foreground ${
                      active === entry.id ? 'font-bold' : ''
                    }`}
                  >
                    {entry.text}
                  </button>
                </li>
              ))}
            </ol>
          </nav>
        </>
      )}
    </div>
  );
}
