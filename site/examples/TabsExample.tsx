import { Stack, Tabs } from '@xcrafttm/fluxer-ui';

export default function TabsExample() {
  const items = [
    { value: 'online', label: 'Online' },
    { value: 'all', label: 'All' },
    { value: 'pending', label: 'Pending', badge: 2 },
    { value: 'blocked', label: 'Blocked' },
  ];
  return (
    <Stack gap={5}>
      <Tabs items={items} variant="segmented" />
      <Tabs items={items} variant="pill" />
      <Tabs
        items={items}
        variant="underline"
        renderPanel={(value) => <p style={{ margin: 0, color: 'var(--fx-text-subtle)' }}>Showing “{value}” friends.</p>}
      />
    </Stack>
  );
}
