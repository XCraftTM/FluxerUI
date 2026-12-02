import { Badge, Spinner, Stack, Tag } from '@xcrafttm/fluxer-ui';

export default function BadgesExample() {
  return (
    <Stack gap={3}>
      <Stack direction="row" gap={2} align="center" wrap>
        {[1, 12, 99, 150, 1200, 10400].map((n) => (
          <Badge key={n} count={n} />
        ))}
        <Badge count={5} size="sm" />
      </Stack>
      <Stack direction="row" gap={2} align="center" wrap>
        <Badge tone="brand">NEW</Badge>
        <Badge tone="neutral" count={12} />
        <Badge tone="success" count={3} pill />
        <Badge dot />
        <Tag>Bot</Tag>
        <Tag tone="success">Verified</Tag>
        <Tag tone="danger">Staff</Tag>
        <Spinner />
      </Stack>
    </Stack>
  );
}
