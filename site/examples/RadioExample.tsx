import { useState } from 'react';
import { RadioGroup } from '@xcrafttm/fluxer-ui';

export default function RadioExample() {
  const [plan, setPlan] = useState('free');
  return (
    <div style={{ maxWidth: 420 }}>
      <RadioGroup
        label="Plan"
        variant="cards"
        value={plan}
        onValueChange={setPlan}
        options={[
          { value: 'free', label: 'Free', description: 'For small groups' },
          { value: 'plus', label: 'Plus', description: 'Bigger uploads and HD streaming' },
          { value: 'team', label: 'Team', description: 'Coming soon', disabled: true },
        ]}
      />
    </div>
  );
}
