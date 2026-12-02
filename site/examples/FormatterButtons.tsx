import { FluxerMessage, useToast, type FluxerMessageData } from '@xcrafttm/fluxer-ui';

const poll: FluxerMessageData = {
  id: 'poll-1',
  author: { id: '2001', username: 'fluxbot', global_name: 'Flux Bot', bot: true },
  timestamp: new Date().toISOString(),
  content: '📊 **Poll:** Pizza or pasta?',
  components: [
    {
      type: 'action_row',
      components: [
        { type: 'button', style: 'success', label: 'Pizza', emoji: '🍕', custom_id: 'vote_pizza' },
        { type: 'button', style: 'primary', label: 'Pasta', emoji: '🍝', custom_id: 'vote_pasta' },
        { type: 'button', style: 'link', label: 'Recipe', url: 'https://example.com' },
      ],
    },
  ],
};

export default function FormatterButtons() {
  const { toast } = useToast();
  return (
    <FluxerMessage
      message={poll}
      // Your own functions, looked up by custom_id. The JSON never contains code.
      actions={{
        vote_pizza: () => {
          toast({ title: 'You voted pizza 🍕', tone: 'success' });
        },
        vote_pasta: () =>
          new Promise<void>((resolve) =>
            setTimeout(() => {
              toast({ title: 'You voted pasta 🍝', tone: 'success' });
              resolve(); // the button shows a spinner until the promise settles
            }, 1200),
          ),
      }}
    />
  );
}
