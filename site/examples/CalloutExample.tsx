import { Callout, Stack } from '@xcrafttm/fluxer-ui';

export default function CalloutExample() {
  return (
    <Stack gap={4}>
      <Callout type="note">Helpful information here</Callout>
      <Callout type="tip">Useful suggestion here</Callout>
      <Callout type="important">Critical information here</Callout>
      <Callout type="warning">Exercise caution here</Callout>
      <Callout type="caution">Potential risks here</Callout>
    </Stack>
  );
}
