import type { ReactNode, RefObject } from 'react';
import { Avatar } from '../components/Avatar/Avatar';
import { Tag } from '../components/Badge/Badge';
import { Popover } from '../components/Popover/Popover';
import { avatarUrl, cssColor, displayName, useFormatter } from './context';
import { Markdown } from './Markdown';
import type { FluxerProfile, FluxerUser } from './types';
import './ProfileCard.css';

export interface ProfileCardProps {
  user: FluxerUser;
  profile?: FluxerProfile;
  /** Extra content at the bottom, e.g. a "Send message" input or buttons. */
  footer?: ReactNode;
}

/** A user's profile: banner, avatar with status, names, bio and roles. */
export function ProfileCard({ user, profile, footer }: ProfileCardProps) {
  const options = useFormatter();
  const data = profile ?? options.getProfile?.(user);
  const name = displayName(user);
  const fallbackColor = cssColor(user.avatar_color);
  const bannerColor = cssColor(data?.banner_color) ?? fallbackColor ?? 'var(--fx-brand)';
  const memberSince = data?.member_since ? new Date(data.member_since) : null;

  return (
    <div className="fx-profile">
      <div
        className="fx-profile__banner"
        style={{ background: data?.banner_url ? `center / cover url(${JSON.stringify(data.banner_url)})` : bannerColor }}
      />
      <div className="fx-profile__avatar">
        <Avatar name={name} src={avatarUrl(user, options, 160)} color={fallbackColor} size={80} status={data?.status} />
      </div>
      <div className="fx-profile__body">
        <div className="fx-profile__names">
          <div className="fx-profile__display-name">
            {name}
            {user.bot ? <Tag>Bot</Tag> : null}
          </div>
          <div className="fx-profile__username">
            {user.username}
            {data?.pronouns ? <span className="fx-profile__pronouns"> · {data.pronouns}</span> : null}
          </div>
        </div>
        {data?.custom_status ? <div className="fx-profile__custom-status">{data.custom_status}</div> : null}
        {data?.bio ? (
          <section className="fx-profile__section">
            <h4 className="fx-profile__heading">About me</h4>
            <Markdown className="fx-profile__bio" jumbo={false}>
              {data.bio}
            </Markdown>
          </section>
        ) : null}
        {memberSince && !Number.isNaN(memberSince.getTime()) ? (
          <section className="fx-profile__section">
            <h4 className="fx-profile__heading">Member since</h4>
            <div className="fx-profile__text">{memberSince.toLocaleDateString(options.locale, { day: 'numeric', month: 'short', year: 'numeric' })}</div>
          </section>
        ) : null}
        {data?.roles?.length ? (
          <section className="fx-profile__section">
            <h4 className="fx-profile__heading">Roles</h4>
            <ul className="fx-profile__roles">
              {data.roles.map((role) => (
                <li key={role.id} className="fx-profile__role">
                  <span className="fx-profile__role-dot" style={{ background: cssColor(role.color) ?? 'var(--fx-text-faint)' }} />
                  {role.name}
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {footer ? <div className="fx-profile__footer">{footer}</div> : null}
      </div>
    </div>
  );
}

export interface ProfilePopoverProps extends ProfileCardProps {
  open: boolean;
  onClose: () => void;
  anchorRef: RefObject<HTMLElement | null>;
}

/** The profile card in a popover next to the clicked element. */
export function ProfilePopover({ open, onClose, anchorRef, ...card }: ProfilePopoverProps) {
  return (
    <Popover open={open} onClose={onClose} anchorRef={anchorRef} placement="right" align="start" label={`Profile of ${displayName(card.user)}`}>
      <ProfileCard {...card} />
    </Popover>
  );
}
