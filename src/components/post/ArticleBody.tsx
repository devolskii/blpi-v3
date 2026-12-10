import { PortableText, type PortableTextComponents } from 'next-sanity';
import type { SanityImageSource } from '@sanity/image-url';
import { urlFor } from '@/sanity/lib/image';
import type { PostData } from '@/sanity/lib/post';

type ArticleBodyProps = Pick<PostData, 'spreads' | 'headingIds' | 'endnoteNumbers'> & {
  locale: string;
};

type ImageValue = SanityImageSource & { _key: string; alt?: string; caption?: string };

const imageSrc = (value: SanityImageSource, width: number) =>
  urlFor(value).width(width).fit('max').auto('format').url();

// Justified, with hyphenation so narrow columns don't open wide gaps between words.
const paragraph = 'mb-5 text-justify hyphens-auto md:mb-3';
const heading =
  'mb-3.5 font-serif text-[20px] font-bold leading-[26px] text-foreground break-after-avoid scroll-mt-20 md:mb-3 md:text-[26px] md:leading-[32px] lg:scroll-mt-6';

// Classic newspaper drop cap. Skipped for Bengali, where the first "letter" is often a
// conjunct that ::first-letter would split.
const dropCap =
  'first-letter:float-left first-letter:mr-[3px] first-letter:mt-1 first-letter:text-[70px] first-letter:leading-[0.86]';

export default function ArticleBody({
  spreads,
  headingIds,
  endnoteNumbers,
  locale,
}: ArticleBodyProps) {
  const blocks = spreads.flat();
  const firstParagraphKey =
    locale === 'en'
      ? blocks.find((b) => b._type === 'block' && b.style === 'normal' && !b.listItem)?._key
      : undefined;
  const imageKeys = blocks.filter((b) => b._type === 'image').map((b) => b._key);

  const Heading = ({
    value,
    children,
  }: {
    value: { _key?: string };
    children?: React.ReactNode;
  }) => (
    <h2 id={value._key ? headingIds[value._key] : undefined} className={heading}>
      {children}
    </h2>
  );

  const components: PortableTextComponents = {
    block: {
      normal: ({ value, children }) => (
        <p className={`${paragraph} ${value._key === firstParagraphKey ? dropCap : ''}`}>
          {children}
        </p>
      ),
      h1: Heading,
      h2: Heading,
      h3: Heading,
      h4: Heading,
      h5: Heading,
      h6: Heading,
      blockquote: ({ children }) => (
        <blockquote className={`${paragraph} border-l-2 border-heavy pl-4 italic`}>
          {children}
        </blockquote>
      ),
    },
    list: {
      bullet: ({ children }) => <ul className={`${paragraph} list-disc pl-6`}>{children}</ul>,
      number: ({ children }) => <ol className={`${paragraph} list-decimal pl-6`}>{children}</ol>,
    },
    listItem: ({ children }) => <li className="mb-1.5">{children}</li>,
    marks: {
      endnote: ({ value, children }) => (
        <span title={value?.note}>
          {children}
          <sup className="ml-0.5 font-sans text-[0.65em] text-subtle">
            {endnoteNumbers[value?._key ?? '']}
          </sup>
        </span>
      ),
      link: ({ value, children }) => (
        <a href={value?.href} className="underline underline-offset-2">
          {children}
        </a>
      ),
    },
    types: {
      // On phones images wrap into the text like a newspaper, alternating sides.
      // From tablet up they fill the column.
      image: ({ value }: { value: ImageValue }) => {
        const right = imageKeys.indexOf(value._key) % 2 === 0;
        return (
          <figure
            className={`mb-2.5 break-inside-avoid md:float-none md:mx-0 md:mb-3 md:w-full ${
              right ? 'float-right ml-2.5 w-[73%]' : 'float-left mr-[11px] w-[64%]'
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageSrc(value, 800)}
              alt={value.alt ?? ''}
              loading="lazy"
              className="h-auto w-full"
            />
            {value.caption && (
              <figcaption className="mt-1 font-sans text-xs leading-snug text-subtle">
                {value.caption}
              </figcaption>
            )}
          </figure>
        );
      },
      imageGallery: ({
        value,
      }: {
        value: { images?: ImageValue[]; layout?: string; caption?: string };
      }) => (
        <figure className={`${paragraph} clear-both break-inside-avoid`}>
          <div
            className={
              value.layout === 'strip'
                ? 'flex snap-x gap-2 overflow-x-auto'
                : `grid gap-2 ${value.layout === 'grid-3' ? 'grid-cols-3' : 'grid-cols-2'}`
            }
          >
            {value.images?.map((image) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={image._key}
                src={imageSrc(image, 600)}
                alt={image.alt ?? ''}
                loading="lazy"
                className={`h-auto object-cover ${value.layout === 'strip' ? 'w-3/4 shrink-0 snap-start' : 'w-full'}`}
              />
            ))}
          </div>
          {value.caption && (
            <figcaption className="mt-1 font-sans text-xs text-subtle">{value.caption}</figcaption>
          )}
        </figure>
      ),
      pullQuote: ({ value }: { value: { quote?: string } }) => (
        <blockquote className="clear-both my-6 break-inside-avoid border-y-2 border-heavy py-3 text-center font-heading text-[24px] leading-tight md:text-[26px]">
          {value.quote}
        </blockquote>
      ),
      slogans: ({ value }: { value: { items?: string[] } }) =>
        value.items?.length ? (
          <ul className="clear-both my-6 flex break-inside-avoid md:[column-span:all] flex-col gap-2 border-y-2 border-heavy py-4 text-center font-heading text-[22px] leading-tight text-foreground md:text-[24px]">
            {value.items.map((slogan, index) => (
              <li key={index}>{slogan}</li>
            ))}
          </ul>
        ) : null,
    },
  };

  return (
    <div className="font-serif text-[18px] leading-[20.52px] text-foreground md:text-[19px] md:leading-[24px]">
      {spreads.map((spread, index) => (
        <div
          key={spread[0]?._key ?? index}
          className={`flow-root md:columns-2 md:gap-[34px] md:[column-rule:1px_solid_var(--divider)] ${
            index > 0 ? 'md:mt-10 md:border-t md:border-divider md:pt-3.5' : ''
          }`}
        >
          <PortableText value={spread} components={components} />
        </div>
      ))}
    </div>
  );
}
