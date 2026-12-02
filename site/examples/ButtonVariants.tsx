import { Button, PlusIcon, Stack } from '@xcrafttm/fluxer-ui';

export default function ButtonVariants() {
  return (
    <Stack direction="row" gap={3} wrap>
      <Button leftIcon={<PlusIcon />}>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="success">Success</Button>
      <Button variant="danger">Danger</Button>
      <Button variant="danger-outline">Danger outline</Button>
      <Button variant="inverted">Inverted</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="link">Link</Button>
    </Stack>
  );
}
