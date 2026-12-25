import Link from 'next/link';
import { sidebar } from '@/data/homepage';
import Byline from './ui/Byline';
import Img from './ui/Img';
import { FiPlay } from 'react-icons/fi';
import Divider from './ui/Divider';

type SidebarProps = typeof sidebar;

/**
 * Right-hand column from md up. On mobile it dissolves (`contents`) so the video and feed
 * follow the analysis articles and the quote and classics follow the campaigns.
 */
export default function Sidebar({ video, tabs, latest, quote, program, classic }: SidebarProps) {
  return (
    <aside className="flex min-w-0 flex-col gap-5 max-md:contents 2xl:gap-2">
      <div className="flex flex-col gap-4 max-md:order-8 md:gap-5 2xl:gap-2">
        <Link
          href={video.href}
          className="relative block aspect-458/262 overflow-hidden md:-mr-4 2xl:-mr-15 min-[1740px]:-mr-[68px]"
        >
          <Img src={video.image} alt={video.title} className="absolute inset-0 size-full" />
          <FiPlay
            aria-hidden
            className="absolute bottom-5 left-5 size-8 text-white md:bottom-4 md:left-3 md:size-6 2xl:bottom-[50px] 2xl:left-[15px] 2xl:size-14"
          />
        </Link>

        <div className="flex flex-col gap-4 md:gap-4 2xl:gap-0">
          <div className="grid grid-cols-3 gap-2 text-center font-sans text-[11px] font-medium md:gap-1 md:text-[9px] 2xl:gap-2.5 2xl:text-[clamp(11px,0.73vw,14px)] 2xl:whitespace-nowrap">
            {tabs.map((tab, index) => (
              <button
                key={tab}
                type="button"
                className={`h-11 md:h-auto md:pb-2 2xl:h-[25px] 2xl:pb-0 ${index === 0 ? 'border-b-2 border-foreground text-foreground md:border-b' : 'text-muted'}`}
              >
                {tab}
              </button>
            ))}
          </div>
          <ul className="flex flex-col gap-4 2xl:gap-0">
            {latest.map((item) => (
              <li
                key={item.href}
                className="flex items-start gap-4 border-b border-divider pb-4 md:items-center md:gap-2.5 md:border-b-0 md:pb-0 2xl:h-[110px] 2xl:items-start 2xl:px-[5px] 2xl:py-2.5"
              >
                <Link
                  href={item.href}
                  className="flex-1 font-heading text-[17px] leading-[1.3] md:text-sm 2xl:flex 2xl:h-full 2xl:items-center 2xl:text-[15px] 2xl:leading-[1.33]"
                >
                  {item.title}
                </Link>
                <Img
                  src={item.image}
                  alt=""
                  className="h-[72px] w-24 shrink-0 md:h-[54px] md:w-[76px] 2xl:h-[61px] 2xl:w-[101px]"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Divider className="max-md:hidden" />

      <div className="flex flex-col gap-6 max-md:order-20 md:gap-5 2xl:gap-2">
        <figure className="flex flex-col gap-5 md:gap-4 md:px-2 2xl:gap-2.5 2xl:px-0">
          <blockquote className="text-center font-serif italic">
            <p className="text-[23px] leading-[1.35] md:text-[21px] md:leading-[1.3] 2xl:px-4 2xl:text-2xl 2xl:leading-[1.33]">
              {quote.text}
            </p>
            <footer className="mt-5 text-lg leading-[1.35] text-muted md:mt-4 md:text-[17px] md:leading-[1.3] 2xl:mt-2.5 2xl:text-2xl 2xl:leading-[1.33]">
              <cite>— {quote.attribution}</cite> <span className="not-italic">({quote.date})</span>
            </footer>
          </blockquote>
          <Link href={quote.href} className="block 2xl:px-2.5">
            <Img src={quote.image} alt="" className="aspect-370/247 w-full" />
          </Link>
        </figure>

        <Divider />

        <Link
          href={program.href}
          className="flex flex-col gap-3 md:-mr-4 2xl:-mr-15 2xl:gap-0 min-[1740px]:-mr-[68px]"
        >
          <Img
            src={program.image}
            alt=""
            className="aspect-390/207 w-full !object-contain md:aspect-298/158 md:w-[298px] md:max-w-full 2xl:aspect-458/243 2xl:w-full"
          />
          <h3 className="font-heading text-[28px] leading-[1.14] md:mr-4 md:text-[23px] md:leading-[1.15] 2xl:mx-2.5 2xl:mr-[78px] 2xl:text-[26px] 2xl:leading-[1.33]">
            {program.title}
          </h3>
        </Link>

        <Divider />

        <article className="flex flex-col gap-3 md:gap-2.5 2xl:gap-[5px]">
          <Img src={classic.image} alt="" className="aspect-390/278 w-full" />
          <p className="font-sans text-[13px] md:text-xs 2xl:text-base 2xl:leading-[1.8]">
            {classic.kicker}
          </p>
          <h3 className="font-heading text-[28px] leading-[1.14] md:text-[23px] md:leading-[1.15] 2xl:text-[26px] 2xl:leading-[1.33]">
            <Link href={classic.href}>{classic.title}</Link>
          </h3>
          <p className="font-serif text-[19px] leading-[1.35] md:text-lg md:leading-[1.24] 2xl:text-[17px] 2xl:leading-[1.3] max-md:bn:text-[1.06rem] bn:leading-relaxed!">
            {classic.deck}
          </p>
          {classic.author && (
            <Byline
              author={classic.author}
              date={classic.date}
              size="md"
              className="2xl:py-[3px]"
            />
          )}
        </article>
      </div>
    </aside>
  );
}
