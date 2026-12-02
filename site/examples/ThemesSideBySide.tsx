import { Button, Card, Stack, ThemeProvider, type FxTheme } from '@xcrafttm/fluxer-ui';

export default function ThemesSideBySide() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(13rem, 1fr))', gap: 12 }}>
      {(['dark', 'coal', 'light'] as FxTheme[]).map((theme) => (
        <ThemeProvider key={theme} theme={theme} style={{ padding: 12, borderRadius: 12 }}>
          <Card title={theme} description="Same components, different theme." footer={<Button size="sm">Action</Button>}>
            <Stack direction="row" gap={2}>
              <Button size="xs" variant="secondary">
                Secondary
              </Button>
            </Stack>
          </Card>
        </ThemeProvider>
      ))}
    </div>
  );
}
