import type { Author } from '@/data/homepage';
import { useTranslations } from 'next-intl';
import Img from './Img';

type BylineSize = 'sm' | 'md' | 'lg' | 'article';

type BylineProps = {
  author: Author;
  date?: string;
  size?: BylineSize;
  className?: string;
};

// Sizes follow the Figma homepage frames (mobile / tablet / desktop).
const styles: Record<BylineSize, { gap: string; avatar: string; name: string; date: string }> = {
  // Lead story.
  sm: {
    gap: 'gap-2.5 md:gap-1.5 2xl:gap-3.5',
    avatar: 'h-11 w-10 md:h-[31px] md:w-7 2xl:h-[46px] 2xl:w-[39px]',
    name: 'text-base md:text-[11px] 2xl:text-[15px]',
    date: 'text-[13px] md:text-[9px] 2xl:text-[11px]',
  },
  // Sidebar classic.
  md: {
    gap: 'gap-2.5 md:gap-2',
    avatar: 'h-11 w-10 md:h-[42px] md:w-[38px] 2xl:size-[53px]',
    name: 'text-base md:text-[15px]',
    date: 'text-[13px] md:text-xs 2xl:text-[11px]',
  },
  // Large features (Gramsci, election bulletin).
  lg: {
    gap: 'gap-2.5 md:gap-2 2xl:gap-2.5',
    avatar: 'h-11 w-10 md:h-[42px] md:w-[38px] 2xl:size-[93px]',
    name: 'text-base md:text-[15px] 2xl:text-[21px]',
    date: 'text-[13px] md:text-xs 2xl:text-[15px]',
  },
  // Post page: same size at every breakpoint.
  article: {
    gap: 'gap-2.5 md:gap-3',
    avatar: 'h-11 w-10',
    name: 'text-base',
    date: 'text-[13px]',
  },
};

export default function Byline({ author, date, size = 'sm', className = '' }: BylineProps) {
  const t = useTranslations();
  const style = styles[size];
  return (
    <div className={`flex items-center ${style.gap} ${className}`}>
      {author.avatar && (
        <Img
          src={author.avatar}
          alt={author.name}
          className={`${style.avatar} shrink-0 rounded-full`}
        />
      )}
      <div className="font-serif leading-snug text-subtle">
        <div className={`${style.name} italic text-foreground`}>
          {t('byline', { name: author.name })}
        </div>
        {date && <div className={style.date}>{date}</div>}
      </div>
    </div>
  );
}
