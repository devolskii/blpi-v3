'use client';

import { useEffect, useRef, useState } from 'react';
import { Link } from '@/i18n/navigation';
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
 * The article headline. On phones and tablets it sticks to the top once scrolled past,
 * collapsing into a slim bar with the logo, the truncated title and a contents dropdown.
 */
export function StickyTitle({
  entries,
  label,
  title,
  closeLabel,
}: TocProps & { title: string; closeLabel: string }) {
  const active = useActiveHeading(entries);
  const [pinned, setPinned] = useState(false);
  const [open, setOpen] = useState(false);
  // Full headline height, held while collapsed so the text below doesn't jump.
  const [restHeight, setRestHeight] = useState<number>();
  const sentinelRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    let wasPinned = false;
    const observer = new IntersectionObserver(([entry]) => {
      const next = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      if (next && !wasPinned) setRestHeight(wrapperRef.current?.offsetHeight);
      if (!next) setOpen(false);
      wasPinned = next;
      setPinned(next);
    });
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <div ref={sentinelRef} aria-hidden className="-mb-px h-px" />
      <div
        ref={wrapperRef}
        style={{ minHeight: pinned ? restHeight : undefined }}
        className="relative z-40 lg:static"
      >
        <div
          className={`flex items-center ${
            pinned
              ? 'max-lg:fixed max-lg:inset-x-0 max-lg:top-0 max-lg:h-[42px] max-lg:gap-x-3 max-lg:border-b-2 max-lg:border-heavy max-lg:bg-background max-lg:px-2 md:max-lg:px-[max(30px,calc(50vw-387px))]'
              : ''
          }`}
        >
          <Link
            href="/"
            aria-label="Home"
            aria-hidden={!pinned}
            tabIndex={pinned ? undefined : -1}
            className={`shrink-0 overflow-hidden transition-all duration-300 ease-out motion-reduce:transition-none lg:hidden ${
              pinned ? 'w-[25px] opacity-100' : 'pointer-events-none w-0 opacity-0'
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/icons/logo.svg"
              alt=""
              width={25}
              height={25}
              className="max-w-none brightness-0 dark:invert"
            />
          </Link>

          <h1
            className={`min-w-0 flex-1 font-heading text-[36px] leading-[41px] text-foreground text-balance lg:text-wrap transition-all duration-300 ease-out motion-reduce:transition-none md:text-[52px] md:leading-[54px] md:tracking-[-0.8px] bn:text-[30px] bn:leading-[1.3] md:bn:text-[42px] md:bn:tracking-normal ${
              pinned
                ? 'max-lg:truncate max-lg:text-[16px]! max-lg:leading-10! max-lg:tracking-normal!'
                : ''
            }`}
          >
            {title}
          </h1>

          {pinned && entries.length > 0 && (
            <button
              type="button"
              aria-label={label}
              aria-expanded={open}
              aria-controls="toc-dropdown"
              onClick={() => setOpen((v) => !v)}
              className="flex size-10 shrink-0 cursor-pointer items-center justify-center lg:hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icons/toc.svg" alt="" width={24} height={24} className="dark:invert" />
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
              className="fixed inset-0 top-[42px] cursor-default lg:hidden"
            />
            <nav
              id="toc-dropdown"
              aria-label={label}
              className="fixed right-5 top-11 md:right-[max(42px,calc(50vw-375px))] max-h-[calc(100dvh-4rem)] w-[min(300px,calc(100vw-40px))] overflow-y-auto border border-rule bg-background px-[15px] pb-4 lg:hidden"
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
    </>
  );
}
