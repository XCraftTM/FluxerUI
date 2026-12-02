import {
  forwardRef,
  useId,
  useState,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { ChevronDownIcon, HashIcon, LockIcon, MegaphoneIcon, SpeakerIcon } from '../../icons/Icon';
import { cx } from '../../utils/cx';
import { Badge } from '../Badge/Badge';
import './ChannelSidebar.css';

export interface ChannelSidebarProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Server or section name shown at the top. */
  title?: ReactNode;
  /** Makes the title a button (e.g. to open a server menu) and shows a chevron. */
  onTitleClick?: () => void;
  /** Optional banner image shown above the channel list. */
  bannerSrc?: string;
  /** Content above the channel list but below the header (e.g. a search box). */
  top?: ReactNode;
  /** Pinned to the bottom, usually a <UserPanel>. */
  footer?: ReactNode;
  children?: ReactNode;
}

/** The second column: server header, scrollable channel list and user panel. */
export const ChannelSidebar = forwardRef<HTMLElement, ChannelSidebarProps>(function ChannelSidebar(
  { title, onTitleClick, bannerSrc, top, footer, className, children, ...rest },
  ref,
) {
  return (
    <nav ref={ref} aria-label={typeof title === 'string' ? `${title} channels` : 'Channels'} className={cx('fx-sidebar', className)} {...rest}>
      {title ? (
        <header className={cx('fx-sidebar__header', bannerSrc && 'fx-sidebar__header--banner')} style={bannerSrc ? { backgroundImage: `url(${bannerSrc})` } : undefined}>
          {onTitleClick ? (
            <button type="button" className="fx-sidebar__title fx-sidebar__title--button fx-focusable" onClick={onTitleClick}>
              <span className="fx-sidebar__title-text">{title}</span>
              <ChevronDownIcon size={18} />
            </button>
          ) : (
            <h2 className="fx-sidebar__title">
              <span className="fx-sidebar__title-text">{title}</span>
            </h2>
          )}
        </header>
      ) : null}
      {top ? <div className="fx-sidebar__top">{top}</div> : null}
      <div className="fx-sidebar__list fx-scroll">{children}</div>
      {footer ? <div className="fx-sidebar__footer">{footer}</div> : null}
    </nav>
  );
});

export interface ChannelCategoryProps {
  name: ReactNode;
  /** Controlled collapsed state. */
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** Button(s) on the right of the category title, e.g. a "+" IconButton. */
  actions?: ReactNode;
  children?: ReactNode;
}

/**
 * A collapsible group of channels. When collapsed, selected and unread
 * channels stay visible, so nothing important is hidden.
 */
export function ChannelCategory({ name, collapsed, defaultCollapsed = false, onCollapsedChange, actions, children }: ChannelCategoryProps) {
  const [inner, setInner] = useState(defaultCollapsed);
  const isCollapsed = collapsed ?? inner;
  const listId = useId();
  const toggle = () => {
    if (collapsed === undefined) setInner(!isCollapsed);
    onCollapsedChange?.(!isCollapsed);
  };
  return (
    <div className={cx('fx-category', isCollapsed && 'fx-category--collapsed')}>
      <div className="fx-category__header">
        <button type="button" className="fx-category__toggle fx-focusable" aria-expanded={!isCollapsed} aria-controls={listId} onClick={toggle}>
          <ChevronDownIcon className="fx-category__chevron" size={12} strokeWidth={3} />
          <span className="fx-category__name">{name}</span>
        </button>
        {actions ? <div className="fx-category__actions">{actions}</div> : null}
      </div>
      <ul className="fx-category__list" id={listId} role="list">
        {children}
      </ul>
    </div>
  );
}

export type ChannelType = 'text' | 'voice' | 'announcement';

const channelIcons: Record<ChannelType, ReactNode> = {
  text: <HashIcon />,
  voice: <SpeakerIcon />,
  announcement: <MegaphoneIcon />,
};

type ChannelItemBase = {
  name: ReactNode;
  type?: ChannelType;
  /** Replace the type icon. */
  icon?: ReactNode;
  selected?: boolean;
  unread?: boolean;
  mentions?: number;
  /** Dimmed (muted channel). */
  muted?: boolean;
  /** Show a small lock on the icon (private channel). */
  locked?: boolean;
  /** Buttons revealed on hover / selection (e.g. invite, settings). */
  actions?: ReactNode;
  /** Nested content shown under the channel, e.g. voice participants. */
  children?: ReactNode;
};

export type ChannelItemProps = ChannelItemBase &
  (
    | ({ href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children' | 'type'>)
    | ({ href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'type'>)
  );

/** One channel row. Renders a link when `href` is given, otherwise a button. */
export function ChannelItem(props: ChannelItemProps) {
  const { name, type = 'text', icon, selected, unread, mentions = 0, muted, locked, actions, children, className, ...rest } = props;
  const rowClass = cx(
    'fx-channel',
    selected && 'fx-channel--selected',
    unread && !selected && 'fx-channel--unread',
    muted && 'fx-channel--muted',
    className,
  );
  const inner = (
    <>
      <span className="fx-channel__icon">
        {icon ?? channelIcons[type]}
        {locked ? <LockIcon className="fx-channel__lock" size={10} strokeWidth={3} /> : null}
      </span>
      <span className="fx-channel__name">{name}</span>
    </>
  );
  return (
    <li className="fx-channel__wrapper">
      <div className={rowClass}>
        <span className="fx-channel__unread-pill" aria-hidden="true" />
        {'href' in rest && rest.href !== undefined ? (
          <a className="fx-channel__main fx-focusable" aria-current={selected ? 'page' : undefined} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
            {inner}
          </a>
        ) : (
          <button type="button" className="fx-channel__main fx-focusable" aria-current={selected ? 'page' : undefined} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
            {inner}
          </button>
        )}
        {actions ? <span className="fx-channel__actions">{actions}</span> : null}
        {mentions > 0 ? <Badge className="fx-channel__badge" count={mentions} /> : null}
      </div>
      {children ? <div className="fx-channel__children">{children}</div> : null}
    </li>
  );
}
