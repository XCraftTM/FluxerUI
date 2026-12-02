export interface ExampleRef {
  name: string;
  title: string;
  description?: string;
}

export interface ComponentDoc {
  slug: string;
  name: string;
  group: string;
  summary: string;
  exports: string[];
  examples: ExampleRef[];
  /** [prop, type, default, description] */
  props?: [string, string, string, string][];
}

export const componentDocs: ComponentDoc[] = [
  {
    slug: 'theme',
    name: 'Theme & accent',
    group: 'Foundations',
    summary: 'ThemeProvider applies a theme, an accent colour and token overrides to everything inside it.',
    exports: ['ThemeProvider', 'useTheme', 'useAccent', 'themeStyle'],
    examples: [
      { name: 'AccentExample', title: 'One accent colour for everything', description: 'Buttons, switches, sliders and focus rings all follow `accent`.' },
      { name: 'ThemesSideBySide', title: 'Dark, coal and light', description: 'Providers can be nested to theme a section differently.' },
    ],
    props: [
      ['theme', "'dark' | 'coal' | 'light'", "'dark'", 'Colour theme'],
      ['accent', 'string', '—', 'Main accent colour, any CSS colour'],
      ['tokens', 'Record<string, string>', '—', "Override design tokens, e.g. { 'radius-lg': '4px' }"],
      ['fill', 'boolean', 'false', 'height: 100% for full-page layouts'],
    ],
  },
  {
    slug: 'surface',
    name: 'Surface & Card',
    group: 'Foundations',
    summary: 'Themed containers. Use them instead of hard-coded backgrounds so boxes follow the theme.',
    exports: ['Surface', 'Card'],
    examples: [
      { name: 'SurfaceLevels', title: 'Surface levels' },
      { name: 'CardExample', title: 'Cards', description: 'With header action, media and footer slots.' },
    ],
    props: [
      ['level', 'SurfaceLevel', "'elevated'", 'base, sidebar, raised, elevated, input, floating, strong, tint, brand, success, warning, danger, transparent'],
      ['padding', "'none' … 'xl'", "'md'", 'Inner spacing'],
      ['radius', "'none' … 'full'", "'xl'", 'Corner radius'],
      ['bordered', 'boolean', 'true', 'Subtle border'],
      ['shadow', "'none' | 'sm' | 'md' | 'lg'", "'none'", 'Drop shadow'],
      ['interactive', 'boolean', 'false', 'Highlight on hover'],
    ],
  },
  {
    slug: 'layout',
    name: 'Stack, Divider & Accordion',
    group: 'Foundations',
    summary: 'Small layout helpers: flex stacks on the spacing scale, dividers and collapsible sections.',
    exports: ['Stack', 'Divider', 'Accordion'],
    examples: [{ name: 'LayoutHelpers', title: 'Layout helpers' }],
  },
  {
    slug: 'button',
    name: 'Button',
    group: 'Inputs',
    summary: 'Buttons in eight variants and four sizes, with icons and a loading state. IconButton is the light toolbar version.',
    exports: ['Button', 'IconButton'],
    examples: [
      { name: 'ButtonVariants', title: 'Variants' },
      { name: 'ButtonSizes', title: 'Sizes and icons' },
      { name: 'ButtonStates', title: 'Loading and icon-only', description: 'A Button with only an icon becomes square.' },
    ],
    props: [
      ['variant', "'primary' | 'secondary' | 'success' | 'danger' | 'danger-outline' | 'ghost' | 'inverted' | 'link'", "'primary'", 'Visual style'],
      ['size', "'xs' | 'sm' | 'md' | 'lg'", "'md'", 'Height and padding'],
      ['leftIcon / rightIcon', 'ReactNode', '—', 'Icons around the label'],
      ['loading', 'boolean', 'false', 'Shows dots and blocks clicks'],
      ['fullWidth', 'boolean', 'false', 'Stretch to the container'],
    ],
  },
  {
    slug: 'text-input',
    name: 'Text input & area',
    group: 'Inputs',
    summary: 'Labelled text fields with icons, helper text, errors, a password toggle and an auto-growing text area with a counter.',
    exports: ['TextInput', 'TextArea'],
    examples: [{ name: 'Inputs', title: 'Inputs and states' }],
    props: [
      ['label / description / error', 'ReactNode', '—', 'Field chrome shared by all form controls'],
      ['leading / trailing', 'ReactNode', '—', 'Content inside the input'],
      ['type="password"', '', '', 'Adds a show/hide button (revealable)'],
      ['showCount + maxLength', 'TextArea', '', 'Character counter in the label row'],
      ['rows / maxRows', 'number', '3 / 10', 'TextArea auto-grows between these'],
    ],
  },
  {
    slug: 'select',
    name: 'Select',
    group: 'Inputs',
    summary: 'A styled dropdown with descriptions, disabled options, keyboard navigation and type-ahead.',
    exports: ['Select'],
    examples: [{ name: 'SelectExample', title: 'Select' }],
  },
  {
    slug: 'toggles',
    name: 'Switch & Checkbox',
    group: 'Inputs',
    summary: 'Toggle switches and square or round checkboxes, including indeterminate.',
    exports: ['Switch', 'Checkbox'],
    examples: [{ name: 'Toggles', title: 'Switches and checkboxes' }],
  },
  {
    slug: 'radio-group',
    name: 'Radio group',
    group: 'Inputs',
    summary: 'Pick one of several options, as a plain list or as cards.',
    exports: ['RadioGroup'],
    examples: [{ name: 'RadioExample', title: 'Card style radio group' }],
  },
  {
    slug: 'slider',
    name: 'Slider',
    group: 'Inputs',
    summary: 'A slider with clickable markers, steps and keyboard support.',
    exports: ['Slider'],
    examples: [{ name: 'SliderExample', title: 'Sliders' }],
  },
  {
    slug: 'color-input',
    name: 'Colour input & inline edit',
    group: 'Inputs',
    summary: 'A colour field with a picker, and text that turns into an input on click.',
    exports: ['ColorInput', 'InlineEdit'],
    examples: [{ name: 'ColorAndInlineEdit', title: 'Colour input and inline edit' }],
  },
  {
    slug: 'menu',
    name: 'Menu & context menu',
    group: 'Overlays',
    summary: 'Dropdown and right-click menus with checkbox items, radio items, a slider and nested submenus.',
    exports: ['Menu', 'ContextMenu', 'MenuItem', 'MenuCheckboxItem', 'MenuRadioGroup', 'MenuRadioItem', 'MenuSlider', 'SubMenu', 'MenuSeparator', 'MenuLabel'],
    examples: [{ name: 'MenuExample', title: 'Menus' }],
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    group: 'Overlays',
    summary: 'Labels on hover and focus, in four placements, flipping when there is no room.',
    exports: ['Tooltip'],
    examples: [{ name: 'TooltipExample', title: 'Placements' }],
  },
  {
    slug: 'modal',
    name: 'Modal',
    group: 'Overlays',
    summary: 'Dialogs with focus trap, Escape to close, scroll lock and a footer for actions.',
    exports: ['Modal'],
    examples: [{ name: 'ModalExample', title: 'Modals' }],
  },
  {
    slug: 'toast',
    name: 'Toast',
    group: 'Overlays',
    summary: 'Notifications from useToast(), with tones and an optional action such as Undo.',
    exports: ['ToastProvider', 'useToast'],
    examples: [{ name: 'ToastExample', title: 'Toasts' }],
  },
  {
    slug: 'popover',
    name: 'Popover & profile card',
    group: 'Overlays',
    summary: 'A floating panel next to an element. The profile card from the formatter works on its own too.',
    exports: ['Popover', 'ProfileCard', 'ProfilePopover'],
    examples: [{ name: 'PopoverExample', title: 'Profile popover' }],
  },
  {
    slug: 'image-viewer',
    name: 'Image viewer',
    group: 'Overlays',
    summary: 'A large media viewer with click, scroll and pinch zoom, drag to pan and arrow navigation.',
    exports: ['ImageViewer'],
    examples: [{ name: 'ImageViewerExample', title: 'Click an image' }],
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    group: 'Display',
    summary: 'Avatars with masked presence badges (online, idle, dnd, invisible, offline), mobile and typing states, stacks and group DM avatars.',
    exports: ['Avatar', 'StatusIndicator', 'AvatarStack', 'GroupAvatar'],
    examples: [
      { name: 'AvatarStatuses', title: 'Statuses and sizes' },
      { name: 'AvatarGroups', title: 'Stacks and group avatars' },
    ],
  },
  {
    slug: 'badge',
    name: 'Badge, Tag & Spinner',
    group: 'Display',
    summary: 'Mention counters (99+, 1K, 10K), labels like BOT and a loading spinner.',
    exports: ['Badge', 'Tag', 'Spinner', 'formatCount'],
    examples: [{ name: 'BadgesExample', title: 'Badges and tags' }],
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    group: 'Display',
    summary: 'Segmented, pill and underline tabs with badges and optional panels.',
    exports: ['Tabs'],
    examples: [{ name: 'TabsExample', title: 'Tab variants' }],
  },
  {
    slug: 'callout',
    name: 'Callout & status slate',
    group: 'Display',
    summary: 'Coloured note blocks and centred empty or error states.',
    exports: ['Callout', 'StatusSlate'],
    examples: [
      { name: 'CalloutExample', title: 'Callouts' },
      { name: 'SlateExample', title: 'Status slate' },
    ],
  },
  {
    slug: 'chat-layout',
    name: 'Chat layout',
    group: 'Chat',
    summary: 'AppShell with server rail, channel sidebar, header, member list and user panel.',
    exports: ['AppShell', 'ServerRail', 'ServerRailItem', 'ChannelSidebar', 'ChannelCategory', 'ChannelItem', 'ChannelHeader', 'MemberList', 'MemberItem', 'UserPanel'],
    examples: [{ name: 'ChatLayout', title: 'A complete chat app' }],
  },
  {
    slug: 'messages',
    name: 'Messages',
    group: 'Chat',
    summary: 'Message list, grouped messages, replies, reactions, highlights, toolbars, dividers and system messages.',
    exports: ['MessageList', 'Message', 'MessageActions', 'MessageDivider', 'SystemMessage', 'ChannelWelcome'],
    examples: [{ name: 'Messages', title: 'Messages' }],
  },
  {
    slug: 'composer',
    name: 'Composer',
    group: 'Chat',
    summary: 'The chat input: grows with its content, Enter to send, reply bar and typing indicator.',
    exports: ['Composer', 'ComposerButton', 'TypingIndicator'],
    examples: [{ name: 'ComposerExample', title: 'Composer' }],
  },
  {
    slug: 'formatter',
    name: 'Message formatter',
    group: 'Chat',
    summary: 'Render Fluxer API message JSON with Markdown, mentions, embeds, attachments, reactions, buttons and profile cards.',
    exports: ['FluxerMessage', 'FormatterProvider', 'Markdown', 'Embed'],
    examples: [
      { name: 'FormatterBasic', title: 'From JSON to message' },
      { name: 'FormatterButtons', title: 'Buttons that run your code', description: 'Handlers are registered by custom_id.' },
    ],
  },
];
