import { FaComment, FaFacebookF, FaRegBookmark, FaWhatsapp, FaXTwitter } from 'react-icons/fa6';
import { FiLink } from 'react-icons/fi';

const icons: Record<string, React.ComponentType<{ className?: string }>> = {
  facebook: FaFacebookF,
  x: FaXTwitter,
  whatsapp: FaWhatsapp,
  link: FiLink,
  comments: FaComment,
  bookmark: FaRegBookmark,
};

export default function ShareBar({
  actions,
  size = 'responsive',
  className = '',
}: {
  actions: readonly string[];
  /** `fixed` keeps 44px touch targets and 20px icons at every breakpoint. */
  size?: 'responsive' | 'fixed';
  className?: string;
}) {
  const button = size === 'fixed' ? 'size-11' : 'size-11 md:size-4';
  const icon = size === 'fixed' ? 'size-5' : 'size-5 md:size-full';
  return (
    <div className={`flex items-center justify-end gap-3 ${className}`}>
      {actions.map((name) => {
        const Icon = icons[name];
        if (!Icon) return null;
        return (
          <button
            key={name}
            type="button"
            aria-label={name}
            className={`flex ${button} cursor-pointer items-center justify-center`}
          >
            <Icon className={icon} />
          </button>
        );
      })}
    </div>
  );
}
