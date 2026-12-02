import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Badge } from '../Badge/Badge';
import { Tooltip } from '../Tooltip/Tooltip';
import './ServerRail.css';

export interface ServerRailProps extends HTMLAttributes<HTMLElement> {
  /** Accessible label for the navigation landmark. */
  label?: string;
  children?: ReactNode;
}

/** Vertical strip of server icons on the far left. */
export const ServerRail = forwardRef<HTMLElement, ServerRailProps>(function ServerRail(
  { label = 'Servers', className, children, ...rest },
  ref,
) {
  return (
    <nav ref={ref} aria-label={label} className={cx('fx-rail', className)} {...rest}>
      <div className="fx-rail__scroller">{children}</div>
    </nav>
  );
});

export interface ServerRailItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** Server name, shown in the tooltip and used for the initials fallback. */
  name: string;
  /** Icon image URL. */
  iconSrc?: string;
  /** Custom content instead of an image or initials (e.g. an icon for "Add server"). */
  icon?: ReactNode;
  /** The server currently open. Shows the tall pill and the rounded square shape. */
  selected?: boolean;
  /** Has unread messages. Shows a small pill on the left. */
  unread?: boolean;
  /** Unread mention count, shown as a red badge. */
  mentions?: number;
  /** "action" renders the green-on-hover style used for Add / Discover buttons. */
  variant?: 'server' | 'action' | 'home';
}

function serverInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word[0])
    .join('')
    .slice(0, 3);
}

export const ServerRailItem = forwardRef<HTMLButtonElement, ServerRailItemProps>(function ServerRailItem(
  { name, iconSrc, icon, selected = false, unread = false, mentions = 0, variant = 'server', className, ...rest },
  ref,
) {
  return (
    <div
      className={cx(
        'fx-rail__item',
        `fx-rail__item--${variant}`,
        selected && 'fx-rail__item--selected',
        unread && !selected && 'fx-rail__item--unread',
      )}
    >
      <span className="fx-rail__pill" aria-hidden="true" />
      <Tooltip content={name} placement="right" delay={0} size="lg">
        <button
          ref={ref}
          type="button"
          aria-label={mentions > 0 ? `${name}, ${mentions} mentions` : name}
          aria-current={selected ? 'page' : undefined}
          className={cx('fx-rail__button', 'fx-focusable', className)}
          {...rest}
        >
          {icon ?? (iconSrc ? <img src={iconSrc} alt="" className="fx-rail__img" /> : <span className="fx-rail__initials">{serverInitials(name)}</span>)}
        </button>
      </Tooltip>
      {mentions > 0 ? <Badge className="fx-rail__badge" count={mentions} /> : null}
    </div>
  );
});

export function ServerRailSeparator() {
  return <div role="separator" className="fx-rail__separator" />;
}
