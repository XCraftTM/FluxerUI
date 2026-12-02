import type { ReactNode, SVGProps } from 'react';

export interface IconProps extends SVGProps<SVGSVGElement> {
  /** Width and height in px (or any CSS length). Defaults to 20. */
  size?: number | string;
  /** Accessible label. When omitted the icon is hidden from screen readers. */
  title?: string;
}

function createIcon(displayName: string, body: ReactNode, filled = false) {
  function IconComponent({ size = 20, title, ...rest }: IconProps) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill={filled ? 'currentColor' : 'none'}
        stroke={filled ? 'none' : 'currentColor'}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        role={title ? 'img' : undefined}
        aria-hidden={title ? undefined : true}
        focusable="false"
        {...rest}
      >
        {title ? <title>{title}</title> : null}
        {body}
      </svg>
    );
  }
  IconComponent.displayName = displayName;
  return IconComponent;
}

export const HashIcon = createIcon('HashIcon', <path d="M5 9h15M4 15h15M10 3 8 21M16 3l-2 18" />);
export const SpeakerIcon = createIcon(
  'SpeakerIcon',
  <>
    <path d="M11 5 6 9H3v6h3l5 4V5Z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
  </>,
);
export const MegaphoneIcon = createIcon(
  'MegaphoneIcon',
  <>
    <path d="M3 11v2a1 1 0 0 0 1 1h3l6 4V6L7 10H4a1 1 0 0 0-1 1Z" />
    <path d="M17 9a3 3 0 0 1 0 6M7 14l1 5h3l-1-4" />
  </>,
);
export const PlusIcon = createIcon('PlusIcon', <path d="M12 5v14M5 12h14" />);
export const CloseIcon = createIcon('CloseIcon', <path d="M6 6l12 12M18 6 6 18" />);
export const ChevronDownIcon = createIcon('ChevronDownIcon', <path d="m6 9 6 6 6-6" />);
export const ChevronRightIcon = createIcon('ChevronRightIcon', <path d="m9 6 6 6-6 6" />);
export const CheckIcon = createIcon('CheckIcon', <path d="m5 12.5 4.5 4.5L19 7.5" />);
export const SearchIcon = createIcon(
  'SearchIcon',
  <>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </>,
);
export const BellIcon = createIcon(
  'BellIcon',
  <>
    <path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16Z" />
    <path d="M10 20.5a2 2 0 0 0 4 0" />
  </>,
);
export const UsersIcon = createIcon(
  'UsersIcon',
  <>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.3A6.5 6.5 0 0 1 21.5 20" />
  </>,
);
export const PinIcon = createIcon(
  'PinIcon',
  <>
    <path d="M9 3h6l-1 6 3 3v2H7v-2l3-3-1-6Z" />
    <path d="M12 14v7" />
  </>,
);
export const AtIcon = createIcon(
  'AtIcon',
  <>
    <circle cx="12" cy="12" r="3.8" />
    <path d="M15.8 12v1.5a2.6 2.6 0 0 0 5.2 0V12a9 9 0 1 0-3.6 7.2" />
  </>,
);
export const GearIcon = createIcon(
  'GearIcon',
  <>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-1.8-.3 1.6 1.6 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.6 1.6 0 0 0-1-1.5 1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.6 1.6 0 0 0 .3-1.8 1.6 1.6 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.6 1.6 0 0 0 1.5-1 1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.6 1.6 0 0 0 1.8.3H9a1.6 1.6 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 1 1.5 1.6 1.6 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0-.3 1.8V9a1.6 1.6 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1Z" />
  </>,
);
export const MicIcon = createIcon(
  'MicIcon',
  <>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21" />
  </>,
);
export const MicOffIcon = createIcon(
  'MicOffIcon',
  <>
    <path d="M15 10V6a3 3 0 0 0-5.7-1.3M9 9v2a3 3 0 0 0 4.6 2.5" />
    <path d="M18.5 11a6.5 6.5 0 0 1-1 3.4M5.5 11a6.5 6.5 0 0 0 10.3 5.3M12 17.5V21M3 3l18 18" />
  </>,
);
export const HeadphonesIcon = createIcon(
  'HeadphonesIcon',
  <>
    <path d="M3.5 18v-5a8.5 8.5 0 0 1 17 0v5" />
    <path d="M20.5 15v3a2 2 0 0 1-2 2h-1.5v-6h3.5ZM3.5 15v3a2 2 0 0 0 2 2H7v-6H3.5Z" />
  </>,
);
export const SendIcon = createIcon('SendIcon', <path d="M4 12 20 4l-4 16-4-7-8-1Zm8 1 8-9" />);
export const PlusCircleIcon = createIcon(
  'PlusCircleIcon',
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8v8M8 12h8" />
  </>,
);
export const SmileIcon = createIcon(
  'SmileIcon',
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.01M15 9.5h.01" />
  </>,
);
export const GifIcon = createIcon(
  'GifIcon',
  <>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="M10 10.2a2 2 0 1 0 0 3.6V12H9M13 9.5v5M16 14.5v-5h2.5M16 12h2" />
  </>,
);
export const MoreIcon = createIcon(
  'MoreIcon',
  <>
    <circle cx="5.5" cy="12" r="1.5" fill="currentColor" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    <circle cx="18.5" cy="12" r="1.5" fill="currentColor" />
  </>,
);
export const ReplyIcon = createIcon('ReplyIcon', <path d="M9 7 4 12l5 5M4 12h10a6 6 0 0 1 6 6v1" />);
export const EditIcon = createIcon('EditIcon', <path d="M4 20h4L19 9l-4-4L4 16v4ZM13.5 6.5l4 4" />);
export const CompassIcon = createIcon(
  'CompassIcon',
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
  </>,
);
export const LockIcon = createIcon(
  'LockIcon',
  <>
    <rect x="5" y="10.5" width="14" height="10" rx="2" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
  </>,
);
export const InfoIcon = createIcon(
  'InfoIcon',
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5.5M12 7.5h.01" />
  </>,
);
export const WarningIcon = createIcon(
  'WarningIcon',
  <>
    <path d="M10.3 4.2 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0Z" />
    <path d="M12 9.5v4.5M12 17h.01" />
  </>,
);
export const EyeIcon = createIcon(
  'EyeIcon',
  <>
    <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="3" />
  </>,
);
export const EyeOffIcon = createIcon(
  'EyeOffIcon',
  <>
    <path d="M10.6 5.6A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.7 3.5M6.6 6.6C4 8.3 2.5 12 2.5 12S6 18.5 12 18.5a9 9 0 0 0 5.4-1.8" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M3 3l18 18" />
  </>,
);
export const UserIcon = createIcon(
  'UserIcon',
  <>
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20.5a8 8 0 0 1 16 0" />
  </>,
);
export const LinkIcon = createIcon(
  'LinkIcon',
  <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />,
);
export const ExternalLinkIcon = createIcon('ExternalLinkIcon', <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />);
export const TrashIcon = createIcon('TrashIcon', <path d="M4 7h16M10 11v6M14 11v6M5.5 7l1 12a2 2 0 0 0 2 1.8h7a2 2 0 0 0 2-1.8l1-12M9 7V4.5h6V7" />);
export const ShareIcon = createIcon('ShareIcon', <path d="M14 5l6 6-6 6M20 11h-9a7 7 0 0 0-7 7v1" />);
export const HeartIcon = createIcon('HeartIcon', <path d="M12 20s-7.5-4.6-9.2-9.3A4.9 4.9 0 0 1 12 6.2a4.9 4.9 0 0 1 9.2 4.5C19.5 15.4 12 20 12 20Z" />);
export const BookmarkIcon = createIcon('BookmarkIcon', <path d="M6.5 3.5h11v17L12 16.5l-5.5 4v-17Z" />);
export const PlayIcon = createIcon('PlayIcon', <path d="M7 4.5v15l12.5-7.5L7 4.5Z" />);
export const CopyIcon = createIcon(
  'CopyIcon',
  <>
    <rect x="8.5" y="8.5" width="11.5" height="11.5" rx="2" />
    <path d="M15.5 8.5V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.5a2 2 0 0 0 2 2h2.5" />
  </>,
);
export const LightbulbIcon = createIcon('LightbulbIcon', <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1.1 1.3 1.1 2.2h5c0-.9.5-1.7 1.1-2.2A6 6 0 0 0 12 3Z" />);
export const AlertCircleIcon = createIcon(
  'AlertCircleIcon',
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7.5V13M12 16.5h.01" />
  </>,
);
export const PipetteIcon = createIcon('PipetteIcon', <path d="m14.5 6.5 3 3M4 20l1.5-.5L16 9l-1-1L4.5 18.5 4 20ZM13.5 5.5l2-2a2.1 2.1 0 0 1 3 3l-2 2" />);
export const FileIcon = createIcon('FileIcon', <path d="M14 3.5H7a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-10L14 3.5ZM14 3.5v5h5" />);
export const DownloadIcon = createIcon('DownloadIcon', <path d="M12 4v11M7 10.5l5 5 5-5M5 20h14" />);
export const CrownIcon = createIcon('CrownIcon', <path d="m3.5 8 4.5 4 4-6.5 4 6.5 4.5-4-2 10.5h-13L3.5 8Z" />);
export const CalendarIcon = createIcon(
  'CalendarIcon',
  <>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </>,
);
export const MenuIcon = createIcon('MenuIcon', <path d="M4 6.5h16M4 12h16M4 17.5h16" />);
export const BookIcon = createIcon('BookIcon', <path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5v-15ZM5 19.5A1.5 1.5 0 0 0 6.5 21H19M9 7h6" />);
export const GridIcon = createIcon(
  'GridIcon',
  <>
    <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
    <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
    <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
  </>,
);
