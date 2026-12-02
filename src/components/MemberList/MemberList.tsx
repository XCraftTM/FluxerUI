import { forwardRef, type ButtonHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Avatar, type PresenceStatus } from '../Avatar/Avatar';
import './MemberList.css';

export interface MemberListProps extends HTMLAttributes<HTMLElement> {
  label?: string;
  children?: ReactNode;
}

/** Right-hand column listing members, grouped by role or status. */
export const MemberList = forwardRef<HTMLElement, MemberListProps>(function MemberList(
  { label = 'Members', className, children, ...rest },
  ref,
) {
  return (
    <aside ref={ref} aria-label={label} className={cx('fx-members', 'fx-scroll', className)} {...rest}>
      {children}
    </aside>
  );
});

export interface MemberGroupProps {
  /** Group title, e.g. a role name or "Offline". */
  title: ReactNode;
  count?: number;
  children?: ReactNode;
}

export function MemberGroup({ title, count, children }: MemberGroupProps) {
  return (
    <section className="fx-member-group">
      <h3 className="fx-member-group__title">
        {title}
        {count != null ? ` — ${count}` : null}
      </h3>
      <ul className="fx-member-group__list" role="list">
        {children}
      </ul>
    </section>
  );
}

export interface MemberItemProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'name'> {
  name: string;
  avatarSrc?: string | null;
  status?: PresenceStatus;
  /** Second line, e.g. a custom status or activity. */
  subtitle?: ReactNode;
  /** Role colour for the name. */
  color?: string;
  /** Badges after the name (e.g. <Tag>BOT</Tag> or a crown icon). */
  tags?: ReactNode;
  selected?: boolean;
}

export function MemberItem({ name, avatarSrc, status, subtitle, color, tags, selected, className, ...rest }: MemberItemProps) {
  const offline = status === 'offline';
  return (
    <li className="fx-member__wrapper">
      <button
        type="button"
        className={cx('fx-member', 'fx-focusable', offline && 'fx-member--offline', selected && 'fx-member--selected', className)}
        {...rest}
      >
        <Avatar name={name} src={avatarSrc} size={32} status={status} />
        <span className="fx-member__text">
          <span className="fx-member__name-row">
            <span className="fx-member__name" style={color ? { color } : undefined}>
              {name}
            </span>
            {tags}
          </span>
          {subtitle ? <span className="fx-member__subtitle">{subtitle}</span> : null}
        </span>
      </button>
    </li>
  );
}
