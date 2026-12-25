'use client';

import { Fragment, useLayoutEffect, useRef, useState } from 'react';

export type SpreadUnit = {
  key: string;
  isHeading?: boolean;
  /** Set when the unit is text that may continue in the next spread, one piece per sentence. */
  text?: { tag: 'p' | 'blockquote'; className: string; firstClassName?: string };
  pieces: React.ReactNode[];
};

/** Where a spread begins: a unit, and the piece within it. */
export type SpreadStart = { unit: number; piece: number };

type ColumnSpreadsProps = {
  units: SpreadUnit[];
  /** Used until the screen has been measured, and on phones. */
  initialStarts: SpreadStart[];
};

const columns = 'md:columns-2 md:gap-[34px] md:[column-rule:1px_solid_var(--divider)]';

// Space kept clear above and below the columns, so a whole spread sits inside the screen.
const BREATHING_ROOM = 40;
const MIN_HEIGHT = 320;
// Units laid out at a time while looking for the end of a spread.
const BATCH = 2;
// Matches the collapsed StickyTitle, which covers the top of the screen below `lg`.
const STICKY_BAR = 42;

function availableHeight() {
  const bar = window.matchMedia('(min-width: 64rem)').matches ? 0 : STICKY_BAR;
  return Math.max(MIN_HEIGHT, window.innerHeight - bar - BREATHING_ROOM);
}

const textClass = (
  { className, firstClassName }: NonNullable<SpreadUnit['text']>,
  piece: number,
) => (piece === 0 && firstClassName ? `${className} ${firstClassName}` : className);

/** Fills each spread with as much as fits in two columns of `maxHeight`. */
function measureStarts(root: HTMLElement, units: SpreadUnit[], maxHeight: number) {
  const pieces = new Map(
    [...root.querySelectorAll<HTMLElement>('[data-piece]')].map((el) => [el.dataset.piece, el]),
  );
  // Text is poured into columns of exactly `maxHeight`; whatever doesn't fit in two spills
  // into a third, off to the right. The contained wrapper keeps the page itself out of it.
  const sandbox = document.createElement('div');
  sandbox.setAttribute('aria-hidden', 'true');
  sandbox.style.cssText = `position:absolute;top:0;left:0;width:${root.clientWidth}px;height:1px;overflow:hidden;visibility:hidden;contain:strict`;
  const probe = document.createElement('div');
  probe.className = columns;
  probe.style.height = `${maxHeight}px`;
  probe.style.columnFill = 'auto';
  sandbox.append(probe);
  root.append(sandbox);
  const edge = sandbox.getBoundingClientRect().right;

  const spills = (piece: HTMLElement, unit: SpreadUnit) => {
    // Non-text pieces are `display: contents`, so their child has the box.
    const box = unit.text ? piece : piece.firstElementChild;
    return !!box && [...box.getClientRects()].some((rect) => rect.left >= edge);
  };

  /** The first piece that doesn't fit in a spread beginning at `start`, if any. */
  const findBreak = (start: SpreadStart): SpreadStart | null => {
    probe.replaceChildren();
    let next = start.unit;
    while (next < units.length) {
      const batch: { unit: number; piece: number; element: HTMLElement }[] = [];
      for (const last = Math.min(next + BATCH, units.length); next < last; next++) {
        const unit = units[next];
        const from = next === start.unit ? start.piece : 0;
        const box = document.createElement(unit.text?.tag ?? 'div');
        box.className = unit.text ? textClass(unit.text, from) : 'contents';
        for (let piece = from; piece < unit.pieces.length; piece++) {
          const element = pieces.get(`${unit.key}:${piece}`)?.cloneNode(true) as HTMLElement;
          if (!element) continue;
          box.append(element);
          batch.push({ unit: next, piece, element });
        }
        probe.append(box);
      }
      const found = batch.find(({ unit, element }) => spills(element, units[unit]));
      if (found) return { unit: found.unit, piece: found.piece };
    }
    return null;
  };

  const starts: SpreadStart[] = [{ unit: 0, piece: 0 }];
  for (;;) {
    const start = starts[starts.length - 1];
    const next = findBreak(start);
    if (!next) break;
    if (next.unit === start.unit && next.piece === start.piece) {
      // A single piece longer than the whole spread: let it run long.
      next.piece++;
      if (next.piece === units[next.unit].pieces.length) {
        next.unit++;
        next.piece = 0;
      }
      if (next.unit === units.length) break;
    }
    // Take along any heading that would be left stranded at the end of the spread.
    while (next.piece === 0 && next.unit - 1 > start.unit && units[next.unit - 1].isHeading) {
      next.unit--;
    }
    starts.push(next);
  }
  sandbox.remove();
  return starts;
}

/**
 * Sets the article in two-column spreads no taller than the screen, so a column can be read
 * to its end and the next one begun without scrolling back up. Phones get a single column.
 */
export default function ColumnSpreads({ units, initialStarts }: ColumnSpreadsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [starts, setStarts] = useState(initialStarts);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    let lastWidth = 0;
    let lastHeight = 0;
    let active = true;

    const update = (force = false) => {
      // Text changes height when the web fonts arrive, so measure once they have.
      if (!active || (!force && document.fonts.status === 'loading')) return;
      if (!window.matchMedia('(min-width: 48rem)').matches) {
        lastWidth = 0;
        setStarts(initialStarts);
        return;
      }
      const width = root.clientWidth;
      const height = availableHeight();
      // On touch screens a small change is the address bar sliding away; don't reflow mid-read.
      const tolerance = window.matchMedia('(pointer: coarse)').matches ? 100 : 0;
      if (!force && width === lastWidth && Math.abs(height - lastHeight) <= tolerance) return;
      lastWidth = width;
      lastHeight = height;
      const next = measureStarts(root, units, height);
      setStarts((prev) => (JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    };

    const onResize = () => update();
    const observer = new ResizeObserver(onResize);
    observer.observe(root);
    window.addEventListener('resize', onResize);
    if (document.fonts.status === 'loading') document.fonts.ready.then(() => update(true));

    return () => {
      active = false;
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, [units, initialStarts]);

  return (
    <div
      ref={rootRef}
      className="relative flow-root font-serif text-[18px] leading-[20.52px] text-foreground md:text-[19px] md:leading-[24px] bn:text-[1.06rem] bn:leading-relaxed md:bn:text-[1.06rem] md:bn:leading-relaxed lg:bn:text-[18px]"
    >
      {starts.map((start, index) => {
        const end = starts[index + 1] ?? { unit: units.length, piece: 0 };
        return (
          <div
            key={`${units[start.unit]?.key}:${start.piece}`}
            className={`${columns} ${
              index > 0 ? 'md:mt-10 md:border-t md:border-divider md:pt-3.5' : ''
            }`}
          >
            {units.slice(start.unit, end.unit + (end.piece > 0 ? 1 : 0)).map((unit, offset) => {
              const unitIndex = start.unit + offset;
              const from = unitIndex === start.unit ? start.piece : 0;
              const to = unitIndex === end.unit ? end.piece : unit.pieces.length;
              const Piece = unit.text ? 'span' : 'div';
              const pieces = unit.pieces.slice(from, to).map((node, i) => (
                <Piece
                  key={from + i}
                  data-piece={`${unit.key}:${from + i}`}
                  className={unit.text ? undefined : 'contents'}
                >
                  {node}
                </Piece>
              ));
              if (!unit.text) return <Fragment key={unit.key}>{pieces}</Fragment>;
              const Tag = unit.text.tag;
              return (
                <Tag key={unit.key} className={textClass(unit.text, from)}>
                  {pieces}
                </Tag>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
