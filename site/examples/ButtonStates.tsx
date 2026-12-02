import { useState } from 'react';
import { Button, GearIcon, HeartIcon, IconButton, MicOffIcon, MoreIcon, PlusIcon, Stack, TrashIcon } from '@xcrafttm/fluxer-ui';

export default function ButtonStates() {
  const [saving, setSaving] = useState(false);
  const save = () => {
    setSaving(true);
    setTimeout(() => setSaving(false), 1500);
  };
  return (
    <Stack gap={4}>
      <Stack direction="row" gap={3} wrap>
        <Button loading={saving} onClick={save}>
          Click to save
        </Button>
        <Button loading variant="secondary">
          Loading
        </Button>
      </Stack>
      {/* A Button with only an icon becomes square: give it an aria-label */}
      <Stack direction="row" gap={3} align="center" wrap>
        <Button aria-label="Settings" leftIcon={<GearIcon />} />
        <Button aria-label="Favourite" variant="secondary" leftIcon={<HeartIcon />} />
        <Button aria-label="Delete" variant="danger" leftIcon={<TrashIcon />} />
        <IconButton label="More" icon={<MoreIcon />} />
        <IconButton label="Muted" icon={<MicOffIcon />} active variant="danger" />
        <IconButton label="Add" icon={<PlusIcon />} variant="filled" />
      </Stack>
    </Stack>
  );
}
