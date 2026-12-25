import Link from 'next/link';
import Highlight from './ui/Highlight';
import Img from './ui/Img';

type FeatureBannerProps = {
  title: string;
  href: string;
  deck: string;
  image: string;
};

/** Mobile: headline, deck, then the photo. From md up the text sits on the photo. */
export default function FeatureBanner({ title, href, deck, image }: FeatureBannerProps) {
  return (
    <section className="relative flex flex-col gap-4 overflow-hidden md:aspect-1620/1080 md:gap-4 md:pt-7 2xl:gap-6 2xl:pt-10">
      <Img
        src={image}
        alt={title}
        className="order-3 aspect-1459/973 w-full md:absolute md:inset-0 md:size-full md:aspect-auto"
      />
      <h2 className="relative font-heading text-[38px] leading-[1.14] md:text-[50px] md:leading-[1.3] 2xl:text-[86px] 2xl:leading-[1.3]">
        <Link href={href}>
          <Highlight className="md:bg-highlight md:pr-2.5">{title}</Highlight>
        </Link>
      </h2>
      <p className="relative font-serif text-[19px] leading-[1.35] md:max-w-[560px] md:font-heading md:text-[22px] md:leading-[1.4] 2xl:max-w-[833px] 2xl:text-[31px] 2xl:leading-[1.3] max-md:bn:text-[1.06rem] max-md:bn:leading-relaxed">
        <Highlight className="md:bg-highlight md:pr-2">{deck}</Highlight>
      </p>
    </section>
  );
}
