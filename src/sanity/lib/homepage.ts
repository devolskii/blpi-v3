import type { Article } from '@/data/homepage';
import { client } from './client';
import { toArticle, type PostCard } from './mappers';
import { HOMEPAGE_QUERY } from './queries';

type HomepageResult = {
  topLead?: {
    kickerOverride?: string | null;
    mainStory?: PostCard;
    relatedStories?: PostCard[] | null;
  } | null;
  middleCenter?: { primaryFeature?: PostCard } | null;
} | null;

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
