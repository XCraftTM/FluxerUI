import { useMemo, useState } from 'react';
import {
  Button,
  FluxerMessage,
  FormatterProvider,
  IconButton,
  MessageActions,
  MoreIcon,
  ReplyIcon,
  Select,
  SmileIcon,
  useToast,
  type FluxerMessageData,
  type FormatterOptions,
  type MessageActionHandler,
} from '@xcrafttm/fluxer-ui';

const now = Date.now();
const iso = (minutesAgo: number) => new Date(now - minutesAgo * 60_000).toISOString();
const unix = Math.floor(now / 1000);

const astrid = { id: '1001', username: 'astrid', global_name: 'Astrid', avatar_color: 0x8b5cf6 };
const viktor = { id: '1002', username: 'viktor', global_name: 'Viktor', avatar_color: 0x0ea5e9 };
const bot = { id: '2001', username: 'fluxbot', global_name: 'Flux Bot', bot: true, avatar_color: 0x4641d9 };
const you = { id: '9999', username: 'you', global_name: 'You', avatar_color: 0x16a34a };

const presets: Record<string, { label: string; data: FluxerMessageData | FluxerMessageData[] }> = {
  markdown: {
    label: 'Markdown showcase',
    data: {
      id: '1',
      author: astrid,
      timestamp: iso(12),
      content: [
        '# Release notes',
        'Everything here is **bold**, *italic*, __underlined__, ~~struck~~ or ||a spoiler||.',
        'Inline `code`, a [masked link](https://fluxer.app "Fluxer") and a bare one: https://example.com',
        '-# Subtext for small print',
        '',
        '## Lists',
        '- First item',
        '- Second item',
        '  - Nested item',
        '1. Numbered',
        '2. Also numbered',
        '',
        '> A quoted line',
        '> spanning two lines',
        '',
        '```ts',
        "const ui = 'FluxerUI';",
        'console.log(`Hello from ${ui}`);',
        '```',
        `Meeting <t:${unix + 3600}:R> · <t:${unix + 3600}:F>`,
      ].join('\n'),
      reactions: [
        { emoji: { name: '🔥' }, count: 5, me: true },
        { emoji: { name: '🎉' }, count: 2 },
      ],
    },
  },
  mentions: {
    label: 'Mentions & profiles',
    data: [
      {
        id: '2',
        author: viktor,
        timestamp: iso(8),
        content: 'Hey <@9999>, can you check <#500> with <@1001>? <@&700> please review too. @everyone',
        mentions: [you, astrid],
        member: { color: 0x0ea5e9 },
      },
      {
        id: '3',
        author: you,
        timestamp: iso(6),
        content: 'On it! Click on any name or mention to open the profile card.',
        message_reference: { message_id: '2' },
        referenced_message: { id: '2', author: viktor, content: 'Hey <@9999>, can you check <#500>?' },
        edited_timestamp: iso(5),
      },
    ],
  },
  embed: {
    label: 'Rich embed',
    data: {
      id: '4',
      author: bot,
      timestamp: iso(4),
      content: 'New update just dropped:',
      embeds: [
        {
          type: 'rich',
          title: 'FluxerUI v0.1.0',
          url: 'https://github.com/XCraftTM/FluxerUI',
          color: 0x4641d9,
          author: { name: 'FluxerUI Releases' },
          description: 'A React UI kit inspired by **Fluxer**.\n- Themes: dark, coal, light\n- One-line accent colours\n- Message formatter',
          fields: [
            { name: 'Components', value: '40+', inline: true },
            { name: 'Themes', value: '3', inline: true },
            { name: 'License', value: 'MIT', inline: true },
            { name: 'Install', value: '`npm i @xcrafttm/fluxer-ui`' },
          ],
          footer: { text: 'Released' },
          timestamp: iso(4),
        },
      ],
    },
  },
  buttons: {
    label: 'Buttons & actions',
    data: {
      id: '5',
      author: bot,
      timestamp: iso(3),
      content: '📊 **Poll:** Should game night move to Saturday?',
      components: [
        {
          type: 'action_row',
          components: [
            { type: 'button', style: 'success', label: 'Yes', emoji: '👍', custom_id: 'vote_yes' },
            { type: 'button', style: 'danger', label: 'No', emoji: '👎', custom_id: 'vote_no' },
            { type: 'button', style: 'secondary', label: 'Roll a dice', emoji: '🎲', custom_id: 'roll_dice' },
          ],
        },
        {
          type: 'action_row',
          components: [
            { type: 'button', style: 'primary', label: 'Slow action (2s)', custom_id: 'slow' },
            { type: 'button', style: 'link', label: 'Open Fluxer', url: 'https://fluxer.app' },
            { type: 'button', style: 'secondary', label: 'No handler', custom_id: 'unknown_action' },
            { type: 'button', style: 'secondary', label: 'Disabled', custom_id: 'vote_yes', disabled: true },
          ],
        },
      ],
    },
  },
  callouts: {
    label: 'Callouts',
    data: {
      id: '6',
      author: astrid,
      timestamp: iso(2),
      content: [
        '> [!NOTE]',
        '> Helpful information here',
        '',
        '> [!TIP]',
        '> Useful suggestion here',
        '',
        '> [!IMPORTANT]',
        '> Critical information here',
        '',
        '> [!WARNING]',
        '> Exercise caution here',
        '',
        '> [!CAUTION]',
        '> Potential risks here',
      ].join('\n'),
    },
  },
  attachments: {
    label: 'Attachments & jumbo emoji',
    data: [
      {
        id: '7',
        author: viktor,
        timestamp: iso(1),
        content: '🎉🚀',
      },
      {
        id: '8',
        author: viktor,
        timestamp: iso(1),
        content: 'Here are the files:',
        attachments: [
          { id: 'a1', filename: 'design-tokens.json', url: 'https://example.com/design-tokens.json', content_type: 'application/json', size: 18_432 },
          {
            id: 'a2',
            filename: 'preview.svg',
            url: `data:image/svg+xml;utf8,${encodeURIComponent(
              "<svg xmlns='http://www.w3.org/2000/svg' width='400' height='200'><defs><linearGradient id='g'><stop offset='0' stop-color='#4641d9'/><stop offset='1' stop-color='#a855f7'/></linearGradient></defs><rect width='400' height='200' rx='16' fill='url(#g)'/><text x='200' y='112' font-family='sans-serif' font-size='32' font-weight='700' fill='white' text-anchor='middle'>FluxerUI</text></svg>",
            )}`,
            content_type: 'image/svg+xml',
            width: 400,
            height: 200,
          },
          {
            id: 'a3',
            filename: 'second.svg',
            url: `data:image/svg+xml;utf8,${encodeURIComponent(
              "<svg xmlns='http://www.w3.org/2000/svg' width='300' height='200'><rect width='300' height='200' rx='16' fill='#16a34a'/><circle cx='150' cy='100' r='50' fill='white' opacity='.9'/></svg>",
            )}`,
            content_type: 'image/svg+xml',
            width: 300,
            height: 200,
          },
        ],
      },
    ],
  },
};

const users = Object.fromEntries([astrid, viktor, bot, you].map((u) => [u.id, u]));

export function FormatterPage() {
  const { toast } = useToast();
  const [preset, setPreset] = useState('markdown');
  const [json, setJson] = useState(() => JSON.stringify(presets.markdown.data, null, 2));
  const [log, setLog] = useState<string[]>([]);

  const parsed = useMemo(() => {
    try {
      const value = JSON.parse(json) as FluxerMessageData | FluxerMessageData[];
      return { messages: Array.isArray(value) ? value : [value], error: null as string | null };
    } catch (error) {
      return { messages: [], error: (error as Error).message };
    }
  }, [json]);

  const addLog = (line: string) => setLog((lines) => [`${new Date().toLocaleTimeString()}  ${line}`, ...lines].slice(0, 50));

  // Button handlers are plain functions in your code, looked up by custom_id.
  // The JSON only names them, it never contains code, so untrusted messages can't run anything.
  const actions: Record<string, MessageActionHandler> = {
    vote_yes: ({ message }) => {
      addLog(`vote_yes on message ${message.id}`);
      toast({ title: 'Voted yes 👍', tone: 'success' });
    },
    vote_no: () => {
      addLog('vote_no');
      toast({ title: 'Voted no 👎' });
    },
    roll_dice: () => {
      const roll = 1 + Math.floor(Math.random() * 6);
      addLog(`roll_dice → ${roll}`);
      toast({ title: `You rolled a ${roll} 🎲` });
    },
    slow: () =>
      new Promise<void>((resolve) =>
        setTimeout(() => {
          addLog('slow action finished');
          toast({ title: 'Done after 2 seconds', tone: 'success' });
          resolve();
        }, 2000),
      ),
  };
  const onAction: MessageActionHandler = ({ customId }) => {
    addLog(`no handler registered for "${customId}"`);
    toast({ title: `No handler for "${customId}"`, tone: 'warning' });
  };

  const options: FormatterOptions = useMemo(
    () => ({
      users,
      currentUserId: you.id,
      channels: { '500': { id: '500', name: 'design' } },
      roles: { '700': { id: '700', name: 'Reviewers', color: 0xf59e0b } },
      getProfile: (user) => ({
        status: user.id === astrid.id ? 'online' : user.id === viktor.id ? 'dnd' : 'idle',
        bio: user.bot ? 'I post release notes and run polls. Beep boop.' : `Hi, I am **${user.global_name}**!`,
        member_since: '2025-06-01',
        roles: user.bot ? [{ id: 'b', name: 'Bots', color: 0x4641d9 }] : [{ id: '700', name: 'Reviewers', color: 0xf59e0b }],
      }),
      onChannelClick: (channel) => toast({ title: `Open #${'name' in channel ? channel.name : channel.id}` }),
    }),
    [toast],
  );

  return (
    <div className="pg-fmt">
      <div className="pg-fmt__editor">
        <Select
          label="Example"
          value={preset}
          onValueChange={(value) => {
            setPreset(value);
            setJson(JSON.stringify(presets[value].data, null, 2));
          }}
          options={Object.entries(presets).map(([value, p]) => ({ value, label: p.label }))}
        />
        <label className="fx-field__label" htmlFor="pg-json">
          Message JSON (Fluxer API format, a single message or an array)
        </label>
        <textarea id="pg-json" className="pg-fmt__json fx-scroll" spellCheck={false} value={json} onChange={(e) => setJson(e.target.value)} />
        {parsed.error ? <p className="fx-field__error">JSON error: {parsed.error}</p> : null}
      </div>
      <div className="pg-fmt__preview">
        <div className="pg-fmt__preview-head">
          <strong>Preview</strong>
          <Button size="sm" variant="secondary" onClick={() => setLog([])}>
            Clear log
          </Button>
        </div>
        <div className="fx-scroll" style={{ flex: 1, paddingBottom: 24 }}>
          <FormatterProvider {...options}>
            {parsed.messages.map((message, index) => (
              <FluxerMessage
                key={message.id ?? index}
                message={message}
                actions={actions}
                onAction={onAction}
                continuation={index > 0 && parsed.messages[index - 1].author?.id === message.author?.id && !message.message_reference}
                onReactionClick={(reaction) => addLog(`reaction ${reaction.emoji.name} clicked`)}
                toolbar={
                  <MessageActions>
                    <IconButton size="sm" label="Add reaction" icon={<SmileIcon />} />
                    <IconButton size="sm" label="Reply" icon={<ReplyIcon />} />
                    <IconButton size="sm" label="More" icon={<MoreIcon />} />
                  </MessageActions>
                }
              />
            ))}
          </FormatterProvider>
        </div>
        <pre className="pg-fmt__log" aria-live="polite">
          {log.length ? log.join('\n') : 'Button clicks and actions are logged here.'}
        </pre>
      </div>
    </div>
  );
}
