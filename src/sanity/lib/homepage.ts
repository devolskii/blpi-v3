import type { SanityImageSource } from '@sanity/image-url';
import type { Article } from '@/data/homepage';
import { client } from './client';
import { urlFor } from './image';
import { HOMEPAGE_QUERY } from './queries';

type PostCard = {
  _id: string;
  title?: string;
  slug?: string;
  description?: string;
  date?: string;
  mainImage?: SanityImageSource & { asset?: unknown };
  author?: { name?: string; image?: SanityImageSource & { asset?: unknown } } | null;
  category?: string | null;
  topic?: string | null;
} | null;

type HomepageResult = {
  topLead?: {
    kickerOverride?: string | null;
    mainStory?: PostCard;
    relatedStories?: PostCard[] | null;
  } | null;
  middleCenter?: { primaryFeature?: PostCard } | null;
} | null;

const dateLocales: Record<string, string> = { en: 'en-US', bn: 'bn-IN' };

const imageUrl = (source: { asset?: unknown } | undefined, width: number) =>
  source?.asset ? urlFor(source).width(width).auto('format').url() : undefined;

const formatDate = (value: string | undefined, locale: string) =>
  value
    ? new Intl.DateTimeFormat(dateLocales[locale] ?? locale, {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
      }).format(new Date(value))
    : undefined;

function toArticle(post: PostCard, locale: string, imageWidth: number): Article | undefined {
  if (!post?.title) return undefined;
  return {
    title: post.title,
    href: post.slug ? `/${locale}/posts/${post.slug}` : '#',
    deck: post.description,
    image: imageUrl(post.mainImage, imageWidth),
    date: formatDate(post.date, locale),
    author: post.author?.name
      ? { name: post.author.name.trim(), avatar: imageUrl(post.author.image, 120) }
      : undefined,
  };
}

export async function getHomepage(locale: string) {
  const data = await client.fetch<HomepageResult>(
    HOMEPAGE_QUERY,
    { locale },
    { next: { revalidate: 60, tags: ['homepage', 'post'] } },
  );

  const main = data?.topLead?.mainStory;
  const lead = toArticle(main ?? null, locale, 1600);
  const kicker =
    data?.topLead?.kickerOverride ||
    [main?.category?.trim(), main?.topic?.trim()].filter(Boolean).join(' / ') ||
    undefined;

  return {
    lead: lead && {
      ...lead,
      kicker,
      related: (data?.topLead?.relatedStories ?? [])
        .map((post) => toArticle(post, locale, 400))
        .filter((a): a is Article => !!a),
    },
    primaryFeature: toArticle(data?.middleCenter?.primaryFeature ?? null, locale, 1200),
  };
}
