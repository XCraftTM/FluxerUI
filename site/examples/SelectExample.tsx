import { useState } from 'react';
import { Select } from '@xcrafttm/fluxer-ui';

export default function SelectExample() {
  const [region, setRegion] = useState('eu');
  return (
    <div style={{ maxWidth: 320 }}>
      <Select
        label="Voice region"
        value={region}
        onValueChange={setRegion}
        options={[
          { value: 'eu', label: 'Europe', description: 'Frankfurt' },
          { value: 'us', label: 'United States', description: 'Ashburn' },
          { value: 'asia', label: 'Asia', description: 'Singapore' },
          { value: 'moon', label: 'The Moon', disabled: true },
        ]}
      />
    </div>
  );
}
