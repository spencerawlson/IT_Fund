import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

const PAD = { none: '', sm: 'p-4', md: 'p-5 sm:p-6', lg: 'p-6 sm:p-8' };

const LINKED = 'block transition-[border-color,background-color] hover:border-violet-700/20 hover:bg-violet-50/60';

/** Flat (AWS-style) link hover: a hairline that goes black, no violet wash. */
const FLAT_LINKED = 'block transition-[border-color,background-color] hover:border-slate-900';
/** Peach tile link hover: a slightly deeper peach. */
const PEACH_LINKED = 'block transition-[background-color] hover:bg-[#fbe9d2]';

/**
 * Glass panel. `level` 1 = card/nav, 2 = reading surface, 3 = menu/dialog.
 * Pass `to` (in-app) or `href` (external, new tab) to make the whole card a link; only then
 * does it react to hover.
 *
 * `variant="flat"` (AWS-style shell, 2026-12-07): white with a hairline
 * border, no glass, no rounding, no shadow — the landing's language. With
 * `tone="peach"` it is the landing's role-card tile (pale peach, no border).
 * The default glass variant is unchanged, so the game screens that use Card
 * keep their look.
 */
export function Card({ level = 1, padding = 'md', variant, tone, to, href, as: Tag = 'div', className, children, ...rest }) {
  const flat = variant === 'flat';
  const classes = cn(
    flat
      ? (tone === 'peach' ? 'bg-[#fdf0e4]' : 'border border-slate-200 bg-white')
      : `glass-${level} rounded-card`,
    PAD[padding],
    className,
  );
  const linked = flat ? (tone === 'peach' ? PEACH_LINKED : FLAT_LINKED) : LINKED;
  if (to) {
    return (
      <Link to={to} className={cn(classes, linked)} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cn(classes, linked)} {...rest}>
        {children}
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}

/** Title row for a card: heading, optional supporting text, optional trailing element (e.g. a badge). */
export function CardHeader({ title, description, eyebrow, trailing, as: Heading = 'h3' }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        {eyebrow && <p className="text-caption font-semibold uppercase tracking-wider text-ink-2">{eyebrow}</p>}
        <Heading className={cn('text-heading text-ink-1', eyebrow && 'mt-1')}>{title}</Heading>
        {description && <p className="mt-1 text-small text-ink-2">{description}</p>}
      </div>
      {trailing && <div className="shrink-0">{trailing}</div>}
    </div>
  );
}

/** Bottom row of a card, separated by a hairline. */
export function CardFooter({ className, children }) {
  return <div className={cn('mt-5 flex items-center justify-between gap-4 border-t border-black/[0.08] pt-4', className)}>{children}</div>;
}
