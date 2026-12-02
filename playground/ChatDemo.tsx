import { useMemo, useState } from 'react';
import {
  AppShell,
  AtIcon,
  Avatar,
  BellIcon,
  Button,
  ChannelCategory,
  ChannelHeader,
  ChannelItem,
  ChannelSidebar,
  ChannelWelcome,
  CompassIcon,
  Composer,
  ComposerButton,
  ContextMenu,
  EditIcon,
  GearIcon,
  GifIcon,
  HashIcon,
  HeadphonesIcon,
  IconButton,
  MemberGroup,
  MemberItem,
  MemberList,
  Menu,
  MenuItem,
  MenuLabel,
  MenuSeparator,
  Message,
  MessageActions,
  MessageDivider,
  MessageList,
  MicIcon,
  MicOffIcon,
  Modal,
  MoreIcon,
  PinIcon,
  PlusIcon,
  ReplyIcon,
  SearchIcon,
  SendIcon,
  ServerRail,
  ServerRailItem,
  ServerRailSeparator,
  SmileIcon,
  Switch,
  SystemMessage,
  Tag,
  TextArea,
  TextInput,
  TypingIndicator,
  UserPanel,
  UsersIcon,
  useAppShell,
  type MessageReaction,
  type PresenceStatus,
} from '@xcrafttm/fluxer-ui';

interface ChatMessage {
  id: number;
  author: string;
  color?: string;
  bot?: boolean;
  time: string;
  text: string;
  reactions?: MessageReaction[];
  replyTo?: number;
  edited?: boolean;
  mention?: boolean;
}

const servers = [
  { id: 'fx', name: 'Fluxer Lounge', mentions: 3 },
  { id: 'dev', name: 'Dev Corner', unread: true },
  { id: 'gm', name: 'Game Night' },
  { id: 'ph', name: 'Photo Club', unread: true },
  { id: 'mu', name: 'Music Room' },
];

const channelGroups = [
  {
    name: 'Information',
    channels: [
      { id: 'welcome', name: 'welcome', type: 'announcement' as const },
      { id: 'rules', name: 'rules', type: 'text' as const, locked: true },
    ],
  },
  {
    name: 'Text channels',
    channels: [
      { id: 'general', name: 'general', type: 'text' as const },
      { id: 'design', name: 'design', type: 'text' as const, unread: true, mentions: 2 },
      { id: 'off-topic', name: 'off-topic', type: 'text' as const, unread: true },
      { id: 'memes', name: 'memes', type: 'text' as const, muted: true },
    ],
  },
  {
    name: 'Voice',
    channels: [
      { id: 'lounge', name: 'Lounge', type: 'voice' as const },
      { id: 'gaming', name: 'Gaming', type: 'voice' as const },
    ],
  },
];

const members: { name: string; status: PresenceStatus; color?: string; subtitle?: string; bot?: boolean; group: string }[] = [
  { name: 'Astrid', status: 'online', color: 'hsl(278 85% 72%)', subtitle: 'Building something cool', group: 'Moderators' },
  { name: 'Viktor', status: 'dnd', color: 'hsl(278 85% 72%)', subtitle: 'In a meeting', group: 'Moderators' },
  { name: 'Lina', status: 'online', group: 'Online' },
  { name: 'Oskar', status: 'idle', subtitle: 'Away for lunch', group: 'Online' },
  { name: 'Flux Bot', status: 'online', bot: true, subtitle: 'Watching 5 servers', group: 'Online' },
  { name: 'Maja', status: 'offline', group: 'Offline' },
  { name: 'Erik', status: 'offline', group: 'Offline' },
];

const initialMessages: ChatMessage[] = [
  { id: 1, author: 'Astrid', color: 'hsl(278 85% 72%)', time: 'Today at 09:12', text: 'Good morning everyone! ☀️ The new theme settings are live.' },
  { id: 2, author: 'Astrid', color: 'hsl(278 85% 72%)', time: '09:12', text: 'Let me know what you think about the coal theme, it is really dark.' },
  {
    id: 3,
    author: 'Lina',
    time: 'Today at 09:20',
    text: 'Love it. Coal looks great on my OLED phone.',
    reactions: [
      { emoji: '🔥', count: 4, me: true },
      { emoji: '💜', count: 2 },
    ],
  },
  { id: 4, author: 'Flux Bot', bot: true, time: 'Today at 09:21', text: 'Reminder: community game night starts Friday at 20:00 CET.' },
  { id: 5, author: 'Oskar', time: 'Today at 10:02', text: '@you could you take a look at the new channel icons when you have a minute?', mention: true },
  { id: 6, author: 'Viktor', color: 'hsl(278 85% 72%)', time: 'Today at 10:05', text: 'They look sharp. Shipping them this afternoon.', replyTo: 5, edited: true },
];

/** Rendered inside the AppShell, so it can read the shell's layout state. */
function HeaderActions({ membersVisible }: { membersVisible: boolean }) {
  const shell = useAppShell();
  const membersShown = shell?.asideInline ? membersVisible : Boolean(shell?.asideOpen);
  return (
    <>
      {!shell?.compact ? <IconButton label="Notification settings" icon={<BellIcon />} /> : null}
      <IconButton label="Pinned messages" icon={<PinIcon />} />
      <IconButton
        label={membersShown ? 'Hide member list' : 'Show member list'}
        icon={<UsersIcon />}
        active={membersShown}
        onClick={() => shell?.toggleAside()}
      />
      {!shell?.compact ? (
        <div style={{ width: 200 }}>
          <TextInput size="sm" placeholder="Search" aria-label="Search" trailing={<SearchIcon />} />
        </div>
      ) : null}
    </>
  );
}

function nowLabel() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export function ChatDemo() {
  const [server, setServer] = useState('fx');
  const [channel, setChannel] = useState('general');
  const [messages, setMessages] = useState(initialMessages);
  const [replyTo, setReplyTo] = useState<ChatMessage | null>(null);
  const [draft, setDraft] = useState('');
  const [muted, setMuted] = useState(false);
  const [deafened, setDeafened] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [membersVisible, setMembersVisible] = useState(true);
  const byId = useMemo(() => new Map(messages.map((m) => [m.id, m])), [messages]);

  const send = (text: string) => {
    setMessages((list) => [
      ...list,
      { id: Date.now(), author: 'You', color: 'hsl(198 92% 70%)', time: `Today at ${nowLabel()}`, text, replyTo: replyTo?.id },
    ]);
    setReplyTo(null);
    setDraft('');
  };

  const toggleReaction = (messageId: number, index: number) => {
    setMessages((list) =>
      list.map((m) => {
        if (m.id !== messageId || !m.reactions) return m;
        const reactions = m.reactions.map((r, i) => (i === index ? { ...r, me: !r.me, count: r.count + (r.me ? -1 : 1) } : r));
        return { ...m, reactions: reactions.filter((r) => r.count > 0) };
      }),
    );
  };

  const addReaction = (messageId: number, emoji: string) => {
    setMessages((list) =>
      list.map((m) => {
        if (m.id !== messageId) return m;
        const existing = m.reactions?.find((r) => r.emoji === emoji);
        if (existing) return m;
        return { ...m, reactions: [...(m.reactions ?? []), { emoji, count: 1, me: true }] };
      }),
    );
  };

  const deleteMessage = (id: number) => setMessages((list) => list.filter((m) => m.id !== id));

  const currentServer = servers.find((s) => s.id === server)!;

  return (
    <>
      <AppShell
        asideHidden={!membersVisible}
        onAsideToggle={() => setMembersVisible((v) => !v)}
        rail={
          <ServerRail>
            <ServerRailItem name="Direct Messages" variant="home" icon={<AtIcon />} />
            <ServerRailSeparator />
            {servers.map((s) => (
              <ServerRailItem
                key={s.id}
                name={s.name}
                selected={server === s.id}
                unread={s.unread}
                mentions={s.mentions}
                onClick={() => setServer(s.id)}
              />
            ))}
            <ServerRailItem name="Add a server" variant="action" icon={<PlusIcon />} />
            <ServerRailItem name="Discover" variant="action" icon={<CompassIcon />} />
          </ServerRail>
        }
        sidebar={
          <ChannelSidebar
            title={
              <Menu
                label="Server menu"
                trigger={
                  <span role="button" tabIndex={0} style={{ display: 'block', cursor: 'pointer' }}>
                    {currentServer.name}
                  </span>
                }
              >
                <MenuItem icon={<UsersIcon />}>Invite people</MenuItem>
                <MenuItem icon={<GearIcon />} onSelect={() => setSettingsOpen(true)}>
                  Server settings
                </MenuItem>
                <MenuItem icon={<PlusIcon />}>Create channel</MenuItem>
                <MenuSeparator />
                <MenuItem icon={<BellIcon />}>Notification settings</MenuItem>
                <MenuSeparator />
                <MenuItem danger>Leave server</MenuItem>
              </Menu>
            }
            footer={
              <UserPanel
                name="You"
                subtitle="@you"
                status="online"
                actions={
                  <>
                    <IconButton
                      label={muted ? 'Unmute' : 'Mute'}
                      icon={muted ? <MicOffIcon /> : <MicIcon />}
                      active={muted}
                      variant={muted ? 'danger' : 'ghost'}
                      onClick={() => setMuted((v) => !v)}
                    />
                    <IconButton
                      label={deafened ? 'Undeafen' : 'Deafen'}
                      icon={<HeadphonesIcon />}
                      active={deafened}
                      variant={deafened ? 'danger' : 'ghost'}
                      onClick={() => setDeafened((v) => !v)}
                    />
                    <IconButton label="User settings" icon={<GearIcon />} onClick={() => setSettingsOpen(true)} />
                  </>
                }
              />
            }
          >
            {channelGroups.map((group) => (
              <ChannelCategory
                key={group.name}
                name={group.name}
                actions={<IconButton size="sm" label={`Create channel in ${group.name}`} icon={<PlusIcon />} />}
              >
                {group.channels.map((c) => (
                  <ChannelItem
                    key={c.id}
                    name={c.name}
                    type={c.type}
                    locked={'locked' in c ? c.locked : undefined}
                    unread={'unread' in c ? c.unread : undefined}
                    mentions={'mentions' in c ? c.mentions : undefined}
                    muted={'muted' in c ? c.muted : undefined}
                    selected={channel === c.id}
                    onClick={() => setChannel(c.id)}
                    actions={<IconButton size="sm" label="Channel settings" icon={<GearIcon />} />}
                  >
                    {c.id === 'lounge' ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '4px 8px', fontSize: 14, color: 'var(--fx-text-subtle)' }}>
                        <Avatar name="Astrid" size={24} /> Astrid
                      </div>
                    ) : null}
                  </ChannelItem>
                ))}
              </ChannelCategory>
            ))}
          </ChannelSidebar>
        }
        header={
          <ChannelHeader
            title={channel}
            topic="General chat about everything. Be kind, have fun, and keep it friendly."
            asideButton={false}
            actions={<HeaderActions membersVisible={membersVisible} />}
          />
        }
        aside={
          <MemberList>
            {['Moderators', 'Online', 'Offline'].map((group) => {
              const list = members.filter((m) => m.group === group);
              return (
                <MemberGroup key={group} title={group} count={list.length}>
                  {list.map((m) => (
                    <MemberItem
                      key={m.name}
                      name={m.name}
                      status={m.status}
                      color={m.color}
                      subtitle={m.subtitle}
                      tags={m.bot ? <Tag>Bot</Tag> : undefined}
                    />
                  ))}
                </MemberGroup>
              );
            })}
          </MemberList>
        }
      >
        <MessageList
          header={
            <ChannelWelcome icon={<HashIcon />} title={`Welcome to #${channel}!`}>
              This is the start of the #{channel} channel.
            </ChannelWelcome>
          }
        >
          <MessageDivider>November 30, 2026</MessageDivider>
          <SystemMessage timestamp="Today at 08:58">
            <strong style={{ color: 'var(--fx-text-strong)' }}>Lina</strong> joined the server. Say hi!
          </SystemMessage>
          {messages.map((m, index) => {
            const prev = messages[index - 1];
            const continuation = Boolean(prev && prev.author === m.author && !m.replyTo);
            const reply = m.replyTo ? byId.get(m.replyTo) : undefined;
            return (
              <div key={m.id}>
                {index === 4 ? <MessageDivider variant="new">New</MessageDivider> : null}
                <ContextMenu
                  label="Message actions"
                  menu={
                    <>
                      <MenuLabel>Quick reactions</MenuLabel>
                      <MenuItem onSelect={() => addReaction(m.id, '👍')}>👍 Thumbs up</MenuItem>
                      <MenuItem onSelect={() => addReaction(m.id, '😂')}>😂 Laughing</MenuItem>
                      <MenuSeparator />
                      <MenuItem icon={<ReplyIcon />} onSelect={() => setReplyTo(m)}>
                        Reply
                      </MenuItem>
                      <MenuItem icon={<EditIcon />} disabled={m.author !== 'You'}>
                        Edit message
                      </MenuItem>
                      <MenuItem icon={<PinIcon />}>Pin message</MenuItem>
                      <MenuSeparator />
                      <MenuItem danger onSelect={() => deleteMessage(m.id)}>
                        Delete message
                      </MenuItem>
                    </>
                  }
                >
                  <Message
                    author={m.author}
                    authorColor={m.color}
                    authorTags={m.bot ? <Tag>Bot</Tag> : undefined}
                    timestamp={m.time}
                    shortTime={m.time.replace('Today at ', '')}
                    continuation={continuation}
                    highlighted={m.mention}
                    edited={m.edited}
                    replyTo={reply ? { author: reply.author, content: reply.text } : undefined}
                    reactions={m.reactions}
                    onReactionClick={(_, i) => toggleReaction(m.id, i)}
                    onAuthorClick={() => {}}
                    accessories={
                      m.id === 4 ? (
                        <div className="pg-attachment">
                          <strong>Game Night 🎲</strong>
                          <p>Friday 20:00 CET in the Gaming voice channel. Bring snacks.</p>
                        </div>
                      ) : undefined
                    }
                    actions={
                      <MessageActions>
                        <IconButton size="sm" label="Add reaction" icon={<SmileIcon />} onClick={() => addReaction(m.id, '👍')} />
                        <IconButton size="sm" label="Reply" icon={<ReplyIcon />} onClick={() => setReplyTo(m)} />
                        <IconButton size="sm" label="More" icon={<MoreIcon />} />
                      </MessageActions>
                    }
                  >
                    {m.text}
                  </Message>
                </ContextMenu>
              </div>
            );
          })}
        </MessageList>
        <Composer
          value={draft}
          onValueChange={setDraft}
          onSend={send}
          placeholder={`Message #${channel}`}
          replyingTo={replyTo?.author}
          onCancelReply={() => setReplyTo(null)}
          trailing={
            <>
              <ComposerButton label="Send a GIF" icon={<GifIcon />} />
              <ComposerButton label="Emoji" icon={<SmileIcon />} />
              <ComposerButton label="Send" icon={<SendIcon />} primary={draft.trim().length > 0} onClick={() => draft.trim() && send(draft.trim())} />
            </>
          }
          footer={<TypingIndicator users={['Oskar']} />}
        />
      </AppShell>

      <Modal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        title="Settings"
        description="These controls are for show in the playground."
        footer={
          <>
            <Button variant="ghost" onClick={() => setSettingsOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setSettingsOpen(false)}>Save changes</Button>
          </>
        }
      >
        <div className="pg-stack">
          <TextInput label="Display name" defaultValue="You" />
          <TextArea label="About me" placeholder="Tell people a bit about yourself" />
          <Switch label="Compact mode" description="Fit more messages on screen." />
          <Switch label="Show embeds" description="Preview links posted in chat." defaultChecked />
        </div>
      </Modal>
    </>
  );
}

