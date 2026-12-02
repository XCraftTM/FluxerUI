import './styles/index.css';

// Theme
export { ThemeProvider, useTheme, useAccent, useThemeVars, themeStyle, readableTextOn } from './theme/ThemeProvider';
export type { FxTheme, FxTokenName, ThemeProviderProps } from './theme/ThemeProvider';

// Layout
export { Surface, Card, Divider } from './components/Surface/Surface';
export type { SurfaceProps, SurfaceLevel, SurfacePadding, SurfaceRadius, CardProps, DividerProps } from './components/Surface/Surface';
export { Stack } from './components/Stack/Stack';
export type { StackProps } from './components/Stack/Stack';

// Primitives
export { Button } from './components/Button/Button';
export type { ButtonProps, ButtonVariant, ButtonSize } from './components/Button/Button';
export { IconButton } from './components/IconButton/IconButton';
export type { IconButtonProps } from './components/IconButton/IconButton';
export { Spinner } from './components/Spinner/Spinner';
export type { SpinnerProps } from './components/Spinner/Spinner';
export { TextInput, TextArea, FieldWrapper } from './components/Field/Field';
export type { TextInputProps, TextAreaProps, FieldChromeProps } from './components/Field/Field';
export { Select } from './components/Select/Select';
export type { SelectProps, SelectOption } from './components/Select/Select';
export { RadioGroup } from './components/RadioGroup/RadioGroup';
export type { RadioGroupProps, RadioOption } from './components/RadioGroup/RadioGroup';
export { Slider } from './components/Slider/Slider';
export type { SliderProps } from './components/Slider/Slider';
export { ColorInput, toHexColor } from './components/ColorInput/ColorInput';
export type { ColorInputProps } from './components/ColorInput/ColorInput';
export { InlineEdit } from './components/InlineEdit/InlineEdit';
export type { InlineEditProps } from './components/InlineEdit/InlineEdit';
export { Switch } from './components/Switch/Switch';
export type { SwitchProps } from './components/Switch/Switch';
export { Checkbox } from './components/Checkbox/Checkbox';
export type { CheckboxProps } from './components/Checkbox/Checkbox';
export { Avatar, AvatarStack, GroupAvatar, StatusIndicator, colorFromName } from './components/Avatar/Avatar';
export type {
  AvatarProps,
  AvatarSize,
  AvatarStackProps,
  GroupAvatarProps,
  PresenceStatus,
  StatusIndicatorProps,
} from './components/Avatar/Avatar';
export { Badge, Tag, formatCount } from './components/Badge/Badge';
export type { BadgeProps, TagProps } from './components/Badge/Badge';
export { Tooltip } from './components/Tooltip/Tooltip';
export type { TooltipProps } from './components/Tooltip/Tooltip';
export {
  Menu,
  ContextMenu,
  MenuItem,
  MenuCheckboxItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSlider,
  SubMenu,
  MenuSeparator,
  MenuLabel,
} from './components/Menu/Menu';
export type {
  MenuProps,
  ContextMenuProps,
  MenuItemProps,
  MenuCheckboxItemProps,
  MenuRadioGroupProps,
  MenuRadioItemProps,
  MenuSliderProps,
  SubMenuProps,
} from './components/Menu/Menu';
export { Modal } from './components/Modal/Modal';
export type { ModalProps } from './components/Modal/Modal';
export { Tabs } from './components/Tabs/Tabs';
export type { TabsProps, TabItem } from './components/Tabs/Tabs';
export { ToastProvider, useToast } from './components/Toast/Toast';
export type { ToastProviderProps, ToastOptions, ToastTone } from './components/Toast/Toast';
export { Callout } from './components/Callout/Callout';
export type { CalloutProps, CalloutType } from './components/Callout/Callout';
export { StatusSlate } from './components/StatusSlate/StatusSlate';
export type { StatusSlateProps } from './components/StatusSlate/StatusSlate';
export { Accordion } from './components/Accordion/Accordion';
export type { AccordionProps } from './components/Accordion/Accordion';

// Chat layout
export { AppShell, useAppShell, SHELL_COMPACT_WIDTH, SHELL_ASIDE_WIDTH } from './components/AppShell/AppShell';
export type { AppShellProps, AppShellState } from './components/AppShell/AppShell';
export { ServerRail, ServerRailItem, ServerRailSeparator } from './components/ServerRail/ServerRail';
export type { ServerRailProps, ServerRailItemProps } from './components/ServerRail/ServerRail';
export { ChannelSidebar, ChannelCategory, ChannelItem } from './components/ChannelSidebar/ChannelSidebar';
export type {
  ChannelSidebarProps,
  ChannelCategoryProps,
  ChannelItemProps,
  ChannelType,
} from './components/ChannelSidebar/ChannelSidebar';
export { ChannelHeader } from './components/ChannelHeader/ChannelHeader';
export type { ChannelHeaderProps } from './components/ChannelHeader/ChannelHeader';
export {
  MessageList,
  Message,
  MessageDivider,
  MessageActions,
  SystemMessage,
  ChannelWelcome,
} from './components/Message/Message';
export type {
  MessageListProps,
  MessageProps,
  MessageReaction,
  MessageDividerProps,
  MessageActionsProps,
  SystemMessageProps,
  ChannelWelcomeProps,
} from './components/Message/Message';
export { Composer, ComposerButton, TypingIndicator } from './components/Composer/Composer';
export type { ComposerProps, ComposerButtonProps, TypingIndicatorProps } from './components/Composer/Composer';
export { MemberList, MemberGroup, MemberItem } from './components/MemberList/MemberList';
export type { MemberListProps, MemberGroupProps, MemberItemProps } from './components/MemberList/MemberList';
export { UserPanel } from './components/UserPanel/UserPanel';
export type { UserPanelProps } from './components/UserPanel/UserPanel';

// Icons & utilities
export * from './icons';
export { cx } from './utils/cx';
export type { Placement, Align } from './utils/position';

// Image viewer
export { ImageViewer } from './components/ImageViewer/ImageViewer';
export type { ImageViewerProps, ViewerImage } from './components/ImageViewer/ImageViewer';

// Popover
export { Popover } from './components/Popover/Popover';
export type { PopoverProps } from './components/Popover/Popover';

// Message formatter (Fluxer message JSON -> rendered message)
export * from './formatter';
