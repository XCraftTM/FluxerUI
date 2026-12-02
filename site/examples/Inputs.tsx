import { SearchIcon, Stack, TextArea, TextInput, UserIcon } from '@xcrafttm/fluxer-ui';

export default function Inputs() {
  return (
    <Stack gap={4} style={{ maxWidth: 420 }}>
      <TextInput label="Display name" placeholder="Enter your name" description="Shown to everyone." />
      <TextInput label="Search" placeholder="Search for anything…" leading={<SearchIcon />} />
      <TextInput label="Password" type="password" placeholder="Enter a secure password" />
      <TextInput label="Username" leading={<UserIcon />} defaultValue="taken" error="That username is taken." />
      <TextInput label="Disabled" defaultValue="Can't touch this" disabled />
      <TextArea label="About you" placeholder="Max 280 characters" maxLength={280} showCount rows={2} />
    </Stack>
  );
}
