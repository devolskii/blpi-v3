import type { PortableTextBlock } from 'next-sanity';
import { toPlainText } from 'next-sanity';
import type { Article } from '@/data/homepage';
import { client } from './client';
import { hyphenateBesideImages } from './hyphenate';
import { toArticle, type PostCard } from './mappers';
import { POST_QUERY, RELATED_POSTS_QUERY } from './queries';

type ContentBlock = PortableTextBlock & { _key: string; _type: string; style?: string };

type PostResult =
  | (NonNullable<PostCard> & { categoryIds?: string[] | null; content?: ContentBlock[] | null })
  | null;

export type TocEntry = { id: string; text: string };

const HEADING = /^h[1-6]$/;

// Roughly one screenful of two 358px columns; keeps readers from scrolling a full-length
// column down and back up again on wide screens.
const SPREAD_BUDGET = 3200;
const IMAGE_COST = 700;

const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .slice(0, 60);

const isEmptyBlock = (block: ContentBlock) =>
  block._type === 'block' && toPlainText([block]).trim() === '';

function splitIntoSpreads(blocks: ContentBlock[]) {
  const spreads: ContentBlock[][] = [];
  let current: ContentBlock[] = [];
  let used = 0;
  blocks.forEach((block, index) => {
    // The closing salutation always stays with the text it follows.
    if (block._type === 'salutation') {
      current.push(block);
      return;
    }
    const cost = block._type === 'block' ? toPlainText([block]).length : IMAGE_COST;
    const next = blocks[index + 1];
    // Never leave a heading stranded at the end of a spread.
    const isTrailingHeading = HEADING.test(block.style ?? '') && next;
    if (used + cost > SPREAD_BUDGET && current.length && !isTrailingHeading) {
      spreads.push(current);
      current = [];
      used = 0;
    }
    current.push(block);
    used += cost;
  });
  if (current.length) spreads.push(current);
  return spreads;
}

export async function getPost(locale: string, slug: string) {
  const post = await client.fetch<PostResult>(
    POST_QUERY,
    { locale, slug },
    { next: { revalidate: 60, tags: ['post'] } },
  );
  if (!post?.title) return null;

  const blocks = (post.content ?? []).filter((block) => !isEmptyBlock(block));

  const toc: TocEntry[] = [];
  const headingIds: Record<string, string> = {};
  for (const block of blocks) {
    if (block._type !== 'block' || !HEADING.test(block.style ?? '')) continue;
    const text = toPlainText([block]).trim();
    const id = `${slugify(text) || 'section'}-${toc.length + 1}`;
    headingIds[block._key] = id;
    toc.push({ id, text });
  }

  const endnoteNumbers: Record<string, number> = {};
  for (const block of blocks) {
    for (const def of block.markDefs ?? []) {
      if (def._type === 'endnote')
        endnoteNumbers[def._key] = Object.keys(endnoteNumbers).length + 1;
    }
  }

  const related = await client.fetch<PostCard[]>(
    RELATED_POSTS_QUERY,
    { locale, id: post._id, categoryIds: post.categoryIds ?? [] },
    { next: { revalidate: 60, tags: ['post'] } },
  );

  return {
    article: toArticle(post, locale, 1600)!,
    kicker: [post.category?.trim(), post.topic?.trim()].filter(Boolean).join(' / '),
    spreads: hyphenateBesideImages(splitIntoSpreads(blocks), locale),
    headingIds,
    endnoteNumbers,
    toc,
    related: related.map((item) => toArticle(item, locale, 600)).filter((a): a is Article => !!a),
  };
}

export type PostData = NonNullable<Awaited<ReturnType<typeof getPost>>>;
