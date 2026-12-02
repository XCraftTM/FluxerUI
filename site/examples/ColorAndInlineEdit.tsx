import { useState } from 'react';
import { ColorInput, InlineEdit, Stack } from '@xcrafttm/fluxer-ui';

export default function ColorAndInlineEdit() {
  const [color, setColor] = useState('#E5487A');
  const [name, setName] = useState('general');
  return (
    <Stack gap={5} style={{ maxWidth: 380 }}>
      <ColorInput label="Role colour" value={color} onValueChange={setColor} />
      <Stack direction="row" gap={3} align="center">
        <span style={{ color: 'var(--fx-text-subtle)' }}>Channel name:</span>
        <InlineEdit value={name} onSave={setName} aria-label="Channel name" />
      </Stack>
    </Stack>
  );
}
