import type { Article } from '@/data/homepage';
import { shareActions } from '@/data/homepage';
import Byline from '../ui/Byline';
import Img from '../ui/Img';
import ShareBar from '../ui/ShareBar';
import type { TocEntry } from '@/sanity/lib/post';
import { StickyTitle } from './TableOfContents';

type ArticleHeaderProps = {
  article: Article;
  kicker: string;
  toc: TocEntry[];
  tocLabel: string;
  closeLabel: string;
};

export default function ArticleHeader({
  article,
  kicker,
  toc,
  tocLabel,
  closeLabel,
}: ArticleHeaderProps) {
  const { title, deck, image, author, date } = article;
  return (
    <>
      {kicker && (
        <p className="mb-3.5 font-sans text-[13px] text-subtle md:mb-2.5 md:text-xs md:uppercase md:tracking-[1.8px]">
          {kicker}
        </p>
      )}
      <StickyTitle entries={toc} label={tocLabel} closeLabel={closeLabel} title={title} />
      <header className="mt-3.5 flex flex-col gap-6 md:mt-2.5 md:gap-4">
        <div className="flex flex-col gap-3.5 md:gap-2.5">
          {deck && (
            <p className="font-serif text-[20px] italic leading-[27px] text-subtle md:text-[21px] md:leading-[26px]">
              {deck}
            </p>
          )}
          <div className="mt-2.5 flex items-center gap-3 md:mt-0">
            {author && <Byline author={author} date={date} size="article" className="flex-1" />}
            <ShareBar
              actions={shareActions}
              size="fixed"
              className="hidden gap-2 self-start md:flex"
            />
          </div>
        </div>

        <Img src={image} alt={title} eager className="aspect-400/263 w-full md:aspect-750/482" />

        <ShareBar
          actions={shareActions}
          size="fixed"
          className="-mt-3 max-md:justify-between max-md:gap-0 md:hidden"
        />
      </header>
    </>
  );
}
