import { Avatar, Stack, Surface, type SurfaceLevel } from '@xcrafttm/fluxer-ui';

const levels: SurfaceLevel[] = ['base', 'sidebar', 'raised', 'elevated', 'floating', 'strong', 'tint', 'brand', 'success', 'danger'];

export default function SurfaceLevels() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(9.5rem, 1fr))', gap: 12 }}>
      {levels.map((level) => (
        <Surface key={level} level={level} padding="sm">
          <Stack direction="row" gap={2} align="center">
            <Avatar name={level} size={28} status="idle" />
            <strong>{level}</strong>
          </Stack>
        </Surface>
      ))}
    </div>
  );
}
