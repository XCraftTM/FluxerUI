import { Accordion, Divider, Stack } from '@xcrafttm/fluxer-ui';

export default function LayoutHelpers() {
  return (
    <Stack gap={3}>
      <Stack direction="row" gap={3} align="center">
        <span>Left</span>
        <Divider orientation="vertical" spacing="none" style={{ height: 18 }} />
        <span>Middle</span>
        <Divider orientation="vertical" spacing="none" style={{ height: 18 }} />
        <span>Right</span>
      </Stack>
      <Divider label="Today" />
      <Accordion title="Advanced settings" description="Click the header to collapse." level={3}>
        Hidden content lives here.
      </Accordion>
    </Stack>
  );
}
