import { IconButton, Message, MessageActions, MessageDivider, MessageList, MoreIcon, ReplyIcon, SmileIcon, SystemMessage, Tag } from '@xcrafttm/fluxer-ui';

export default function Messages() {
  const toolbar = (
    <MessageActions>
      <IconButton size="sm" label="Add reaction" icon={<SmileIcon />} />
      <IconButton size="sm" label="Reply" icon={<ReplyIcon />} />
      <IconButton size="sm" label="More" icon={<MoreIcon />} />
    </MessageActions>
  );
  return (
    <MessageList stickToBottom={false} style={{ maxHeight: 420 }}>
      <MessageDivider>December 2, 2026</MessageDivider>
      <SystemMessage timestamp="Today at 08:58">Lina joined the server.</SystemMessage>
      <Message author="Astrid" authorColor="#c084fc" timestamp="Today at 09:12" actions={toolbar} reactions={[{ emoji: '🔥', count: 3, me: true }]}>
        The new theme settings are live!
      </Message>
      <Message author="Astrid" authorColor="#c084fc" continuation shortTime="09:12" actions={toolbar}>
        Hover a message to see its toolbar.
      </Message>
      <MessageDivider variant="new">New</MessageDivider>
      <Message author="Flux Bot" authorTags={<Tag>Bot</Tag>} timestamp="Today at 09:20" highlighted actions={toolbar}>
        @you this message mentions you, so it is highlighted.
      </Message>
      <Message author="Viktor" timestamp="Today at 09:21" replyTo={{ author: 'Astrid', content: 'The new theme settings are live!' }} edited actions={toolbar}>
        Love it.
      </Message>
    </MessageList>
  );
}
