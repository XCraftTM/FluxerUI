# Components

All components are exported from `@xcrafttm/fluxer-ui` and must be rendered inside a `ThemeProvider`. Every component forwards extra HTML attributes (`className`, `style`, `aria-*`, event handlers) to its main element unless noted. Controlled inputs follow the same pattern: `value` + `onValueChange` (or `checked` + `onCheckedChange`), with a `defaultValue` for uncontrolled use.

Run `npm run dev` and open the **Design system** page to see every component in every state.

- [Layout](#layout): ThemeProvider, Surface, Card, Stack, Divider, Accordion
- [Buttons](#buttons): Button, IconButton
- [Form controls](#form-controls): TextInput, TextArea, Select, Switch, Checkbox, RadioGroup, Slider, ColorInput, InlineEdit
- [Overlays](#overlays): Tooltip, Menu, ContextMenu, Modal, Popover, Toasts
- [Indicators](#indicators): Avatar, StatusIndicator, AvatarStack, GroupAvatar, Badge, Tag, Spinner
- [Feedback](#feedback): Callout, StatusSlate
- [Navigation](#navigation): Tabs
- [Chat layout](#chat-layout): AppShell, ServerRail, ChannelSidebar, ChannelHeader, MessageList, Message, Composer, MemberList, UserPanel
- [Icons](#icons)

---

## Layout

### ThemeProvider

| Prop | Type | Default | |
| --- | --- | --- | --- |
| `theme` | `'dark' \| 'coal' \| 'light'` | `'dark'` | Colour theme |
| `accent` | `string` | — | Main accent colour, see [theming](theming.md#accent-colour) |
| `tokens` | `Record<string, string>` | — | Token overrides without the `--fx-` prefix |
| `fill` | `boolean` | `false` | `height: 100%`, for full-page layouts |

### Surface

A themed container.

```tsx
<Surface level="elevated" padding="md" radius="xl" bordered shadow="none" interactive={false} as="section">
  …
</Surface>
```

| Prop | Values |
| --- | --- |
| `level` | `base`, `sidebar`, `raised`, `elevated` (default), `input`, `floating`, `strong`, `tint`, `brand`, `success`, `warning`, `danger`, `transparent` |
| `padding` | `none`, `xs`, `sm`, `md` (default), `lg`, `xl` |
| `radius` | `none`, `sm`, `md`, `lg`, `xl` (default), `2xl`, `full` |
| `bordered` | `boolean`, default `true` |
| `shadow` | `none`, `sm`, `md`, `lg` |
| `interactive` | highlights on hover, for clickable cards |
| `as` | element to render, default `div` |

### Card

A `Surface` with slots. Accepts all Surface props.

```tsx
<Card
  title="Server boost"
  description="Unlock perks for everyone."
  headerAction={<IconButton label="More" icon={<MoreIcon />} />}
  media={<img src="/banner.png" alt="" />}
  footer={<Button>Boost</Button>}
>
  Body content
</Card>
```

### Stack

Flex layout with gaps from the spacing scale.

```tsx
<Stack direction="row" gap={3} align="center" justify="space-between" wrap>…</Stack>
```

`gap` is a step on the spacing scale: `1` = 0.25rem, `2` = 0.5rem, `3` = 0.75rem, `4` = 1rem, up to `12`.

### Divider

```tsx
<Divider />
<Divider label="Today" />
<Divider orientation="vertical" spacing="sm" />
```

### Accordion

A collapsible section with a large header (used by the design-system page).

```tsx
<Accordion title="Advanced" description="Optional settings" defaultOpen={false}>…</Accordion>
```

---

## Buttons

### Button

```tsx
<Button variant="primary" size="md" leftIcon={<PlusIcon />} loading={saving} fullWidth onClick={save}>
  Save
</Button>
```

| Prop | Values |
| --- | --- |
| `variant` | `primary` (default), `secondary`, `success`, `danger`, `danger-outline`, `ghost`, `inverted`, `link` |
| `size` | `xs`, `sm`, `md` (default), `lg` |
| `leftIcon` / `rightIcon` | any element. A button with only an icon (no children) becomes square, so give it an `aria-label`. |
| `loading` | shows animated dots and blocks clicks |
| `fullWidth` | stretch to the container |

`type` defaults to `"button"`; pass `type="submit"` in forms.

### IconButton

A light, borderless icon button for toolbars.

```tsx
<IconButton label="Mute" icon={<MicOffIcon />} active={muted} variant="danger" size="md" onClick={toggle} />
```

`label` is required (screen-reader label and native tooltip). `variant`: `ghost` (default), `filled`, `danger`. `size`: `sm`, `md`, `lg`. `active` renders `aria-pressed`.

---

## Form controls

All fields accept `label`, `description` (helper text), `error` (turns the field red and is announced), `required`, and `className` (on the wrapper).

### TextInput

```tsx
<TextInput label="Email" type="email" placeholder="name@example.com" leading={<SearchIcon />} trailing={<Button size="xs">Go</Button>} size="md" />
```

- `type="password"` adds a show/hide button automatically (turn off with `revealable={false}`).
- `size`: `sm`, `md`, `lg`. `inputClassName` styles the `<input>` itself.

### TextArea

```tsx
<TextArea label="About you" maxLength={280} showCount rows={2} maxRows={8} />
```

Grows with its content between `rows` and `maxRows` (set `autoResize={false}` to disable). `showCount` shows `12/280` in the label row.

### Select

A styled dropdown with keyboard navigation and type-ahead.

```tsx
<Select
  label="Region"
  value={region}
  onValueChange={setRegion}
  placeholder="Pick one"
  options={[
    { value: 'eu', label: 'Europe', description: 'Frankfurt' },
    { value: 'us', label: 'United States', icon: <CompassIcon /> },
    { value: 'old', label: 'Legacy', disabled: true },
  ]}
/>
```

### Switch

```tsx
<Switch label="Notifications" description="Ping me for mentions" checked={on} onCheckedChange={setOn} />
```

### Checkbox

```tsx
<Checkbox label="Remember me" checked={remember} onCheckedChange={setRemember} />
<Checkbox label="Some selected" indeterminate />
<Checkbox label="Round style" round />
```

### RadioGroup

```tsx
<RadioGroup
  label="Plan"
  value={plan}
  onValueChange={setPlan}
  variant="list"          // or "cards"
  orientation="vertical"  // or "horizontal"
  options={[
    { value: 'free', label: 'Free', description: 'For small groups' },
    { value: 'pro', label: 'Pro' },
  ]}
/>
```

Built on native radio inputs, so arrow keys work.

### Slider

```tsx
<Slider
  label="Volume"
  value={volume}
  onValueChange={setVolume}
  onValueCommit={save}   // when released
  min={0} max={100} step={5}
  markers={[0, 25, 50, 75, 100]}
  markersBelow
  format={(v) => `${v}%`}
/>
```

Drag, click the track, click a marker, or use the arrow, Page Up/Down, Home and End keys. A marker turns green when the value sits on it.

### ColorInput

A text field for any CSS colour with a swatch that opens the system colour picker.

```tsx
<ColorInput label="Accent colour" value={color} onValueChange={setColor} />
```

`toHexColor(input)` turns any CSS colour into `#RRGGBB` (or `null`).

### InlineEdit

Text that becomes an input on click. Enter saves, Escape cancels.

```tsx
<InlineEdit value={name} onSave={setName} aria-label="Channel name" />
```

---

## Overlays

All overlays render in a portal and keep the theme of the provider they came from.

### Tooltip

```tsx
<Tooltip content="Mute" placement="top" delay={300}>
  <IconButton label="Mute" icon={<MicIcon />} />
</Tooltip>
```

The child must be a single element that accepts a ref. `placement`: `top`, `right`, `bottom`, `left` (flips when there is no room). `size="lg"` makes bigger, bolder text.

### Menu

A dropdown menu opened by clicking its trigger. Arrow keys, Home/End, Enter, Escape and Tab are supported.

```tsx
<Menu trigger={<Button leftIcon={<MoreIcon />}>Options</Button>} placement="bottom" align="start">
  <MenuLabel>Message</MenuLabel>
  <MenuItem icon={<ReplyIcon />} shortcut="R" onSelect={reply}>Reply</MenuItem>
  <MenuItem disabled>Edit</MenuItem>
  <MenuSeparator />
  <MenuCheckboxItem checked={compact} onCheckedChange={setCompact}>Compact mode</MenuCheckboxItem>
  <MenuRadioGroup value={sort} onValueChange={setSort}>
    <MenuRadioItem value="new">Newest first</MenuRadioItem>
    <MenuRadioItem value="old">Oldest first</MenuRadioItem>
  </MenuRadioGroup>
  <MenuSlider label="Volume" value={volume} onValueChange={setVolume} />
  <SubMenu label="Copy">
    <MenuItem>Copy text</MenuItem>
    <MenuItem>Copy link</MenuItem>
  </SubMenu>
  <MenuItem danger icon={<TrashIcon />} onSelect={remove}>Delete</MenuItem>
</Menu>
```

- `MenuItem`: closes the menu after `onSelect` unless `keepOpen`.
- Checkbox items, radio items and sliders keep the menu open.
- `SubMenu` opens on hover, click or Arrow Right and closes with Arrow Left or Escape.
- Use `open` / `onOpenChange` to control it.

### ContextMenu

Same items, opened at the pointer on right-click:

```tsx
<ContextMenu menu={<><MenuItem>Copy</MenuItem><MenuItem danger>Delete</MenuItem></>}>
  <div>Right-click me</div>
</ContextMenu>
```

### Modal

```tsx
<Modal
  open={open}
  onClose={() => setOpen(false)}
  title="Delete channel"
  description="This cannot be undone."
  size="sm"                 // sm | md | lg
  footer={<><Button variant="secondary">Cancel</Button><Button variant="danger">Delete</Button></>}
>
  Optional body
</Modal>
```

Traps focus, closes on Escape and backdrop click (`closeOnBackdrop={false}` to disable), locks page scroll, and returns focus to where it was.

### Popover

A floating panel next to an element, for profile cards, pickers and the like:

```tsx
const ref = useRef<HTMLButtonElement>(null);
<Button ref={ref} onClick={() => setOpen(true)}>Open</Button>
<Popover open={open} onClose={() => setOpen(false)} anchorRef={ref} placement="bottom" label="Details">
  …
</Popover>
```

### Toasts

Wrap your app in `ToastProvider` (inside `ThemeProvider`), then call `useToast()`:

```tsx
<ThemeProvider>
  <ToastProvider position="bottom-center" limit={4}>
    <App />
  </ToastProvider>
</ThemeProvider>

const { toast, dismiss } = useToast();
toast('Saved');
toast({ title: 'Message deleted', tone: 'success', duration: 6000, action: { label: 'Undo', onClick: undo } });
```

`tone`: `info`, `success`, `warning`, `error`. `duration: 0` keeps it until dismissed. Hovering pauses the timer.

---

## Indicators

### Avatar

```tsx
<Avatar name="Astrid Lund" src={url} size={40} status="online" />
<Avatar name="Phone user" status="online" mobile />
<Avatar name="Typing" status="idle" typing />
<Avatar name="Game Night" shape="squircle" />
```

- Falls back to initials on a colour derived from the name (`color` overrides it) when there is no image or it fails to load. `fallback` replaces the initials.
- `status`: `online`, `idle`, `dnd`, `invisible`, `offline`. It is cut into the avatar with a mask, so it looks right on any background.
- `mobile` shows a phone (online only). `typing` shows an animated pill.

### StatusIndicator

The status badge on its own: `<StatusIndicator status="dnd" size={12} />` (also takes `mobile` and `typing`).

### AvatarStack and GroupAvatar

```tsx
<AvatarStack users={[{ name: 'A' }, { name: 'B', src: url }, { name: 'C' }, { name: 'D' }]} max={3} size={32} />
<GroupAvatar users={[{ name: 'A' }, { name: 'B' }]} size={40} status="online" typing />
```

### Badge and Tag

```tsx
<Badge count={3} />            // mention counter: 1-99, 99+, 1K, 10K, 1M
<Badge count={5} size="sm" />
<Badge tone="brand">NEW</Badge> // tones: mention, brand, neutral, success, warning
<Badge pill count={2} />
<Badge dot />
<Tag>Bot</Tag>                 // tones: brand, neutral, success, danger, warning
```

`formatCount(n)` gives you the badge formatting for your own use.

### Spinner

`<Spinner size="sm" | "md" | "lg" label="Loading" />`

---

## Feedback

### Callout

The coloured note blocks also produced by `> [!NOTE]` in messages:

```tsx
<Callout type="note">Helpful information</Callout>
// type: note | tip | important | warning | caution; `title` overrides the heading
```

### StatusSlate

A centred block for empty states and errors:

```tsx
<StatusSlate
  tone="neutral"          // neutral | danger | brand
  icon={<InfoIcon />}
  title="No messages yet"
  description="Send the first message!"
  actions={<Button>Say hi</Button>}
/>
```

---

## Navigation

### Tabs

```tsx
<Tabs
  variant="segmented"  // segmented | pill | underline
  value={tab}
  onValueChange={setTab}
  items={[
    { value: 'online', label: 'Online' },
    { value: 'pending', label: 'Pending', badge: 2 },
    { value: 'blocked', label: 'Blocked', disabled: true },
  ]}
  renderPanel={(value) => <Panel tab={value} />}  // optional
/>
```

Arrow keys move between tabs.

---

## Chat layout

### AppShell

The four-column chat layout. Give its parent a height (`ThemeProvider fill` inside a full-height page works).

```tsx
<AppShell rail={…} sidebar={…} header={…} aside={…} sidebarHidden={false} asideHidden={false}>
  <MessageList>…</MessageList>
  <Composer />
</AppShell>
```

The shell adapts to **its own width** (not the window), so it also works inside a smaller box:

| Shell width | Layout |
| --- | --- |
| 1100px and up | Rail, sidebar, main column and member list side by side |
| 768–1099px | The member list becomes a drawer from the right |
| under 768px | The rail and sidebar become a drawer from the left, the main column is full width, messages get denser spacing |

`ChannelHeader` automatically shows a menu button (opens the channel list) and a members button (opens the member list) when they are needed. Hide them with `navButton={false}` / `asideButton={false}` if you render your own. Picking a channel in the drawer closes it; Escape or a tap on the backdrop closes any drawer.

Read the layout state anywhere inside the shell with `useAppShell()`:

```tsx
function HeaderActions() {
  const shell = useAppShell(); // { compact, asideInline, navOpen, asideOpen, toggleNav, toggleAside, … }
  return shell?.compact ? <IconButton label="Search" icon={<SearchIcon />} /> : <SearchField />;
}
```

`onAsideToggle` is called by `toggleAside()` when the member list is inline, so you can flip `asideHidden`. Pass `compact` to force a layout.

### ServerRail

```tsx
<ServerRail>
  <ServerRailItem name="Home" variant="home" icon={<AtIcon />} />
  <ServerRailSeparator />
  <ServerRailItem name="Fluxer Lounge" iconSrc={icon} selected mentions={3} onClick={open} />
  <ServerRailItem name="Dev Corner" unread />
  <ServerRailItem name="Add a server" variant="action" icon={<PlusIcon />} />
</ServerRail>
```

The left pill shows unread (small), hover (medium) and selected (tall). Icons animate from circle to rounded square.

### ChannelSidebar, ChannelCategory, ChannelItem

```tsx
<ChannelSidebar title="Fluxer Lounge" onTitleClick={openServerMenu} bannerSrc={banner} footer={<UserPanel … />}>
  <ChannelCategory name="Text channels" actions={<IconButton size="sm" label="Create channel" icon={<PlusIcon />} />}>
    <ChannelItem name="general" selected />
    <ChannelItem name="design" unread mentions={2} />
    <ChannelItem name="news" type="announcement" href="/c/news" />
    <ChannelItem name="staff" locked muted />
    <ChannelItem name="Lounge" type="voice">{/* voice participants */}</ChannelItem>
  </ChannelCategory>
</ChannelSidebar>
```

`ChannelItem` renders a link when `href` is set, otherwise a button. `type`: `text`, `voice`, `announcement` (or pass `icon`). `actions` appear on hover. Collapsed categories still show the selected and unread channels.

### ChannelHeader

```tsx
<ChannelHeader title="general" topic="Be nice" icon={<HashIcon />} leading={menuButton} actions={<IconButton … />} />
```

### MessageList and Message

```tsx
<MessageList header={<ChannelWelcome icon={<HashIcon />} title="Welcome to #general!">This is the start.</ChannelWelcome>}>
  <MessageDivider>December 2, 2026</MessageDivider>
  <SystemMessage timestamp="Today at 08:58">Lina joined the server.</SystemMessage>
  <Message
    author="Astrid"
    avatarSrc={url}
    authorColor="#c084fc"
    authorTags={<Tag>Bot</Tag>}
    timestamp="Today at 09:12"
    replyTo={{ author: 'Viktor', content: 'Original message' }}
    reactions={[{ emoji: '🔥', count: 4, me: true }]}
    onReactionClick={toggle}
    actions={<MessageActions><IconButton size="sm" label="Reply" icon={<ReplyIcon />} /></MessageActions>}
    accessories={<img src={attachment} />}
    highlighted   // mentions you
    edited
  >
    Message text
  </Message>
  <Message author="Astrid" continuation shortTime="09:12">A follow-up</Message>
  <MessageDivider variant="new">New</MessageDivider>
</MessageList>
```

`MessageList` stays pinned to the newest message while you are at the bottom (`stickToBottom`). For data from the Fluxer API, use [`FluxerMessage`](formatter.md) instead of building messages by hand.

### Composer

```tsx
<Composer
  value={draft}
  onValueChange={setDraft}
  onSend={(text) => send(text)}       // Enter sends, Shift+Enter adds a line
  placeholder="Message #general"
  replyingTo="Astrid"
  onCancelReply={() => setReply(null)}
  trailing={<><ComposerButton label="Emoji" icon={<SmileIcon />} /><ComposerButton label="Send" icon={<SendIcon />} primary /></>}
  footer={<TypingIndicator users={['Oskar']} />}
/>
```

The leading "+" button can be replaced with `leading`, hidden with `leading={null}`, or handled with `onLeadingClick`.

### MemberList

```tsx
<MemberList>
  <MemberGroup title="Online" count={2}>
    <MemberItem name="Astrid" status="online" color="#c084fc" subtitle="Building stuff" tags={<Tag>Bot</Tag>} />
  </MemberGroup>
</MemberList>
```

### UserPanel

```tsx
<UserPanel name="You" subtitle="@you" status="online" onProfileClick={openStatus} actions={<IconButton label="Settings" icon={<GearIcon />} />} />
```

---

## Icons

About 50 stroke icons drawn for FluxerUI, all taking `size` (default 20), `title` (accessible label) and any SVG props:

`AtIcon`, `AlertCircleIcon`, `BellIcon`, `BookIcon`, `BookmarkIcon`, `CalendarIcon`, `CheckIcon`, `ChevronDownIcon`, `ChevronRightIcon`, `CloseIcon`, `CompassIcon`, `CopyIcon`, `CrownIcon`, `DownloadIcon`, `EditIcon`, `ExternalLinkIcon`, `EyeIcon`, `EyeOffIcon`, `FileIcon`, `GearIcon`, `GifIcon`, `GridIcon`, `HashIcon`, `HeadphonesIcon`, `HeartIcon`, `InfoIcon`, `LightbulbIcon`, `LinkIcon`, `LockIcon`, `MegaphoneIcon`, `MenuIcon`, `MicIcon`, `MicOffIcon`, `MoreIcon`, `PinIcon`, `PipetteIcon`, `PlayIcon`, `PlusCircleIcon`, `PlusIcon`, `ReplyIcon`, `SearchIcon`, `SendIcon`, `ShareIcon`, `SmileIcon`, `SpeakerIcon`, `TrashIcon`, `UserIcon`, `UsersIcon`, `WarningIcon`.

```tsx
<HashIcon size={16} />
<BellIcon title="Notifications" />
```

Any other icon set (e.g. Lucide, Phosphor) works too: pass the element wherever an `icon` prop is accepted.
