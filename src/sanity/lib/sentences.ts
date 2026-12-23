import type { PortableTextBlock } from 'next-sanity';

type Span = { _type: string; _key?: string; text?: string; marks?: string[] };

// The end of a sentence: closing punctuation after a real word (not "p." or "S.R."), any
// closing quotes, then a space and something that isn't a digit or lowercase letter.
const SENTENCE_END = /(?<=[\p{L}\p{M}\p{N}\u00ad]{3}[.!?।][’”'")\]]*\s+)(?=[^\p{Ll}\p{Nd}\s])/u;

/**
 * Splits a paragraph into one block per sentence, which rendered inline one after another
 * give back the same paragraph. Links and endnotes are kept whole.
 */
export function splitSentences<T extends PortableTextBlock>(block: T): T[] {
  const annotations = new Set((block.markDefs ?? []).map((def) => def._key));
  const sentences: Span[][] = [[]];

  for (const span of block.children as Span[]) {
    const annotated = span.marks?.some((mark) => annotations.has(mark));
    const parts = span.text && !annotated ? span.text.split(SENTENCE_END) : [span.text];
    parts.forEach((text, index) => {
      if (index > 0) sentences.push([]);
      sentences.at(-1)!.push({ ...span, _key: `${span._key}-${index}`, text });
    });
  }
  return sentences.map((children, index) => ({
    ...block,
    _key: `${block._key}-${index}`,
    children,
  }));
}
