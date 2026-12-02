import { AvatarStack, GroupAvatar, Stack } from '@xcrafttm/fluxer-ui';

const people = [
  { name: 'Astrid', color: '#4641d9' },
  { name: 'Bo', color: '#eab308' },
  { name: 'Cleo', color: '#a855f7' },
  { name: 'Dan' },
  { name: 'Eve' },
];

export default function AvatarGroups() {
  return (
    <Stack direction="row" gap={6} align="center" wrap>
      <AvatarStack users={people} max={3} size={32} />
      <AvatarStack users={people} max={4} size={40} />
      <GroupAvatar users={people} size={40} />
      <GroupAvatar users={people} size={40} status="online" typing />
    </Stack>
  );
}
