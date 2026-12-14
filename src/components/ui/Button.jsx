import { isAvailable } from '../../utils/links';

const base =
  'group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950';

const variants = {
  primary:
    'bg-gradient-to-r from-violet-500 to-violet-600 text-white shadow-[0_10px_30px_-10px_rgba(139,92,246,0.7)] hover:-translate-y-0.5 hover:from-violet-400 hover:to-violet-500 hover:shadow-[0_14px_36px_-10px_rgba(139,92,246,0.85)]',
  secondary:
    'border border-white/10 bg-white/[0.04] text-slate-100 backdrop-blur hover:-translate-y-0.5 hover:border-violet-400/50 hover:bg-violet-500/10',
  ghost: 'text-slate-300 hover:bg-white/5 hover:text-white',
};

const sizes = {
  md: '',
  sm: 'min-h-9 px-3.5 py-2 text-xs',
};

const disabledStyle =
  'cursor-not-allowed border border-dashed border-white/10 bg-transparent text-slate-500 shadow-none';

/**
 * One button for every case:
 * - href given and available  -> <a>
 * - onClick / type given        -> <button>
 * - href given but null / '#'  -> disabled button with an explanatory label
 */
export default function Button({
  href,
  onClick,
  type,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconRight: IconRight,
  external = false,
  download,
  disabled = false,
  disabledLabel,
  className = '',
  children,
  ...rest
}) {
  const wantsLink = href !== undefined;
  const isDisabled = disabled || (wantsLink && !isAvailable(href));
  const content = (
    <>
      {Icon && <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />}
      <span>{isDisabled && disabledLabel ? disabledLabel : children}</span>
      {IconRight && !isDisabled && (
        <IconRight aria-hidden="true" className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
      )}
    </>
  );

  if (isDisabled) {
    return (
      <button type="button" disabled className={`${base} ${sizes[size]} ${disabledStyle} ${className}`} {...rest}>
        {content}
      </button>
    );
  }

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (wantsLink) {
    const externalProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a href={href} download={download} className={classes} {...externalProps} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type={type ?? 'button'} onClick={onClick} className={classes} {...rest}>
      {content}
    </button>
  );
}
