import {
  AppShell,
  AtIcon,
  ChannelCategory,
  ChannelHeader,
  ChannelItem,
  ChannelSidebar,
  Composer,
  GearIcon,
  IconButton,
  MemberGroup,
  MemberItem,
  MemberList,
  Message,
  MessageList,
  ServerRail,
  ServerRailItem,
  ServerRailSeparator,
  Tag,
  UserPanel,
} from '@xcrafttm/fluxer-ui';

export default function ChatLayout() {
  return (
    // The shell fills its parent, so give the parent a height.
    <div style={{ height: 460, borderRadius: 12, overflow: 'hidden', border: '1px solid var(--fx-border)' }}>
      <AppShell
        rail={
          <ServerRail>
            <ServerRailItem name="Direct messages" variant="home" icon={<AtIcon />} />
            <ServerRailSeparator />
            <ServerRailItem name="Fluxer Lounge" selected mentions={2} />
            <ServerRailItem name="Dev Corner" unread />
          </ServerRail>
        }
        sidebar={
          <ChannelSidebar title="Fluxer Lounge" footer={<UserPanel name="You" subtitle="@you" actions={<IconButton label="Settings" icon={<GearIcon />} />} />}>
            <ChannelCategory name="Text channels">
              <ChannelItem name="general" selected />
              <ChannelItem name="design" unread mentions={2} />
            </ChannelCategory>
            <ChannelCategory name="Voice">
              <ChannelItem name="Lounge" type="voice" />
            </ChannelCategory>
          </ChannelSidebar>
        }
        header={<ChannelHeader title="general" topic="Say hi!" />}
        aside={
          <MemberList>
            <MemberGroup title="Online" count={2}>
              <MemberItem name="Astrid" status="online" />
              <MemberItem name="Flux Bot" status="online" tags={<Tag>Bot</Tag>} />
            </MemberGroup>
          </MemberList>
        }
      >
        <MessageList>
          <Message author="Astrid" timestamp="Today at 09:12">
            Welcome to FluxerUI!
          </Message>
          <Message author="Astrid" continuation shortTime="09:12">
            This whole layout is five components.
          </Message>
        </MessageList>
        <Composer placeholder="Message #general" onSend={(text) => alert(text)} />
      </AppShell>
    </div>
  );
}
