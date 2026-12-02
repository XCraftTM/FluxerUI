import { Avatar, Stack } from '@xcrafttm/fluxer-ui';

export default function AvatarStatuses() {
  return (
    <Stack gap={4}>
      <Stack direction="row" gap={5} align="center" wrap>
        <Avatar name="Online" status="online" size={48} />
        <Avatar name="Idle" status="idle" size={48} />
        <Avatar name="Do not disturb" status="dnd" size={48} />
        <Avatar name="Invisible" status="invisible" size={48} />
        <Avatar name="Offline" status="offline" size={48} />
      </Stack>
      <Stack direction="row" gap={5} align="center" wrap>
        <Avatar name="Phone" status="online" mobile size={48} />
        <Avatar name="Typing" status="online" typing size={48} />
        <Avatar name="Big" status="online" size={80} />
        <Avatar name="Game Night" shape="squircle" size={48} />
        <Avatar name="Small" status="idle" size={24} />
      </Stack>
    </Stack>
  );
}
