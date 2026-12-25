import { PortableText, type PortableTextComponents } from 'next-sanity';
import type { SanityImageSource } from '@sanity/image-url';
import { imageSize, urlFor } from '@/sanity/lib/image';
import type { PostData } from '@/sanity/lib/post';
import { splitSentences } from '@/sanity/lib/sentences';
import ColumnSpreads, { type SpreadUnit } from './ColumnSpreads';

type ArticleBodyProps = Pick<PostData, 'spreads' | 'headingIds' | 'endnoteNumbers'> & {
  locale: string;
};

type ImageValue = SanityImageSource & { _key: string; alt?: string; caption?: string };

const imageSrc = (value: SanityImageSource, width: number) =>
  urlFor(value).width(width).fit('max').auto('format').url();

// Justified, with hyphenation so narrow columns don't open wide gaps between words.
// Bengali is only hyphenated beside images on phones, at the soft hyphens from hyphenate.ts.
const paragraph = 'mb-5 text-justify hyphens-auto md:mb-3 bn:mb-4 bn:hyphens-manual md:bn:mb-4 md:bn:hyphens-none';
const heading =
  'mb-3.5 font-serif text-[20px] font-bold leading-[26px] text-foreground break-after-avoid scroll-mt-16 md:mb-3 md:text-[26px] md:leading-[32px] lg:scroll-mt-6 bn:leading-[28px] md:bn:text-[22px] md:bn:leading-[32px]';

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
      h1: Heading,
      h2: Heading,
      h3: Heading,
      h4: Heading,
      h5: Heading,
      h6: Heading,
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
              {...imageSize(value)}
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
                {...imageSize(image)}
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
      // Spans both columns, so the divider between them stops above it.
      salutation: ({ value }: { value: { greeting?: string; signature?: string } }) => (
        <div className="clear-both mb-5 mt-6 break-inside-avoid text-right md:mb-3 md:[column-span:all]">
          {value.greeting && <p>{value.greeting}</p>}
          {value.signature && (
            <p className="whitespace-pre-line font-bold">{value.signature.trim()}</p>
          )}
        </div>
      ),
    },
  };

  // Paragraphs and quotes get their element from ColumnSpreads, which may split them.
  const inline = ({ children }: { children?: React.ReactNode }) => <>{children}</>;
  const inlineComponents: PortableTextComponents = {
    ...components,
    block: { normal: inline, blockquote: inline },
  };

  // A run of list items is one unit, so it renders as a single list.
  const spreadStarts = new Set(spreads.map((spread) => spread[0]?._key));
  const groups: (typeof blocks)[] = [];
  for (const block of blocks) {
    const group = groups.at(-1);
    if (block.listItem && group?.[0].listItem) group.push(block);
    else groups.push([block]);
  }
  const units = groups.map((group): SpreadUnit => {
    const [block] = group;
    const key = block._key;
    const isQuote = block.style === 'blockquote';
    if (block._type === 'block' && !block.listItem && (isQuote || block.style === 'normal')) {
      return {
        key,
        text: {
          tag: isQuote ? 'blockquote' : 'p',
          className: isQuote ? `${paragraph} border-l-2 border-heavy pl-4 italic` : paragraph,
          firstClassName: key === firstParagraphKey ? dropCap : undefined,
        },
        pieces: splitSentences(block).map((sentence) => (
          <PortableText key={sentence._key} value={sentence} components={inlineComponents} />
        )),
      };
    }
    return {
      key,
      isHeading: /^h[1-6]$/.test(block.style ?? ''),
      pieces: [<PortableText key={key} value={group} components={components} />],
    };
  });
  const initialStarts = units.flatMap((unit, index) =>
    index === 0 || spreadStarts.has(unit.key) ? [{ unit: index, piece: 0 }] : [],
  );

  return <ColumnSpreads units={units} initialStarts={initialStarts} />;
}
