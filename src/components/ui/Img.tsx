/* eslint-disable @next/next/no-img-element */
type ImgProps = {
  src?: string;
  alt?: string;
  className?: string;
  /** Set for above-the-fold images. */
  eager?: boolean;
};

export default function Img({ src, alt = '', className = '', eager = false }: ImgProps) {
  if (!src) return <div aria-hidden className={`bg-neutral-300 ${className}`} />;
  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      className={`object-cover ${className}`}
    />
  );
}
