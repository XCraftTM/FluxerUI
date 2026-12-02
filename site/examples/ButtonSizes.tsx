import { Button, SendIcon, Stack } from '@xcrafttm/fluxer-ui';

export default function ButtonSizes() {
  return (
    <Stack direction="row" gap={3} align="center" wrap>
      <Button size="xs">Extra small</Button>
      <Button size="sm">Small</Button>
      <Button size="md" rightIcon={<SendIcon />}>Medium</Button>
      <Button size="lg">Large</Button>
      <Button disabled>Disabled</Button>
    </Stack>
  );
}
