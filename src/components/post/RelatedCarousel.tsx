'use client';

import { useRef } from 'react';
import Link from 'next/link';
import type { Article } from '@/data/homepage';
import Img from '../ui/Img';

type RelatedCarouselProps = {
  articles: Article[];
  heading: string;
  nextLabel: string;
};

export default function RelatedCarousel({ articles, heading, nextLabel }: RelatedCarouselProps) {
  const track = useRef<HTMLUListElement>(null);
  if (!articles.length) return null;

  const next = () => {
    const el = track.current;
    if (!el) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + el.clientWidth * 0.8, behavior: 'smooth' });
  };

  return (
    <section aria-label={heading}>
      <div aria-hidden className="h-[3px] w-full bg-heavy" />
      <h2 className="py-2 font-serif text-sm leading-4 text-foreground md:py-2.5 md:text-[20px] md:leading-6">
        {heading}
      </h2>
      <div className="relative">
        <ul
          ref={track}
          className="flex snap-x gap-2.5 overflow-x-auto pb-4 [scrollbar-width:none] md:gap-4"
        >
          {articles.map((article) => (
            <li key={article.href} className="w-[162px] shrink-0 snap-start md:w-[247px]">
              <Link href={article.href} className="flex flex-col gap-2 md:gap-3">
                <Img src={article.image} alt="" className="aspect-4/3 w-full md:aspect-247/151" />
                <p className="text-center font-heading text-xs leading-[1.2] text-foreground md:text-[17px] md:leading-[21px]">
                  {article.title}
                </p>
              </Link>
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-label={nextLabel}
          onClick={next}
          className="absolute right-1 top-[45px] size-8 cursor-pointer md:top-[60px]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/icons/carousel-next.svg"
            alt=""
            width={32}
            height={32}
            className="dark:invert"
          />
        </button>
      </div>
    </section>
  );
}
