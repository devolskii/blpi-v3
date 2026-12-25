import Link from 'next/link';
import type { Article, Author } from '@/data/homepage';
import { shareActions } from '@/data/homepage';
import Byline from './ui/Byline';
import Divider from './ui/Divider';
import Highlight from './ui/Highlight';
import Img from './ui/Img';
import ShareBar from './ui/ShareBar';

type LeadStoryProps = {
  kicker: string;
  title: string;
  href: string;
  deck: string;
  image: string;
  author?: Author;
  date: string;
  related: Article[];
};

export default function LeadStory({
  kicker,
  title,
  href,
  deck,
  image,
  author,
  date,
  related,
}: LeadStoryProps) {
  return (
    <section className="relative flex flex-col gap-4 md:grid md:grid-cols-[minmax(0,1fr)_77%] md:gap-4 2xl:grid-cols-[minmax(0,1fr)_minmax(0,4.17fr)] 2xl:gap-x-2.5 2xl:gap-y-0">
      {/* Editorial column: from md up the headline runs out over the photograph. */}
      <div className="relative z-10 flex flex-col gap-4 md:col-start-1 md:row-start-1 md:gap-0 2xl:pl-[5px]">
        <p className="font-sans text-[13px] text-foreground md:flex md:h-7 md:items-center md:whitespace-nowrap 2xl:h-5 2xl:text-base">
          {kicker}
        </p>
        <h2 className="font-heading text-[36px] leading-[1.14] md:mt-4 md:w-[421px] md:leading-[1.36] 2xl:mt-[7px] 2xl:w-[440px] 2xl:leading-[1.35] bn:text-[28px]">
          <Link href={href}>
            <Highlight className="bg-background">{title}</Highlight>
          </Link>
        </h2>
        <div className="pr-2 flex flex-col gap-4 md:mt-3 md:w-[148px] md:gap-3 2xl:mt-2 2xl:w-[222px] 2xl:gap-2">
          <p className="font-serif text-[19px] leading-[1.35] md:text-[13px] md:leading-[1.24] 2xl:text-base 2xl:leading-tight max-md:bn:text-[1.06rem] max-2xl:bn:leading-relaxed! 2xl:bn:leading-normal!">
            {deck}
          </p>
          {author && <Byline author={author} date={date} size="sm" />}
        </div>
      </div>

      <div className="flex flex-col gap-4 md:col-start-2 md:row-start-1 2xl:gap-[11px]">
        <ShareBar
          actions={shareActions}
          className="order-2 max-md:justify-between max-md:gap-0 md:order-none md:h-7 md:gap-[17px] 2xl:h-5"
        />
        <div className="relative aspect-952/626 overflow-hidden md:aspect-100/66 2xl:aspect-960/515">
          <Img src={image} alt={title} eager className="absolute inset-0 size-full" />
        </div>
      </div>

      <Divider className="md:hidden" />

      <ul className="z-10 flex flex-col gap-4 bg-background md:col-span-2 md:grid md:grid-cols-3 md:gap-3 2xl:absolute 2xl:bottom-0 2xl:left-0 2xl:w-[454px] 2xl:gap-[5px] 2xl:px-[5px] 2xl:pt-[5px] min-[101.25rem]:bn:w-[540px]!">
        {related.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="flex items-center gap-4 md:flex-col md:items-stretch md:gap-2 2xl:gap-2.5 2xl:bn:gap-1.5"
            >
              <Img
                src={item.image}
                alt=""
                className="h-[78px] w-[104px] shrink-0 md:order-2 md:aspect-7/4 md:h-auto md:w-full 2xl:aspect-7/4 min-[101.25rem]:aspect-141/105 2xl:bn:aspect-8/5 min-[101.25rem]:bn:aspect-3/2"
              />
              <p className="line-clamp-2 flex-1 font-heading text-xl leading-[1.2] md:text-[17px] md:leading-[1.15] 2xl:text-xs 2xl:leading-[1.33] bn:font-serif bn:font-semibold bn:text-lg! bn:leading-normal! md:bn:text-base! 2xl:bn:text-[15px]! 2xl:bn:leading-[1.4]! min-[101.25rem]:bn:text-[17px]!">
                {item.title}
              </p>
            </Link>
          </li>
        ))}
      </ul>

      <div aria-hidden className="h-[3px] w-full bg-foreground md:hidden" />
    </section>
  );
}
