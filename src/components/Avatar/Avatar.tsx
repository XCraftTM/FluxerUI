import { forwardRef, useId, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './Avatar.css';

export type PresenceStatus = 'online' | 'idle' | 'dnd' | 'invisible' | 'offline';

const statusLabels: Record<PresenceStatus, string> = {
  online: 'Online',
  idle: 'Idle',
  dnd: 'Do Not Disturb',
  invisible: 'Invisible',
  offline: 'Offline',
};

/** The variant of the status badge: a dot, a phone (online on mobile) or a typing pill. */
type StatusShape = 'dot' | 'mobile' | 'typing';

interface StatusGeometry {
  shape: StatusShape;
  width: number;
  height: number;
}

function statusGeometry(dot: number, shape: StatusShape): StatusGeometry {
  if (shape === 'mobile') return { shape, width: Math.round(dot * 0.8), height: Math.round(dot * 1.25) };
  if (shape === 'typing') return { shape, width: Math.round(dot * 2.4), height: dot };
  return { shape, width: dot, height: dot };
}

export interface StatusIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
  status: PresenceStatus;
  /** Height in px (the dot's diameter). Defaults to 10. */
  size?: number;
  /** Show a phone instead of a dot (online from a mobile device). */
  mobile?: boolean;
  /** Show an animated typing pill instead of a dot. */
  typing?: boolean;
}

function StatusGlyph({ status, geometry }: { status: PresenceStatus; geometry: StatusGeometry }) {
  const maskId = `fx-status-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const { width: w, height: h, shape } = geometry;

  if (shape === 'typing') {
    const r = h / 2;
    const dotR = h * 0.14;
    return (
      <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-hidden="true">
        <rect width={w} height={h} rx={r} fill="currentColor" />
        {[0.3, 0.5, 0.7].map((x, i) => (
          <circle key={x} className="fx-status__typing-dot" style={{ animationDelay: `${i * 0.15}s` }} cx={w * x} cy={r} r={dotR} fill="#fff" />
        ))}
      </svg>
    );
  }

  if (shape === 'mobile') {
    const pad = Math.max(1.5, w * 0.16);
    return (
      <svg viewBox={`0 0 ${w} ${h}`} width={w} height={h} aria-hidden="true">
        <mask id={maskId}>
          <rect width={w} height={h} rx={w * 0.22} fill="#fff" />
          <rect x={pad} y={pad} width={w - pad * 2} height={h - pad * 3.2} rx={1} fill="#000" />
          <circle cx={w / 2} cy={h - pad * 1.1} r={pad * 0.5} fill="#000" />
        </mask>
        <rect className="fx-status__backdrop" width={w} height={h} rx={w * 0.22} />
        <rect width={w} height={h} rx={w * 0.22} fill="currentColor" mask={`url(#${maskId})`} />
      </svg>
    );
  }

  let cutout: ReactNode = null;
  if (status === 'idle') cutout = <circle cx="3.5" cy="3.5" r="3.6" fill="#000" />;
  else if (status === 'dnd') cutout = <rect x="2.6" y="4.1" width="4.8" height="1.8" rx="0.9" fill="#000" />;
  else if (status === 'offline' || status === 'invisible') cutout = <circle cx="5" cy="5" r="2.5" fill="#000" />;
  return (
    <svg viewBox="0 0 10 10" width={w} height={h} aria-hidden="true">
      <mask id={maskId}>
        <circle cx="5" cy="5" r="5" fill="#fff" />
        {cutout}
      </mask>
      <circle className="fx-status__backdrop" cx="5" cy="5" r="5" />
      <circle cx="5" cy="5" r="5" fill="currentColor" mask={`url(#${maskId})`} />
    </svg>
  );
}

/** A coloured presence badge: online, idle, do not disturb, invisible or offline. */
export function StatusIndicator({ status, size = 10, mobile = false, typing = false, className, style, ...rest }: StatusIndicatorProps) {
  const geometry = statusGeometry(size, typing ? 'typing' : mobile && status === 'online' ? 'mobile' : 'dot');
  return (
    <span
      role="img"
      aria-label={typing ? `${statusLabels[status]}, typing` : mobile ? `${statusLabels[status]} on mobile` : statusLabels[status]}
      className={cx('fx-status', `fx-status--${status}`, className)}
      style={{ width: geometry.width, height: geometry.height, ...style }}
      {...rest}
    >
      <StatusGlyph status={status} geometry={geometry} />
    </span>
  );
}

export type AvatarSize = 16 | 20 | 24 | 32 | 36 | 40 | 48 | 56 | 80 | 96 | 120;

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  /** Image URL. Falls back to initials when missing or broken. */
  src?: string | null;
  /** Used for the alt text, the initials and the fallback colour. */
  name: string;
  /** Diameter in px. */
  size?: AvatarSize | number;
  /** Shows a presence badge cut into the bottom-right corner. */
  status?: PresenceStatus;
  /** Show the status as a phone (online on mobile). */
  mobile?: boolean;
  /** Show the status as a typing pill. */
  typing?: boolean;
  /** Rounded square instead of a circle (used for servers). */
  shape?: 'circle' | 'squircle';
  /** Override the fallback background colour. */
  color?: string;
  /** Custom fallback content instead of initials (e.g. a logo). */
  fallback?: ReactNode;
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const fallbackHues = [242, 278, 198, 152, 12, 330, 45, 175];
/** A stable colour derived from a name, used when there is no avatar image. */
export function colorFromName(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) | 0;
  return `hsl(${fallbackHues[Math.abs(hash) % fallbackHues.length]} 55% 50%)`;
}

/** Builds an SVG mask (as a data URL) that cuts a gap around the status badge. */
function avatarMask(size: number, shape: 'circle' | 'squircle', geometry: StatusGeometry | null): string | undefined {
  if (!geometry) return undefined;
  const gap = Math.max(2, Math.round(size * 0.05));
  const base =
    shape === 'circle'
      ? `<circle cx='${size / 2}' cy='${size / 2}' r='${size / 2}' fill='white'/>`
      : `<rect width='${size}' height='${size}' rx='${size * 0.3}' fill='white'/>`;
  const { width: w, height: h } = geometry;
  const x = size - w - gap;
  const y = size - h - gap;
  const radius = geometry.shape === 'mobile' ? w * 0.22 + gap : h / 2 + gap;
  const cut = `<rect x='${x}' y='${y}' width='${w + gap * 2}' height='${h + gap * 2}' rx='${radius}' fill='black'/>`;
  // CSS masks read alpha, so the cut-out is done with an SVG <mask> to make it truly transparent.
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='${size}' height='${size}' viewBox='0 0 ${size} ${size}'>` +
    `<defs><mask id='m'>${base}${cut}</mask></defs>` +
    `<rect width='${size}' height='${size}' fill='white' mask='url(#m)'/></svg>`;
  return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
}

export const Avatar = forwardRef<HTMLDivElement, AvatarProps>(function Avatar(
  { src, name, size = 40, status, mobile = false, typing = false, shape = 'circle', color, fallback, className, style, ...rest },
  ref,
) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const showImage = Boolean(src) && failedSrc !== src;
  const dot = Math.max(8, Math.round(size * 0.28));
  const statusShape: StatusShape = typing ? 'typing' : mobile && status === 'online' ? 'mobile' : 'dot';
  const geometry = status ? statusGeometry(dot, statusShape) : null;
  const mask = avatarMask(size, shape, geometry);
  const mediaStyle: CSSProperties = {
    ...(showImage ? null : { background: color ?? colorFromName(name) }),
    ...(mask ? { WebkitMaskImage: mask, maskImage: mask } : null),
  };

  return (
    <div
      ref={ref}
      className={cx('fx-avatar', `fx-avatar--${shape}`, className)}
      style={{ width: size, height: size, fontSize: Math.max(8, Math.round(size * 0.38)), ...style }}
      {...rest}
    >
      <div className="fx-avatar__media" style={mediaStyle}>
        {showImage ? (
          <img className="fx-avatar__img" src={src as string} alt={name} onError={() => setFailedSrc(src as string)} />
        ) : (
          <span className="fx-avatar__initials" aria-label={name} role="img">
            {fallback ?? initials(name)}
          </span>
        )}
      </div>
      {status ? (
        <StatusIndicator className="fx-avatar__status" status={status} size={dot} mobile={mobile} typing={typing} />
      ) : null}
    </div>
  );
});

export interface AvatarStackProps extends HTMLAttributes<HTMLDivElement> {
  users: { name: string; src?: string | null; color?: string }[];
  /** How many avatars to show before the "+N" counter. Defaults to 3. */
  max?: number;
  size?: number;
}

/** Overlapping avatars with an overflow counter, e.g. for reactions or voice channels. */
export function AvatarStack({ users, max = 3, size = 32, className, style, ...rest }: AvatarStackProps) {
  const visible = users.slice(0, max);
  const extra = users.length - visible.length;
  const overlap = Math.round(size * 0.3);
  return (
    <div className={cx('fx-avatar-stack', className)} style={{ ['--fx-stack-overlap' as string]: `${overlap}px`, ...style }} {...rest}>
      {visible.map((user, index) => (
        <Avatar key={`${user.name}-${index}`} className="fx-avatar-stack__item" name={user.name} src={user.src} color={user.color} size={size} />
      ))}
      {extra > 0 ? (
        <span className="fx-avatar-stack__more" style={{ width: size, height: size, fontSize: Math.max(9, Math.round(size * 0.34)) }}>
          +{extra}
        </span>
      ) : null}
    </div>
  );
}

export interface GroupAvatarProps extends HTMLAttributes<HTMLDivElement> {
  /** Two or more members; the first two are drawn. */
  users: { name: string; src?: string | null; color?: string }[];
  size?: number;
  status?: PresenceStatus;
  typing?: boolean;
}

/** Two overlapping avatars in one square, used for group DMs. */
export function GroupAvatar({ users, size = 40, status, typing, className, style, ...rest }: GroupAvatarProps) {
  const inner = Math.round(size * 0.66);
  const [first, second] = users;
  const dot = Math.max(8, Math.round(size * 0.28));
  const geometry = status ? statusGeometry(dot, typing ? 'typing' : 'dot') : null;
  const mask = avatarMask(inner, 'circle', geometry ? { ...geometry, width: geometry.width * 0.9, height: geometry.height * 0.9 } : null);
  return (
    <div className={cx('fx-group-avatar', className)} style={{ width: size, height: size, ...style }} {...rest}>
      {first ? <Avatar className="fx-group-avatar__back" name={first.name} src={first.src} color={first.color} size={inner} /> : null}
      {second ? (
        <Avatar
          className="fx-group-avatar__front"
          name={second.name}
          src={second.src}
          color={second.color}
          size={inner}
          style={mask ? { WebkitMaskImage: mask, maskImage: mask } : undefined}
        />
      ) : null}
      {status ? <StatusIndicator className="fx-avatar__status" status={status} size={dot} typing={typing} /> : null}
    </div>
  );
}
