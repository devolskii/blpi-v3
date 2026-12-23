import type { PortableTextBlock } from 'next-sanity';
import { hyphenateSync as hyphenateBn } from 'hyphen/bn';
import { hyphenateSync as hyphenateEn } from 'hyphen/en';

type Block = PortableTextBlock & { _type: string };
type Span = { _type: string; text?: string };

// Enough characters to run past the tallest image and caption on a phone.
const BESIDE_IMAGE = 500;

/**
 * Adds soft hyphens to the text that follows each image. On phones that text wraps into a
 * narrow column beside the image, where a word that can't break pushes the whole paragraph
 * below it. CSS `hyphens: auto` isn't enough: browsers skip capitalised words and
 * languages they have no dictionary for.
 */
export function hyphenateBesideImages<T extends Block>(spreads: T[][], locale: string): T[][] {
  // Bengali articles quote English terms, so they get both sets of rules.
  const hyphenate = (text: string) => hyphenateEn(locale === 'bn' ? hyphenateBn(text) : text);
  let remaining = 0;

  const hyphenateBlock = (block: T): T => {
    if (block._type === 'image') {
      remaining = BESIDE_IMAGE;
      return block;
    }
    if (block._type !== 'block' || remaining <= 0) return block;

    // Headings read badly when split, but still take up room beside the image.
    const isHeading = /^h[1-6]$/.test(block.style ?? '');
    const children = (block.children as Span[]).map((span) => {
      if (!span.text || remaining <= 0) return span;
      remaining -= span.text.length;
      return isHeading ? span : { ...span, text: hyphenate(span.text) };
    });
    return { ...block, children };
  };

  // An image can end one spread and have its text start the next, so the count carries over.
  return spreads.map((spread) => spread.map(hyphenateBlock));
}
