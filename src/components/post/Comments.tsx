import { useTranslations } from 'next-intl';

const Avatar = () => (
  // eslint-disable-next-line @next/next/no-img-element
  <img
    src="/icons/profile.svg"
    alt=""
    width={44}
    height={44}
    className="size-11 shrink-0 dark:invert"
  />
);

/**
 * Comment composer from the design. There is no comments backend yet, so the form is
 * rendered disabled and no reader comments are listed.
 */
export default function Comments() {
  const t = useTranslations('post');
  return (
    <section id="comments" aria-label={t('comments')} className="scroll-mt-20">
      <div aria-hidden className="h-0.5 w-full bg-divider" />
      <form className="mt-6 flex flex-col items-end gap-5">
        <div className="flex w-full gap-3">
          <Avatar />
          <textarea
            name="comment"
            disabled
            aria-label={t('commentPlaceholder')}
            placeholder={t('commentPlaceholder')}
            className="h-[81px] min-w-0 flex-1 resize-none border border-foreground bg-transparent p-3 font-serif text-[15px] leading-[1.14] text-foreground placeholder:italic placeholder:text-subtle disabled:cursor-not-allowed"
          />
        </div>
        <button
          type="submit"
          disabled
          className="h-11 w-24 border border-foreground bg-foreground font-sans text-[15px] text-background disabled:cursor-not-allowed disabled:opacity-60"
        >
          {t('submit')}
        </button>
      </form>
    </section>
  );
}
