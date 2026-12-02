import { useRef, useState } from 'react';
import { Button, ProfileCard, Popover } from '@xcrafttm/fluxer-ui';

export default function PopoverExample() {
  const [open, setOpen] = useState(false);
  const anchor = useRef<HTMLButtonElement>(null);
  return (
    <>
      <Button ref={anchor} variant="secondary" onClick={() => setOpen(true)}>
        Show profile
      </Button>
      <Popover open={open} onClose={() => setOpen(false)} anchorRef={anchor} placement="right" label="Profile">
        <ProfileCard
          user={{ id: '1', username: 'astrid', global_name: 'Astrid', avatar_color: 0x8b5cf6 }}
          profile={{
            status: 'online',
            pronouns: 'she/her',
            bio: 'Building **cool things** with FluxerUI 🚀',
            member_since: '2025-03-14',
            roles: [
              { id: 'r1', name: 'Moderator', color: 0xa855f7 },
              { id: 'r2', name: 'Designer', color: 0x0ea5e9 },
            ],
          }}
        />
      </Popover>
    </>
  );
}
