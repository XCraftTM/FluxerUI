import { useState } from 'react';
import { Button, Modal, Stack, Switch, TextInput } from '@xcrafttm/fluxer-ui';

export default function ModalExample() {
  const [open, setOpen] = useState(false);
  const [confirm, setConfirm] = useState(false);
  return (
    <Stack direction="row" gap={3}>
      <Button onClick={() => setOpen(true)}>Edit profile</Button>
      <Button variant="danger" onClick={() => setConfirm(true)}>
        Delete channel
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Edit profile"
        description="Visible to everyone in this server."
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Save</Button>
          </>
        }
      >
        <Stack gap={4}>
          <TextInput label="Nickname" defaultValue="Astrid" />
          <Switch label="Show my activity" defaultChecked />
        </Stack>
      </Modal>

      <Modal
        open={confirm}
        onClose={() => setConfirm(false)}
        size="sm"
        title="Delete #memes?"
        description="This cannot be undone."
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirm(false)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => setConfirm(false)}>
              Delete
            </Button>
          </>
        }
      />
    </Stack>
  );
}
