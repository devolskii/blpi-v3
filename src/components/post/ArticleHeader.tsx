import type { Article } from '@/data/homepage';
import { shareActions } from '@/data/homepage';
import Byline from '../ui/Byline';
import Img from '../ui/Img';
import ShareBar from '../ui/ShareBar';

type ArticleHeaderProps = {
  article: Article;
  kicker: string;
};

export default function ArticleHeader({ article, kicker }: ArticleHeaderProps) {
  const { title, deck, image, author, date } = article;
  return (
    <header className="flex flex-col gap-6 md:gap-4">
      <div className="flex flex-col gap-3.5 md:gap-2.5">
        {kicker && (
          <p className="font-sans text-[13px] text-subtle md:text-xs md:uppercase md:tracking-[1.8px]">
            {kicker}
          </p>
        )}
        <h1 className="font-heading text-[36px] leading-[41px] text-foreground text-balance md:text-[52px] md:leading-[54px] md:tracking-[-0.8px] bn:text-[30px] bn:leading-[1.3] md:bn:text-[42px] md:bn:tracking-normal">
          {title}
        </h1>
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

      <ShareBar actions={shareActions} size="fixed" className="-mt-3 justify-between md:hidden" />
    </header>
  );
}
