import { Fragment } from 'react';
import Link from 'next/link';
import type { Article } from '@/data/homepage';
import Divider from './ui/Divider';
import Img from './ui/Img';

/** Longer headlines step down a size so the four cards stay level on desktop. */
function desktopTitleSize(title: string) {
  if (title.length < 55) return '2xl:text-[30px]';
  if (title.length < 110) return '2xl:text-2xl';
  return '2xl:text-xl';
}

export default function ArticleStrip({ articles }: { articles: Article[] }) {
  return (
    <section className="flex flex-col gap-4 md:grid md:grid-cols-4 md:gap-4 2xl:flex 2xl:flex-row 2xl:gap-[5px]">
      {articles.map((article, index) => (
        <Fragment key={article.href}>
          {index > 0 && (
            <Divider vertical className="max-md:h-px max-md:w-full md:hidden 2xl:block" />
          )}
          <article className="flex flex-1 flex-col gap-4 md:gap-3 2xl:gap-2.5">
            <Img src={article.image} alt="" className="aspect-326/227 w-full" />
            <h3
              className={`font-heading text-[27px] leading-[1.14] md:text-center md:leading-[1.15] 2xl:my-auto 2xl:leading-[1.3] ${
                article.title.length < 110 ? 'md:text-[21px]' : 'md:text-lg'
              } ${desktopTitleSize(article.title)}`}
            >
              <Link href={article.href}>{article.title}</Link>
            </h3>
          </article>
        </Fragment>
      ))}
    </section>
  );
}
