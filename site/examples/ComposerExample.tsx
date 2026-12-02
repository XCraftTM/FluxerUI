import { useState } from 'react';
import { Composer, ComposerButton, GifIcon, SendIcon, SmileIcon, TypingIndicator } from '@xcrafttm/fluxer-ui';

export default function ComposerExample() {
  const [draft, setDraft] = useState('');
  const [sent, setSent] = useState<string[]>([]);
  const send = (text: string) => {
    setSent((list) => [...list, text]);
    setDraft('');
  };
  return (
    <div>
      {sent.map((text, i) => (
        <p key={i} style={{ margin: '0 0 4px 16px' }}>
          → {text}
        </p>
      ))}
      <Composer
        value={draft}
        onValueChange={setDraft}
        onSend={send}
        placeholder="Message #general (Enter sends, Shift+Enter adds a line)"
        replyingTo={sent.length ? 'Astrid' : undefined}
        onCancelReply={() => setSent([])}
        trailing={
          <>
            <ComposerButton label="GIF" icon={<GifIcon />} />
            <ComposerButton label="Emoji" icon={<SmileIcon />} />
            <ComposerButton label="Send" icon={<SendIcon />} primary={draft.trim().length > 0} onClick={() => draft.trim() && send(draft.trim())} />
          </>
        }
        footer={<TypingIndicator users={['Oskar', 'Lina']} />}
      />
    </div>
  );
}
