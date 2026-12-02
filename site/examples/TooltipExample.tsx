import { Button, Stack, Tooltip } from '@xcrafttm/fluxer-ui';

export default function TooltipExample() {
  return (
    <Stack direction="row" gap={3} wrap>
      {(['top', 'right', 'bottom', 'left'] as const).map((placement) => (
        <Tooltip key={placement} content={`Tooltip on the ${placement}`} placement={placement}>
          <Button variant="secondary">{placement}</Button>
        </Tooltip>
      ))}
    </Stack>
  );
}
