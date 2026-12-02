import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { HashIcon, MenuIcon, UsersIcon } from '../../icons/Icon';
import { useAppShell } from '../AppShell/AppShell';
import { cx } from '../../utils/cx';
import './ChannelHeader.css';

export interface ChannelHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Channel name. */
  title: ReactNode;
  /** Icon before the title. Defaults to a hash. Pass null to hide. */
  icon?: ReactNode;
  /** Channel topic, truncated to one line. */
  topic?: ReactNode;
  /** Buttons on the right (IconButtons, a search input, ...). */
  actions?: ReactNode;
  /** Element before the icon. */
  leading?: ReactNode;
  /**
   * Show the menu button that opens the channel list on narrow layouts.
   * Defaults to true; it only appears when the AppShell is compact.
   */
  navButton?: boolean;
  /**
   * Show a members button when the AppShell's member list is a drawer
   * (narrower layouts). Defaults to true. Turn it off if you render your own.
   */
  asideButton?: boolean;
}

/** Top bar of the main column with channel name, topic and actions. */
export const ChannelHeader = forwardRef<HTMLElement, ChannelHeaderProps>(function ChannelHeader(
  { title, icon, topic, actions, leading, navButton = true, asideButton = true, className, ...rest },
  ref,
) {
  const shell = useAppShell();
  const resolvedIcon = icon === undefined ? <HashIcon /> : icon;
  const showNavButton = navButton && shell?.compact && shell.hasNav;
  const showAsideButton = asideButton && shell?.hasAside && !shell.asideInline;
  return (
    <header ref={ref} className={cx('fx-channel-header', className)} {...rest}>
      {showNavButton ? (
        <button
          type="button"
          className="fx-channel-header__nav-button fx-focusable"
          aria-label={shell.navOpen ? 'Close channel list' : 'Open channel list'}
          aria-expanded={shell.navOpen}
          onClick={shell.toggleNav}
        >
          <MenuIcon size={22} />
        </button>
      ) : null}
      {leading}
      {resolvedIcon ? <span className="fx-channel-header__icon">{resolvedIcon}</span> : null}
      <h1 className="fx-channel-header__title">{title}</h1>
      {topic ? (
        <>
          <span className="fx-channel-header__divider" aria-hidden="true" />
          <p className="fx-channel-header__topic" title={typeof topic === 'string' ? topic : undefined}>
            {topic}
          </p>
        </>
      ) : (
        <span className="fx-channel-header__spacer" />
      )}
      {actions || showAsideButton ? (
        <div className="fx-channel-header__actions">
          {actions}
          {showAsideButton ? (
            <button
              type="button"
              className={shell.asideOpen ? 'fx-channel-header__nav-button fx-channel-header__nav-button--active fx-focusable' : 'fx-channel-header__nav-button fx-focusable'}
              aria-label={shell.asideOpen ? 'Hide member list' : 'Show member list'}
              aria-expanded={shell.asideOpen}
              onClick={shell.toggleAside}
            >
              <UsersIcon size={20} />
            </button>
          ) : null}
        </div>
      ) : null}
    </header>
  );
});
