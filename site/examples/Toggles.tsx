import { useState } from 'react';
import { Checkbox, Stack, Switch } from '@xcrafttm/fluxer-ui';

export default function Toggles() {
  const [notify, setNotify] = useState(true);
  const [remember, setRemember] = useState(false);
  return (
    <Stack gap={4} style={{ maxWidth: 460 }}>
      <Switch label="Enable notifications" description="Ping me when someone mentions me" checked={notify} onCheckedChange={setNotify} />
      <Switch label="Disabled" disabled />
      <Checkbox label="Remember me" checked={remember} onCheckedChange={setRemember} />
      <Checkbox label="Some selected" indeterminate />
      <Checkbox label="Round style" round defaultChecked />
    </Stack>
  );
}
