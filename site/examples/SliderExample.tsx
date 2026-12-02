import { useState } from 'react';
import { Slider, Stack } from '@xcrafttm/fluxer-ui';

export default function SliderExample() {
  const [volume, setVolume] = useState(42);
  const [size, setSize] = useState(50);
  return (
    <Stack gap={5}>
      <Slider label="Volume" value={volume} onValueChange={setVolume} markers={[0, 25, 50, 75, 100]} />
      <Slider
        label="Chat font scale"
        description="Snaps to steps of 5."
        value={size}
        onValueChange={setSize}
        step={5}
        markers={[0, 50, 100]}
        markersBelow
      />
    </Stack>
  );
}
