import { useState } from 'react';
import { Button, Checkbox, Slider, Stack, Switch, ThemeProvider } from '@xcrafttm/fluxer-ui';

const presets = ['#4641d9', '#e5487a', '#16a34a', '#f59e0b', '#0ea5e9'];

export default function AccentExample() {
  const [accent, setAccent] = useState('#e5487a');
  return (
    <Stack gap={4}>
      <Stack direction="row" gap={2}>
        {presets.map((color) => (
          <button
            key={color}
            aria-label={color}
            onClick={() => setAccent(color)}
            style={{ width: 28, height: 28, borderRadius: 8, border: color === accent ? '2px solid white' : 0, background: color, cursor: 'pointer' }}
          />
        ))}
      </Stack>
      {/* Everything inside uses the accent: buttons, switches, sliders, focus rings… */}
      <ThemeProvider theme="dark" accent={accent} style={{ padding: 16, borderRadius: 12 }}>
        <Stack gap={4}>
          <Stack direction="row" gap={3}>
            <Button>Primary</Button>
            <Button variant="link">Link</Button>
          </Stack>
          <Switch label="Notifications" defaultChecked />
          <Checkbox label="Remember me" defaultChecked />
          <Slider defaultValue={60} aria-label="Volume" />
        </Stack>
      </ThemeProvider>
    </Stack>
  );
}
