import { Button, Stack, useToast } from '@xcrafttm/fluxer-ui';

// useToast() needs a <ToastProvider> higher up (inside the ThemeProvider).
export default function ToastExample() {
  const { toast } = useToast();
  return (
    <Stack direction="row" gap={3} wrap>
      <Button variant="secondary" onClick={() => toast('Copied to clipboard')}>
        Info
      </Button>
      <Button variant="success" onClick={() => toast({ title: 'Saved!', tone: 'success' })}>
        Success
      </Button>
      <Button variant="secondary" onClick={() => toast({ title: 'Slow down', description: 'You are sending messages too fast.', tone: 'warning' })}>
        Warning
      </Button>
      <Button
        variant="danger"
        onClick={() =>
          toast({ title: 'Message deleted', tone: 'error', action: { label: 'Undo', onClick: () => toast({ title: 'Restored', tone: 'success' }) } })
        }
      >
        With undo
      </Button>
    </Stack>
  );
}
