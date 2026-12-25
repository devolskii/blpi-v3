import Link from 'next/link';
import Highlight from './ui/Highlight';
import Img from './ui/Img';

type OverlayArticleProps = {
  title: string;
  href: string;
  image?: string;
  deck?: string;
  titleClassName?: string;
  imageClassName?: string;
  tone?: 'light' | 'dark';
  /** Where the headline sits on the photograph from md up (light tone only). */
  align?: 'top' | 'bottom';
  className?: string;
};

export default function OverlayArticle({
  title,
  href,
  image,
  deck,
  titleClassName = '',
  imageClassName = 'aspect-7/5',
  tone = 'light',
  align = 'top',
  className = '',
}: OverlayArticleProps) {
  const dark = tone === 'dark';
  return (
    <article className={`relative overflow-hidden ${className}`}>
      <Img src={image} alt="" className={`w-full ${imageClassName}`} />
      <div
        className={`flex flex-col md:absolute md:inset-0 ${
          dark
            ? 'absolute inset-0 items-center justify-end px-6 pb-7 text-center text-white md:justify-center md:p-2.5 2xl:p-0'
            : `items-start pt-3 md:pt-0 ${align === 'bottom' ? 'md:justify-end md:pb-2' : ''}`
        }`}
      >
        <div
          className={
            dark
              ? 'flex flex-col items-center gap-6 bg-black/50 p-3 md:gap-5 md:bg-black/70 md:p-2 2xl:contents'
              : ''
          }
        >
          <h3
            className={`max-w-full font-heading text-[28px] leading-[1.14] md:leading-[1.4] ${
              dark ? 'max-md:leading-[1.18] 2xl:mx-7 2xl:leading-[1.4]' : ''
            } ${titleClassName}`}
          >
            <Link href={href}>
              {dark ? (
                <Highlight className="2xl:bg-black/60">{title}</Highlight>
              ) : (
                <Highlight className="bg-background max-md:p-0">{title}</Highlight>
              )}
            </Link>
          </h3>

          {deck && (
            <p
              className={`max-w-full whitespace-pre-line font-serif text-lg leading-[1.35] wrap-break-word md:text-[13px] md:leading-[1.22] 2xl:mt-10 2xl:text-[17px] 2xl:leading-normal max-md:bn:text-[1.06rem] max-md:bn:leading-relaxed! 2xl:bn:leading-relaxed! ${
                dark ? 'text-white 2xl:bg-black/60' : 'text-subtle'
              }`}
            >
              {deck}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
