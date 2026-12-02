import { useRef, useState } from 'react';
import { cx } from '../utils/cx';
import { displayName, useFormatter } from './context';
import { ProfilePopover } from './ProfileCard';
import type { FluxerUser } from './types';

export interface UserMentionProps {
  userId: string;
  user?: FluxerUser;
}

/** "@name" pill for <@id> mentions. Opens the profile card when clicked. */
export function UserMention({ userId, user }: UserMentionProps) {
  const options = useFormatter();
  const resolved = user ?? options.users?.[userId];
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const self = options.currentUserId === userId;
  const clickable = Boolean(resolved) && options.profileCards !== false;

  return (
    <>
      <span
        ref={ref}
        className={cx('fx-md__mention', self && 'fx-md__mention--self')}
        role={clickable ? 'button' : undefined}
        tabIndex={clickable ? 0 : undefined}
        onClick={() => clickable && setOpen(true)}
        onKeyDown={(event) => {
          if (clickable && (event.key === 'Enter' || event.key === ' ')) {
            event.preventDefault();
            setOpen(true);
          }
        }}
      >
        @{resolved ? displayName(resolved) : 'unknown-user'}
      </span>
      {resolved ? <ProfilePopover user={resolved} open={open} onClose={() => setOpen(false)} anchorRef={ref} /> : null}
    </>
  );
}
