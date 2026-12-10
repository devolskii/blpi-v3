import Link from 'next/link';
import type { Article } from '@/data/homepage';
import Img from './ui/Img';

export default function SplitFeatures({ articles }: { articles: Article[] }) {
  return (
    <section className="grid gap-6 border-t border-divider pt-4 md:grid-cols-2 md:gap-6 md:pt-5 2xl:gap-0">
      {articles.map((article, index) => (
        <article
          key={article.href}
          className={`flex flex-col gap-4 md:grid md:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] md:items-start md:gap-3.5 2xl:flex 2xl:flex-row 2xl:gap-5 ${
            index > 0
              ? 'max-md:border-t max-md:border-divider max-md:pt-4 2xl:border-l 2xl:border-divider 2xl:pl-2.5'
              : '2xl:pr-2.5'
          }`}
        >
          <Img
            src={article.image}
            alt=""
            className="aspect-326/227 w-full md:aspect-100/70 2xl:aspect-auto 2xl:h-[227px] 2xl:w-[326px] 2xl:shrink-0"
          />
          <h3
            className={`font-heading text-[27px] leading-[1.14] md:text-[23px] md:leading-[1.15] 2xl:self-center 2xl:leading-[1.3] ${
              article.title.length < 100 ? '2xl:text-[42px]' : '2xl:text-[33px]'
            }`}
          >
            <Link href={article.href}>{article.title}</Link>
          </h3>
        </article>
      ))}
    </section>
  );
}
