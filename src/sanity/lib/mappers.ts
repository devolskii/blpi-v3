import type { SanityImageSource } from '@sanity/image-url';
import type { Article } from '@/data/homepage';
import { urlFor } from './image';

export type PostCard = {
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

const dateLocales: Record<string, string> = { en: 'en-US', bn: 'bn-IN' };

export const imageUrl = (source: { asset?: unknown } | undefined, width: number) =>
  source?.asset ? urlFor(source).width(width).auto('format').url() : undefined;

export const formatDate = (value: string | undefined, locale: string) =>
  value
    ? new Intl.DateTimeFormat(dateLocales[locale] ?? locale, {
        year: 'numeric',
        month: 'short',
        day: '2-digit',
      }).format(new Date(value))
    : undefined;

export function toArticle(post: PostCard, locale: string, imageWidth: number): Article | undefined {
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
