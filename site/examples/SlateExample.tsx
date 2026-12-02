import { Button, StatusSlate } from '@xcrafttm/fluxer-ui';

export default function SlateExample() {
  return (
    <StatusSlate
      title="No messages yet"
      description="This channel is quiet. Send the first message and get the conversation going."
      actions={
        <>
          <Button>Say hi</Button>
          <Button variant="secondary">Invite friends</Button>
        </>
      }
    />
  );
}
