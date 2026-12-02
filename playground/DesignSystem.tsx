import { useState } from 'react';
import {
  Accordion,
  Avatar,
  AvatarStack,
  Badge,
  BookmarkIcon,
  Button,
  Callout,
  Card,
  ChannelItem,
  Checkbox,
  ColorInput,
  ContextMenu,
  CopyIcon,
  Divider,
  GearIcon,
  GroupAvatar,
  HeartIcon,
  IconButton,
  InlineEdit,
  LinkIcon,
  MemberItem,
  Menu,
  MenuCheckboxItem,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSlider,
  Message,
  MicIcon,
  Modal,
  MoreIcon,
  PlayIcon,
  PlusIcon,
  ProfilePopover,
  RadioGroup,
  SearchIcon,
  Select,
  SendIcon,
  ShareIcon,
  Slider,
  Spinner,
  Stack,
  StatusIndicator,
  StatusSlate,
  SubMenu,
  Surface,
  Switch,
  Tag,
  TextArea,
  TextInput,
  Tooltip,
  TrashIcon,
  UserIcon,
  UserPanel,
  CheckIcon,
  HeadphonesIcon,
  useToast,
  type PresenceStatus,
  type SurfaceLevel,
} from '@xcrafttm/fluxer-ui';
import { useRef } from 'react';

const statuses: PresenceStatus[] = ['online', 'idle', 'dnd', 'invisible', 'offline'];
const statusLabel: Record<PresenceStatus, string> = {
  online: 'Online',
  idle: 'Idle',
  dnd: 'Do not disturb',
  invisible: 'Invisible',
  offline: 'Offline',
};
const sizes = [16, 24, 32, 36, 40, 48, 80];
const accentPresets = ['#4641d9', '#e5487a', '#16a34a', '#f59e0b', '#0ea5e9', '#a855f7', '#ef4444', '#14b8a6'];

interface DesignSystemProps {
  accent: string;
  defaultAccent: string;
  onAccentChange: (accent: string) => void;
}

export function DesignSystem({ accent, defaultAccent, onAccentChange }: DesignSystemProps) {
  return (
    <div className="pg-ds">
      <div className="pg-ds__inner">
        <h1 className="pg-ds__title">Design system</h1>
        <p className="pg-ds__lead">Every FluxerUI component in all of its states. Switch theme and accent colour in the toolbar to see everything update.</p>
        <ThemeSection accent={accent} defaultAccent={defaultAccent} onAccentChange={onAccentChange} />
        <LayoutSection />
        <ButtonsSection />
        <InputsSection />
        <SelectionsSection />
        <OverlaysSection />
        <IndicatorsSection />
        <SlateSection />
        <CalloutsSection />
        <ChatSection />
      </div>
    </div>
  );
}

/* ---------------- Theme ---------------- */

function ThemeSection({ accent, defaultAccent, onAccentChange }: DesignSystemProps) {
  const tokens = [
    'bg-base',
    'bg-sidebar',
    'bg-sidebar-raised',
    'bg-elevated',
    'bg-input',
    'bg-floating',
    'bg-strong',
    'brand',
    'brand-secondary',
    'brand-light',
    'brand-tint',
    'text-strong',
    'text-normal',
    'text-subtle',
    'text-faint',
    'text-link',
    'status-online',
    'status-idle',
    'status-dnd',
    'status-offline',
    'success',
    'danger',
    'warning',
    'border',
  ];
  return (
    <Accordion title="Theme & accent colour">
      <h3 className="pg-sub">Accent colour</h3>
      <p className="pg-note">
        One colour drives every brand-coloured element. Pass <code>accent</code> to <code>ThemeProvider</code>, or set <code>--fx-brand</code> in CSS.
      </p>
      <div className="pg-two">
        <ColorInput label="Accent" value={accent} onValueChange={onAccentChange} />
        <div className="fx-field">
          <span className="fx-field__label">Presets</span>
          <Stack direction="row" gap={2} wrap>
            {accentPresets.map((preset) => (
              <Tooltip key={preset} content={preset}>
                <button
                  type="button"
                  aria-label={`Use accent ${preset}`}
                  onClick={() => onAccentChange(preset)}
                  className="fx-focusable"
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 8,
                    border: preset === accent ? '2px solid var(--fx-text-strong)' : '1px solid var(--fx-border)',
                    background: preset,
                    cursor: 'pointer',
                  }}
                />
              </Tooltip>
            ))}
            <Button size="sm" variant="secondary" onClick={() => onAccentChange(defaultAccent)}>
              Reset
            </Button>
          </Stack>
        </div>
      </div>
      <pre className="pg-code">{`<ThemeProvider theme="dark" accent="${accent}">
  <App />
</ThemeProvider>`}</pre>

      <h3 className="pg-sub">Colour tokens</h3>
      <p className="pg-note">The current theme's values. Override any of them with the <code>tokens</code> prop or in CSS.</p>
      <div className="pg-two">
        {tokens.map((token) => (
          <div key={token} className="pg-token">
            <span style={{ background: `var(--fx-${token})` }} />
            <code>--fx-{token}</code>
          </div>
        ))}
      </div>
    </Accordion>
  );
}

/* ---------------- Layout ---------------- */

function LayoutSection() {
  const levels: SurfaceLevel[] = ['base', 'sidebar', 'raised', 'elevated', 'input', 'floating', 'strong', 'tint', 'brand', 'success', 'warning', 'danger'];
  return (
    <Accordion title="Surfaces & layout">
      <h3 className="pg-sub">Surface levels</h3>
      <p className="pg-note">
        <code>{'<Surface level="…">'}</code> gives any box a background that matches the current theme.
      </p>
      <div className="pg-two" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(10rem, 1fr))' }}>
        {levels.map((level) => (
          <Surface key={level} level={level} padding="sm">
            <Stack direction="row" gap={2} align="center">
              <Avatar name={level} size={32} status="idle" />
              <strong style={{ fontSize: 14 }}>{level}</strong>
            </Stack>
          </Surface>
        ))}
      </div>

      <h3 className="pg-sub">Cards</h3>
      <div className="pg-two">
        <Card title="Server boost" description="Unlock perks for everyone in the server." headerAction={<IconButton size="sm" label="More" icon={<MoreIcon />} />} footer={<Button size="sm">Boost</Button>}>
          Boosting adds better audio quality, more emoji slots and a custom invite link.
        </Card>
        <Card
          level="raised"
          media={<div style={{ height: 96, background: 'linear-gradient(135deg, var(--fx-brand), var(--fx-accent-purple))' }} />}
          title="Game Night"
          description="Friday 20:00 CET · 24 interested"
          footer={
            <>
              <Button size="sm" variant="secondary">
                Share
              </Button>
              <Button size="sm" variant="success">
                Interested
              </Button>
            </>
          }
        />
        <Card level="tint" title="Tinted card" description="Uses the brand tint, so it follows the accent." />
        <Surface level="floating" shadow="lg" padding="lg" interactive>
          <strong>Interactive surface</strong>
          <p className="pg-note" style={{ margin: '4px 0 0' }}>
            Hover me: clickable surfaces highlight.
          </p>
        </Surface>
      </div>

      <h3 className="pg-sub">Dividers & stacks</h3>
      <Divider label="Today" />
      <Stack direction="row" gap={3} align="center">
        <span>Left</span>
        <Divider orientation="vertical" spacing="sm" style={{ height: 20 }} />
        <span>Middle</span>
        <Divider orientation="vertical" spacing="sm" style={{ height: 20 }} />
        <span>Right</span>
      </Stack>
    </Accordion>
  );
}

/* ---------------- Buttons ---------------- */

function ButtonsSection() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const click = (name: string) => () => toast({ title: `${name} clicked`, tone: 'success' });
  return (
    <Accordion title="Buttons">
      <h3 className="pg-sub">Button variants</h3>
      <p className="pg-note">Click any button to see a toast notification.</p>
      <Stack direction="row" gap={3} wrap>
        <Button leftIcon={<PlusIcon />} onClick={click('Primary')}>
          Primary
        </Button>
        <Button variant="secondary" onClick={click('Secondary')}>
          Secondary
        </Button>
        <Button variant="success" onClick={click('Success')}>
          Success
        </Button>
        <Button variant="danger" onClick={click('Danger')}>
          Danger
        </Button>
        <Button variant="danger-outline" onClick={click('Danger outline')}>
          Danger outline
        </Button>
        <Button variant="inverted" onClick={click('Inverted')}>
          Inverted
        </Button>
        <Button variant="ghost" onClick={click('Ghost')}>
          Ghost
        </Button>
        <Button variant="link" onClick={click('Link')}>
          Link button
        </Button>
      </Stack>

      <h3 className="pg-sub">Disabled states</h3>
      <Stack direction="row" gap={3} wrap>
        <Button disabled>Primary (disabled)</Button>
        <Button variant="secondary" disabled>
          Secondary (disabled)
        </Button>
        <Button variant="danger" disabled>
          Danger (disabled)
        </Button>
      </Stack>

      <h3 className="pg-sub">Button sizes</h3>
      <Stack direction="row" gap={3} wrap align="center">
        <Button size="xs">Extra small</Button>
        <Button size="sm" leftIcon={<SendIcon />}>
          Small button
        </Button>
        <Button leftIcon={<SendIcon />}>Regular button</Button>
        <Button size="lg">Large button</Button>
        <Button size="sm" variant="secondary" leftIcon={<GearIcon />}>
          Small secondary
        </Button>
      </Stack>

      <h3 className="pg-sub">Buttons with icons</h3>
      <Stack gap={2}>
        <Stack direction="row" gap={3} wrap>
          <Button leftIcon={<PlusIcon />}>Add item</Button>
          <Button variant="secondary" leftIcon={<GearIcon />}>
            Settings
          </Button>
          <Button variant="danger" leftIcon={<TrashIcon />}>
            Delete
          </Button>
          <Button leftIcon={<ShareIcon />}>Share</Button>
        </Stack>
        <Stack direction="row" gap={3} wrap>
          <Button rightIcon={<SendIcon />}>Send</Button>
          <Button variant="secondary" rightIcon={<LinkIcon />}>
            Copy link
          </Button>
          <Button leftIcon={<PlusIcon />} rightIcon={<ShareIcon />}>
            Create & share
          </Button>
          <Button variant="secondary" leftIcon={<HeartIcon />} rightIcon={<CheckIcon />}>
            Save favourite
          </Button>
        </Stack>
      </Stack>

      <h3 className="pg-sub">Square icon buttons</h3>
      <p className="pg-note">A Button with only an icon becomes square. IconButton is the lighter toolbar version.</p>
      <Stack direction="row" gap={3} wrap align="center">
        <Button aria-label="Play" leftIcon={<PlayIcon />} />
        <Button aria-label="Settings" leftIcon={<GearIcon />} />
        <Button aria-label="Bookmark" variant="secondary" leftIcon={<BookmarkIcon />} />
        <Button aria-label="Favourite" variant="secondary" leftIcon={<HeartIcon />} />
        <Button aria-label="Delete" variant="danger" leftIcon={<TrashIcon />} />
        <Button aria-label="More" leftIcon={<MoreIcon />} />
        <Divider orientation="vertical" spacing="sm" style={{ height: 28 }} />
        <IconButton label="Settings" icon={<GearIcon />} />
        <IconButton label="Muted" icon={<MicIcon />} active variant="danger" />
        <IconButton label="Add" icon={<PlusIcon />} variant="filled" />
        <IconButton label="Copy" icon={<CopyIcon />} size="sm" />
        <IconButton label="Deafen" icon={<HeadphonesIcon />} size="lg" />
      </Stack>

      <h3 className="pg-sub">Loading states</h3>
      <p className="pg-note">Buttons show a loading indicator and block clicks while busy.</p>
      <Stack direction="row" gap={3} wrap>
        <Button loading>Saving</Button>
        <Button loading variant="secondary">
          Saving
        </Button>
        <Button loading style={{ width: 160 }}>
          Saving
        </Button>
        <Button loading variant="danger">
          Deleting
        </Button>
        <Button
          variant="secondary"
          loading={loading}
          onClick={() => {
            setLoading(true);
            setTimeout(() => setLoading(false), 1500);
          }}
        >
          Click to load
        </Button>
      </Stack>

      <h3 className="pg-sub">Button with menu</h3>
      <Stack direction="row" gap={3}>
        <Menu trigger={<Button leftIcon={<MoreIcon />}>Open menu</Button>}>
          <DemoMenuItems />
        </Menu>
        <Menu trigger={<Button aria-label="More" leftIcon={<MoreIcon />} />}>
          <DemoMenuItems />
        </Menu>
      </Stack>
    </Accordion>
  );
}

/* ---------------- Inputs ---------------- */

function InputsSection() {
  const [message, setMessage] = useState('This is some example text in the text area.');
  const [editable, setEditable] = useState('Editable text');
  return (
    <Accordion title="Inputs & text">
      <h3 className="pg-sub">Basic text inputs</h3>
      <p className="pg-note">All inputs are fully interactive, so type away.</p>
      <div className="pg-two">
        <TextInput label="Display name" placeholder="Enter your name" />
        <TextInput label="Username" placeholder="username" leading={<span style={{ color: 'var(--fx-text-faint)' }}>@</span>} />
        <TextInput label="Email address" type="email" placeholder="name@example.com" />
        <TextInput label="Password" type="password" placeholder="Enter a secure password" />
      </div>

      <h3 className="pg-sub">Inputs with icons</h3>
      <div className="pg-two">
        <TextInput label="Search" placeholder="Search for anything…" leading={<SearchIcon />} />
        <TextInput label="User profile" placeholder="Enter username" leading={<UserIcon />} />
      </div>

      <h3 className="pg-sub">Input states</h3>
      <div className="pg-two">
        <TextInput label="With error" defaultValue="This field has an error" error="This is an error message" />
        <TextInput label="Disabled input" defaultValue="Disabled value" disabled />
        <TextInput label="Required" required placeholder="Must be filled in" description="Helper text sits under the field." />
        <TextInput label="Small size" size="sm" placeholder="Compact input" />
      </div>

      <h3 className="pg-sub">Text area</h3>
      <div className="pg-two">
        <TextArea label="About you" placeholder="Write a short bio (max 280 characters)" showCount maxLength={280} rows={2} />
        <TextArea label="Message" value={message} onChange={(e) => setMessage(e.target.value)} rows={2} />
      </div>
      <div style={{ marginTop: 16 }}>
        <TextArea
          label="Long-form content"
          placeholder="Write your content here. This text area expands as you type."
          rows={4}
          maxRows={12}
          description="This text area auto-expands between 4 and 12 rows as you type."
        />
      </div>

      <h3 className="pg-sub">Inline edit</h3>
      <p className="pg-note">Click the text to edit it. Enter saves, Escape cancels.</p>
      <Stack direction="row" gap={4} align="center">
        <span style={{ color: 'var(--fx-text-subtle)', fontSize: 14 }}>Editable text:</span>
        <InlineEdit value={editable} onSave={setEditable} aria-label="Editable text" />
      </Stack>

      <h3 className="pg-sub">Colour pickers</h3>
      <p className="pg-note">Click the swatch to open the picker, or type any CSS colour.</p>
      <div className="pg-two">
        <ColorInput label="Primary accent colour" defaultValue="#3B82F6" />
        <ColorInput label="Secondary accent colour" defaultValue="#FF5733" />
      </div>
    </Accordion>
  );
}

/* ---------------- Selections ---------------- */

function SelectionsSection() {
  const [option, setOption] = useState('one');
  const [size, setSize] = useState('medium');
  const [notify, setNotify] = useState(true);
  const [dark, setDark] = useState(false);
  const [checks, setChecks] = useState({ a: false, b: true, r1: false, r2: true });
  const [radio, setRadio] = useState('first');
  const [s1, setS1] = useState(42);
  const [s2, setS2] = useState(75);
  const [s3, setS3] = useState(50);
  const [s4, setS4] = useState(75);
  return (
    <Accordion title="Selections">
      <h3 className="pg-sub">Combobox</h3>
      <p className="pg-note">Open the menu and choose an option. Arrow keys and type-ahead work too.</p>
      <div className="pg-two">
        <Select
          label="Choose an option"
          value={option}
          onValueChange={setOption}
          options={[
            { value: 'one', label: 'Option one' },
            { value: 'two', label: 'Option two', description: 'With a description' },
            { value: 'three', label: 'Option three' },
            { value: 'four', label: 'Disabled option', disabled: true },
          ]}
        />
        <Select
          label="Size selection"
          value={size}
          onValueChange={setSize}
          options={[
            { value: 'small', label: 'Small' },
            { value: 'medium', label: 'Medium' },
            { value: 'large', label: 'Large' },
          ]}
        />
      </div>
      <div style={{ marginTop: 16 }}>
        <Select label="Disabled select" disabled placeholder="This is disabled" options={[]} />
      </div>

      <h3 className="pg-sub">Switches</h3>
      <p className="pg-note">Toggle switches on and off to see state changes.</p>
      <Stack gap={4}>
        <Switch label="Enable notifications" description="Receive notifications when someone mentions you" checked={notify} onCheckedChange={setNotify} />
        <Switch label="Dark mode" description="Use dark theme across the application" checked={dark} onCheckedChange={setDark} />
        <Switch label="Disabled switch" description="This switch is disabled and cannot be toggled" disabled />
        <Switch label="Disabled (checked)" description="This switch is disabled in the checked state" disabled checked readOnly />
      </Stack>

      <h3 className="pg-sub">Checkboxes</h3>
      <p className="pg-note">Available in square and round styles.</p>
      <div className="pg-two">
        <Stack gap={3}>
          <Checkbox label="Interactive checkbox" checked={checks.a} onCheckedChange={(v) => setChecks({ ...checks, a: v })} />
          <Checkbox label="Another checkbox" checked={checks.b} onCheckedChange={(v) => setChecks({ ...checks, b: v })} />
          <Checkbox label="Indeterminate" indeterminate />
          <Checkbox label="Disabled (checked)" disabled checked readOnly />
          <Checkbox label="Disabled (unchecked)" disabled />
        </Stack>
        <Stack gap={3}>
          <Checkbox round label="Round style checkbox" checked={checks.r1} onCheckedChange={(v) => setChecks({ ...checks, r1: v })} />
          <Checkbox round label="Another round checkbox" checked={checks.r2} onCheckedChange={(v) => setChecks({ ...checks, r2: v })} />
          <Checkbox round label="Disabled round (checked)" disabled checked readOnly />
        </Stack>
      </div>

      <h3 className="pg-sub">Radio group</h3>
      <p className="pg-note">Pick one option from a group.</p>
      <div className="pg-two">
        <RadioGroup
          value={radio}
          onValueChange={setRadio}
          options={[
            { value: 'first', label: 'First option', description: 'This is the first option description' },
            { value: 'second', label: 'Second option', description: 'This is the second option description' },
            { value: 'third', label: 'Third option', description: 'This is the third option description' },
          ]}
        />
        <RadioGroup
          variant="cards"
          defaultValue="b"
          options={[
            { value: 'a', label: 'Card style', description: 'Bordered rows' },
            { value: 'b', label: 'Selected card', description: 'Highlights with the accent' },
            { value: 'c', label: 'Disabled card', disabled: true },
          ]}
        />
      </div>

      <h3 className="pg-sub">Sliders</h3>
      <p className="pg-note">Drag the handle, use the arrow keys, or click a marker to jump to it.</p>
      <Stack gap={5}>
        <Slider label="Standard slider with markers" value={s1} onValueChange={setS1} markers={[0, 25, 50, 75, 100]} />
        <Slider label="Slider with fewer markers" value={s2} onValueChange={setS2} markers={[0, 50, 100]} />
        <Slider label="Slider with step values" description="Snaps to increments of 5." value={s3} onValueChange={setS3} step={5} markers={[0, 25, 50, 75, 100]} />
        <Slider label="Markers below slider" description="Alternative marker positioning." value={s4} onValueChange={setS4} markers={[0, 25, 50, 75, 100]} markersBelow />
        <Slider label="Disabled slider" defaultValue={60} markers={[0, 25, 50, 75, 100]} disabled />
      </Stack>
    </Accordion>
  );
}

/* ---------------- Overlays ---------------- */

function DemoMenuItems() {
  const [extra, setExtra] = useState(true);
  const [beta, setBeta] = useState(false);
  const [mode, setMode] = useState('a');
  const [opacity, setOpacity] = useState(42);
  return (
    <>
      <MenuItem icon={<GearIcon />}>Settings</MenuItem>
      <MenuItem icon={<ShareIcon />}>Share</MenuItem>
      <MenuItem icon={<LinkIcon />} shortcut="Ctrl+L">
        Copy link
      </MenuItem>
      <MenuSeparator />
      <MenuCheckboxItem checked={extra} onCheckedChange={setExtra}>
        Enable extra option
      </MenuCheckboxItem>
      <MenuCheckboxItem checked={beta} onCheckedChange={setBeta}>
        Enable beta feature
      </MenuCheckboxItem>
      <MenuSeparator />
      <MenuRadioGroup value={mode} onValueChange={setMode}>
        <MenuRadioItem value="a">Mode A</MenuRadioItem>
        <MenuRadioItem value="b">Mode B</MenuRadioItem>
        <MenuRadioItem value="c">Mode C</MenuRadioItem>
      </MenuRadioGroup>
      <MenuSeparator />
      <MenuSlider label="Opacity" value={opacity} onValueChange={setOpacity} />
      <MenuSeparator />
      <SubMenu label="More actions">
        <MenuLabel>Nested menu</MenuLabel>
        <MenuItem>Duplicate</MenuItem>
        <MenuItem>Archive</MenuItem>
        <SubMenu label="Even more">
          <MenuItem>Deep item</MenuItem>
        </SubMenu>
      </SubMenu>
      <MenuItem danger icon={<TrashIcon />}>
        Delete
      </MenuItem>
    </>
  );
}

function OverlaysSection() {
  const { toast } = useToast();
  const [modal, setModal] = useState<null | 'info' | 'danger'>(null);
  const [profile, setProfile] = useState(false);
  const profileRef = useRef<HTMLButtonElement>(null);
  return (
    <Accordion title="Overlays & menus">
      <h3 className="pg-sub">Tooltips</h3>
      <p className="pg-note">Hover or focus the buttons to see tooltips in different positions.</p>
      <Stack direction="row" gap={3} wrap>
        <Tooltip content="Hello there!">
          <Button>Hover me</Button>
        </Tooltip>
        {(['top', 'right', 'bottom', 'left'] as const).map((placement) => (
          <Tooltip key={placement} content={`${placement[0].toUpperCase()}${placement.slice(1)} tooltip`} placement={placement}>
            <Button variant="secondary">{placement[0].toUpperCase() + placement.slice(1)}</Button>
          </Tooltip>
        ))}
      </Stack>

      <h3 className="pg-sub">Toasts</h3>
      <p className="pg-note">
        Use <code>useToast()</code> inside a <code>ToastProvider</code>.
      </p>
      <Stack direction="row" gap={3} wrap>
        <Button variant="secondary" onClick={() => toast({ title: 'Heads up', description: 'This is an info toast.' })}>
          Info
        </Button>
        <Button variant="success" onClick={() => toast({ title: 'Saved!', tone: 'success' })}>
          Success
        </Button>
        <Button variant="secondary" onClick={() => toast({ title: 'Slow down', description: 'You are sending messages too quickly.', tone: 'warning' })}>
          Warning
        </Button>
        <Button variant="danger" onClick={() => toast({ title: 'Something went wrong', tone: 'error' })}>
          Error
        </Button>
        <Button
          variant="secondary"
          onClick={() => toast({ title: 'Message deleted', action: { label: 'Undo', onClick: () => toast({ title: 'Restored', tone: 'success' }) }, duration: 6000 })}
        >
          With action
        </Button>
      </Stack>

      <h3 className="pg-sub">Context menus</h3>
      <p className="pg-note">Open with a click on buttons or a right-click on other elements. Includes checkboxes, radio items, a slider and submenus.</p>
      <Stack direction="row" gap={3} align="center" wrap>
        <Menu trigger={<Button leftIcon={<MoreIcon />}>Open menu</Button>}>
          <DemoMenuItems />
        </Menu>
        <Menu trigger={<Button aria-label="More" leftIcon={<MoreIcon />} />}>
          <DemoMenuItems />
        </Menu>
        <ContextMenu menu={<DemoMenuItems />}>
          <Surface level="base" padding="md">
            Right-click here to open the context menu
          </Surface>
        </ContextMenu>
      </Stack>

      <h3 className="pg-sub">Modals & popovers</h3>
      <Stack direction="row" gap={3} wrap>
        <Button onClick={() => setModal('info')}>Open modal</Button>
        <Button variant="danger" onClick={() => setModal('danger')}>
          Confirm dialog
        </Button>
        <Button ref={profileRef} variant="secondary" onClick={() => setProfile(true)}>
          Profile popover
        </Button>
      </Stack>
      <ProfilePopover
        open={profile}
        onClose={() => setProfile(false)}
        anchorRef={profileRef}
        user={{ id: '1', username: 'astrid', global_name: 'Astrid', avatar_color: 0x8b5cf6 }}
        profile={{
          status: 'online',
          pronouns: 'she/her',
          bio: 'Building **cool things** with FluxerUI. 🚀',
          member_since: '2025-03-14',
          roles: [
            { id: 'r1', name: 'Moderator', color: 0xa855f7 },
            { id: 'r2', name: 'Designer', color: 0x0ea5e9 },
          ],
        }}
      />
      <Modal
        open={modal === 'info'}
        onClose={() => setModal(null)}
        title="Edit profile"
        description="Changes are visible to everyone in this server."
        footer={
          <>
            <Button variant="secondary" onClick={() => setModal(null)}>
              Cancel
            </Button>
            <Button onClick={() => setModal(null)}>Save</Button>
          </>
        }
      >
        <Stack gap={4}>
          <TextInput label="Nickname" defaultValue="Astrid" />
          <Switch label="Show activity" defaultChecked />
        </Stack>
      </Modal>
      <Modal
        open={modal === 'danger'}
        onClose={() => setModal(null)}
        size="sm"
        title="Delete channel"
        description="Are you sure you want to delete #memes? This cannot be undone."
        footer={
          <>
            <Button variant="secondary" onClick={() => setModal(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={() => setModal(null)}>
              Delete channel
            </Button>
          </>
        }
      />
    </Accordion>
  );
}

/* ---------------- Indicators ---------------- */

function IndicatorsSection() {
  const group = [
    { name: 'Astrid', color: '#4641d9' },
    { name: 'Bo', color: '#eab308' },
    { name: 'Cleo', color: '#a855f7' },
  ];
  return (
    <Accordion title="Indicators">
      <h3 className="pg-sub">Status indicators</h3>
      <p className="pg-note">Online, idle, do not disturb, invisible and offline, cut into the avatar with a mask.</p>
      <Stack direction="row" gap={6} wrap>
        {statuses.map((status) => (
          <div key={status} className="pg-cell">
            <Avatar name="Fluxer" size={48} status={status} />
            <span className="pg-label">{statusLabel[status]}</span>
          </div>
        ))}
        <Divider orientation="vertical" spacing="none" />
        {statuses.map((status) => (
          <div key={status} className="pg-cell">
            <StatusIndicator status={status} size={14} />
            <span className="pg-label">{statusLabel[status]}</span>
          </div>
        ))}
      </Stack>

      <h3 className="pg-sub">Mobile online status</h3>
      <Stack direction="row" gap={5} align="flex-end" wrap>
        {sizes.map((size) => (
          <div key={size} className="pg-cell">
            <Avatar name="Mobile" size={size} status={size > 16 ? 'online' : undefined} mobile />
            <span className="pg-label">{size}px</span>
          </div>
        ))}
      </Stack>

      <h3 className="pg-sub">Different sizes</h3>
      <Stack direction="row" gap={5} align="flex-end" wrap>
        {sizes.map((size) => (
          <div key={size} className="pg-cell">
            <Avatar name="Size" size={size} status={size > 16 ? 'online' : undefined} />
            <span className="pg-label">{size}px</span>
          </div>
        ))}
      </Stack>

      <h3 className="pg-sub">Typing state</h3>
      <Stack direction="row" gap={6} wrap>
        {statuses.map((status) => (
          <div key={status} className="pg-cell">
            <Avatar name="Fluxer" size={48} status={status} typing />
            <span className="pg-label">{statusLabel[status]}</span>
          </div>
        ))}
      </Stack>

      <h3 className="pg-sub">Group DM avatars</h3>
      <Stack direction="row" gap={6} wrap align="flex-end">
        <div className="pg-cell">
          <GroupAvatar users={group.slice(0, 2)} size={32} />
          <span className="pg-label">32px, 2 members</span>
        </div>
        <div className="pg-cell">
          <GroupAvatar users={group} size={40} />
          <span className="pg-label">40px, 3 members</span>
        </div>
        <div className="pg-cell">
          <GroupAvatar users={group} size={40} status="online" />
          <span className="pg-label">Online</span>
        </div>
        <div className="pg-cell">
          <GroupAvatar users={group} size={40} status="online" typing />
          <span className="pg-label">Typing</span>
        </div>
      </Stack>

      <h3 className="pg-sub">Avatar stacks</h3>
      <Stack gap={3}>
        {[24, 32, 40].map((size) => (
          <Stack key={size} direction="row" gap={3} align="center">
            <AvatarStack size={size} users={[...group, { name: 'Dan' }]} />
            <span className="pg-label">{size}px</span>
          </Stack>
        ))}
      </Stack>

      <h3 className="pg-sub">Mention badges</h3>
      <Stack gap={2}>
        <Stack direction="row" gap={2} align="center">
          {[1, 5, 12, 99, 150, 1200, 10400].map((n) => (
            <Badge key={n} count={n} />
          ))}
          <span className="pg-label">Medium (default)</span>
        </Stack>
        <Stack direction="row" gap={2} align="center">
          {[1, 5, 12, 99, 150, 1200].map((n) => (
            <Badge key={n} count={n} size="sm" />
          ))}
          <span className="pg-label">Small</span>
        </Stack>
        <Stack direction="row" gap={2} align="center">
          <Badge tone="brand">NEW</Badge>
          <Badge tone="neutral" count={12} />
          <Badge tone="success" count={3} pill />
          <Badge tone="warning" count={7} />
          <Badge dot />
          <Tag>Bot</Tag>
          <Tag tone="success">Verified</Tag>
          <Tag tone="danger">Staff</Tag>
          <Tag tone="neutral">Beta</Tag>
          <Spinner />
          <Spinner size="lg" />
        </Stack>
      </Stack>
    </Accordion>
  );
}

/* ---------------- Status slate & callouts ---------------- */

function SlateSection() {
  return (
    <Accordion title="Status slate" description="A reusable block for empty states, errors and status messages.">
      <StatusSlate
        title="No messages yet"
        description="This channel is quiet. Send the first message and get the conversation going."
        actions={
          <>
            <Button>Primary action</Button>
            <Button variant="secondary">Secondary action</Button>
          </>
        }
      />
      <StatusSlate tone="danger" title="Couldn't load this channel" description="Check your connection and try again." actions={<Button variant="secondary">Retry</Button>} />
    </Accordion>
  );
}

function CalloutsSection() {
  return (
    <Accordion title="Callouts" description="Also produced by > [!NOTE] style quotes in messages.">
      <Stack gap={4}>
        <Callout type="note">Helpful information here</Callout>
        <Callout type="tip">Useful suggestion here</Callout>
        <Callout type="important">Critical information here</Callout>
        <Callout type="warning">Exercise caution here</Callout>
        <Callout type="caution">Potential risks here</Callout>
      </Stack>
    </Accordion>
  );
}

/* ---------------- Chat components ---------------- */

function ChatSection() {
  return (
    <Accordion title="Chat components">
      <div className="pg-two">
        <Surface level="sidebar" padding="xs">
          <ul style={{ margin: 0, padding: 0 }}>
            <ChannelItem name="general" selected />
            <ChannelItem name="design" unread mentions={2} />
            <ChannelItem name="announcements" type="announcement" />
            <ChannelItem name="Lounge" type="voice" />
            <ChannelItem name="staff-only" locked />
            <ChannelItem name="memes" muted />
          </ul>
        </Surface>
        <Surface level="raised" padding="xs" style={{ ['--fx-status-backdrop' as string]: 'var(--fx-bg-sidebar-raised)' }}>
          <ul style={{ margin: 0, padding: 0 }}>
            <MemberItem name="Astrid" status="online" color="hsl(278 85% 72%)" subtitle="Building something cool" />
            <MemberItem name="Flux Bot" status="online" tags={<Tag>Bot</Tag>} />
            <MemberItem name="Oskar" status="idle" subtitle="Away" />
            <MemberItem name="Maja" status="offline" />
          </ul>
        </Surface>
      </div>
      <div style={{ marginTop: 16 }}>
        <Surface level="sidebar" padding="none">
          <UserPanel name="You" subtitle="@you" status="dnd" actions={<IconButton label="Settings" icon={<GearIcon />} />} />
        </Surface>
      </div>
      <div className="pg-preview" style={{ marginTop: 16 }}>
        <Message author="Astrid" authorColor="hsl(278 85% 72%)" timestamp="Today at 07:52">
          Messages support replies, reactions, highlights and toolbars.
        </Message>
        <Message author="Astrid" continuation shortTime="07:52" reactions={[{ emoji: '🔥', count: 3, me: true }]}>
          Follow-up messages are grouped.
        </Message>
      </div>
    </Accordion>
  );
}
