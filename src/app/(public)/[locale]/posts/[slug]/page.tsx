import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { cache } from 'react';
import { getTranslations } from 'next-intl/server';
import Footer from '@/components/Footer';
import Header from '@/components/Header';
import ArticleBody from '@/components/post/ArticleBody';
import ArticleHeader from '@/components/post/ArticleHeader';
import Comments from '@/components/post/Comments';
import RelatedCarousel from '@/components/post/RelatedCarousel';
import { PinnedArticleHeader, TableOfContents } from '@/components/post/TableOfContents';
import { getPost } from '@/sanity/lib/post';

type PostPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

// Shared by generateMetadata and the page so the post is fetched once per request.
const loadPost = cache(getPost);

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = await loadPost(locale, slug);
  if (!post) return {};
  const { title, deck, image } = post.article;
  return {
    title: `${title} | International Path`,
    description: deck,
    openGraph: {
      title,
      description: deck,
      type: 'article',
      images: image ? [{ url: image }] : undefined,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { locale, slug } = await params;
  const post = await loadPost(locale, slug);
  if (!post) notFound();

  const t = await getTranslations({ locale, namespace: 'post' });

  const hasToc = post.toc.length > 0;

  return (
    <>
      <Header />
      <PinnedArticleHeader
        entries={post.toc}
        label={t('toc')}
        closeLabel={t('close')}
        title={post.article.title}
      />
      <main
        className={`mx-auto w-full max-w-[834px] px-5 pb-4 pt-6 md:px-[42px] lg:max-w-[1146px] lg:pt-[22px] ${
          hasToc
            ? 'lg:grid lg:grid-cols-[minmax(0,750px)_264px] lg:justify-between lg:gap-x-12'
            : ''
        }`}
      >
        <article id="article-start" className="min-w-0">
          <ArticleHeader article={post.article} kicker={post.kicker} />
          <div aria-hidden className="mb-[11px] mt-3 hidden h-0.5 bg-heavy md:block" />
          <div className="mt-6 md:mt-0">
            <ArticleBody
              spreads={post.spreads}
              headingIds={post.headingIds}
              endnoteNumbers={post.endnoteNumbers}
              locale={locale}
            />
          </div>
          <div className="mt-8 flex flex-col gap-8">
            <Comments />
            <RelatedCarousel
              articles={post.related}
              heading={t('moreLikeThis')}
              nextLabel={t('next')}
            />
          </div>
        </article>
        {hasToc && (
          <aside className="hidden lg:block">
            <TableOfContents entries={post.toc} label={t('toc')} />
          </aside>
        )}
      </main>
      <Footer />
    </>
  );
}
