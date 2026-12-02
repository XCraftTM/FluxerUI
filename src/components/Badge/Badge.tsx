import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './Badge.css';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Number to show. Values above `max` render as "max+". */
  count?: number;
  max?: number;
  /** Colour: "mention" (red, default), "brand", "neutral", "success", "warning". */
  tone?: 'mention' | 'brand' | 'neutral' | 'success' | 'warning';
  size?: 'sm' | 'md';
  /** Pill shape instead of the default rounded rectangle. */
  pill?: boolean;
  /** Render a small dot without text. */
  dot?: boolean;
  children?: ReactNode;
}

/** Pill-shaped counter for unread mentions, plus label and dot variants. */
/**
 * Formats a counter like the mention badges: 1-99 as-is, 100-999 as "99+",
 * thousands as "1K", "10K", millions as "1M".
 */
export function formatCount(count: number, max = 99): string {
  if (count >= 1_000_000) return `${Math.floor(count / 1_000_000)}M`;
  if (count >= 1_000) return `${Math.floor(count / 1_000)}K`;
  if (count > max) return `${max}+`;
  return String(count);
}

export function Badge({
  count,
  max = 99,
  tone = 'mention',
  size = 'md',
  pill = false,
  dot = false,
  className,
  children,
  ...rest
}: BadgeProps) {
  const content = dot ? null : children ?? (count != null ? formatCount(count, max) : null);
  return (
    <span
      className={cx('fx-badge', `fx-badge--${tone}`, `fx-badge--${size}`, pill && 'fx-badge--pill', dot && 'fx-badge--dot', className)}
      {...rest}
    >
      {content}
    </span>
  );
}

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  /** Small uppercase label, e.g. "BOT", "NEW", "STAFF". */
  children: ReactNode;
  tone?: 'brand' | 'neutral' | 'success' | 'danger' | 'warning';
}

/** Tiny uppercase label shown next to names (e.g. BOT or NEW). */
export function Tag({ tone = 'brand', className, children, ...rest }: TagProps) {
  return (
    <span className={cx('fx-tag', `fx-tag--${tone}`, className)} {...rest}>
      {children}
    </span>
  );
}
