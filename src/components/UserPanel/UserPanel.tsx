import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Avatar, type PresenceStatus } from '../Avatar/Avatar';
import './UserPanel.css';

export interface UserPanelProps extends HTMLAttributes<HTMLDivElement> {
  name: string;
  /** Second line, e.g. "@handle" or a custom status. */
  subtitle?: ReactNode;
  avatarSrc?: string | null;
  status?: PresenceStatus;
  /** Buttons on the right: mute, deafen, settings... */
  actions?: ReactNode;
  /** Called when the avatar/name area is clicked (e.g. to open a status menu). */
  onProfileClick?: () => void;
}

/** The current user's card at the bottom of the channel sidebar. */
export const UserPanel = forwardRef<HTMLDivElement, UserPanelProps>(function UserPanel(
  { name, subtitle, avatarSrc, status = 'online', actions, onProfileClick, className, ...rest },
  ref,
) {
  const profile = (
    <>
      <Avatar name={name} src={avatarSrc} size={32} status={status} />
      <span className="fx-user-panel__text">
        <span className="fx-user-panel__name">{name}</span>
        {subtitle ? <span className="fx-user-panel__subtitle">{subtitle}</span> : null}
      </span>
    </>
  );
  return (
    <div ref={ref} className={cx('fx-user-panel', className)} {...rest}>
      {onProfileClick ? (
        <button type="button" className="fx-user-panel__profile fx-user-panel__profile--button fx-focusable" onClick={onProfileClick}>
          {profile}
        </button>
      ) : (
        <div className="fx-user-panel__profile">{profile}</div>
      )}
      {actions ? <div className="fx-user-panel__actions">{actions}</div> : null}
    </div>
  );
});
