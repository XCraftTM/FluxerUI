import { FluxerMessage, type FluxerMessageData } from '@xcrafttm/fluxer-ui';

// A message object straight from the Fluxer API.
const message: FluxerMessageData = {
  id: '1',
  author: { id: '1001', username: 'astrid', global_name: 'Astrid', avatar_color: 0x8b5cf6 },
  timestamp: new Date().toISOString(),
  content: [
    'Hey <@1002>! Check **bold**, *italic*, ||spoilers|| and `code`.',
    '> [!TIP]',
    '> Click my name or the mention to open a profile card.',
    `Meeting <t:${Math.floor(Date.now() / 1000) + 3600}:R>`,
  ].join('\n'),
  mentions: [{ id: '1002', username: 'viktor', global_name: 'Viktor' }],
  reactions: [{ emoji: { name: '🎉' }, count: 4, me: true }],
  embeds: [
    {
      title: 'FluxerUI',
      url: 'https://github.com/XCraftTM/FluxerUI',
      color: 0x4641d9,
      description: 'A React UI kit inspired by Fluxer.',
      fields: [
        { name: 'Themes', value: '3', inline: true },
        { name: 'License', value: 'MIT', inline: true },
      ],
    },
  ],
};

export default function FormatterBasic() {
  return <FluxerMessage message={message} />;
}
