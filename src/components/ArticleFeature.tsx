import Link from 'next/link';
import type { Article } from '@/data/homepage';
import Byline from './ui/Byline';
import Img from './ui/Img';

type ArticleFeatureProps = {
  article: Article;
  /**
   * - `split-row`: image on top; headline and deck beside the byline (Gramsci).
   * - `split`: headline, deck and byline in a narrow column beside the image on desktop (election bulletin).
   * - `stacked`: image, then a centred headline and deck (analysis row).
   */
  layout?: 'stacked' | 'split' | 'split-row';
  imageClassName?: string;
  className?: string;
};

const mobileTitle = 'font-heading text-[28px] leading-[1.14]';
const mobileDeck = 'font-serif text-[19px] leading-[1.35] max-md:bn:text-[1.06rem] bn:leading-relaxed!';

export default function ArticleFeature({
  article,
  layout = 'stacked',
  imageClassName = 'aspect-7/5',
  className = '',
}: ArticleFeatureProps) {
  const { title, href, deck, image, author, date } = article;

  if (layout === 'split') {
    return (
      <article
        className={`flex flex-col gap-3 md:grid md:grid-cols-[minmax(0,1fr)_105px] 2xl:grid-cols-[208px_minmax(0,1fr)] 2xl:grid-rows-[auto_auto_1fr] 2xl:gap-x-2.5 2xl:gap-y-0 ${className}`}
      >
        <Img
          src={image}
          alt=""
          className="aspect-562/393 w-full md:col-span-2 md:aspect-auto md:h-[210px] 2xl:col-span-1 2xl:col-start-2 2xl:row-span-3 2xl:row-start-1 2xl:aspect-562/393 2xl:h-auto 2xl:self-center"
        />
        <h3
          className={`${mobileTitle} md:col-span-2 md:text-[26px] md:leading-[1.15] 2xl:col-span-1 2xl:col-start-1 2xl:row-start-1 2xl:text-[31px] 2xl:leading-[1.3]`}
        >
          <Link href={href}>{title}</Link>
        </h3>
        {deck && (
          <p
            className={`${mobileDeck} md:text-lg md:leading-[1.24] 2xl:col-start-1 2xl:row-start-2 2xl:mt-1 2xl:leading-[1.3]`}
          >
            {deck}
          </p>
        )}
        {author && (
          <Byline
            author={author}
            date={date}
            size="lg"
            className="md:self-start 2xl:col-start-1 2xl:row-start-3 2xl:self-end 2xl:py-2"
          />
        )}
      </article>
    );
  }

  if (layout === 'split-row') {
    return (
      <article
        className={`flex flex-col gap-3 md:grid md:grid-cols-[minmax(0,1fr)_113px] md:gap-x-2.5 md:gap-y-[5px] 2xl:grid-cols-[minmax(0,1fr)_200px] 2xl:gap-y-2.5 ${className}`}
      >
        <Img src={image} alt="" className={`w-full md:col-span-2 ${imageClassName}`} />
        <div className="flex flex-col gap-3 md:contents 2xl:flex 2xl:gap-0">
          <h3
            className={`${mobileTitle} md:col-span-2 md:text-[21px] md:leading-[1.15] 2xl:text-[31px] 2xl:leading-[1.3]`}
          >
            <Link href={href}>{title}</Link>
          </h3>
          {deck && (
            <p
              className={`${mobileDeck} md:text-lg md:leading-[1.24] 2xl:text-2xl 2xl:leading-[1.3]`}
            >
              {deck}
            </p>
          )}
        </div>
        {author && <Byline author={author} date={date} size="lg" className="md:self-start" />}
      </article>
    );
  }

  return (
    <article className={`flex flex-col gap-3 md:gap-2.5 md:text-center ${className}`}>
      <Img src={image} alt="" className={`w-full ${imageClassName}`} />
      <h3
        className={`${mobileTitle} md:text-[21px] md:leading-[1.15] 2xl:text-[31px] 2xl:leading-[1.3]`}
      >
        <Link href={href}>{title}</Link>
      </h3>
      {deck && (
        <p
          className={`${mobileDeck} md:text-lg md:leading-[1.24] 2xl:text-[17px] 2xl:leading-normal`}
        >
          {deck}
        </p>
      )}
      {author && (
        <div className="flex md:justify-center">
          <Byline author={author} date={date} size="sm" />
        </div>
      )}
    </article>
  );
}
