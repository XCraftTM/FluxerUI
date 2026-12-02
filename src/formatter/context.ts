import { createContext, useContext, type ReactNode } from 'react';
import type { FluxerChannel, FluxerMessageData, FluxerProfile, FluxerRole, FluxerUser } from './types';

/**
 * Everything the formatter needs to resolve IDs into names, build media URLs
 * and react to clicks. Pass it to <FluxerMessage> or wrap many messages in a
 * <FormatterProvider>.
 */
export interface FormatterOptions {
  /**
   * Base URL of the instance's media server, used to turn avatar / emoji
   * hashes into image URLs: `${mediaEndpoint}/avatars/${userId}/${hash}.webp`.
   * Values that are already full URLs are used as-is.
   */
  mediaEndpoint?: string;
  /** Known users by id, for <@id> mentions (message.mentions is used too). */
  users?: Record<string, FluxerUser>;
  channels?: Record<string, FluxerChannel>;
  roles?: Record<string, FluxerRole>;
  /** The viewer's user id: mentions of it are highlighted. */
  currentUserId?: string;
  /** Extra profile data for the profile card. */
  getProfile?: (user: FluxerUser) => FluxerProfile | undefined;
  /** Called when a channel mention is clicked. */
  onChannelClick?: (channel: FluxerChannel | { id: string; name?: string }) => void;
  /** Called before a link opens. Return false to cancel (e.g. to show a warning). */
  onLinkClick?: (url: string) => boolean | void;
  /** Optional syntax highlighter for code blocks. */
  highlight?: (code: string, language: string) => ReactNode;
  /** Locale for timestamps. Defaults to the browser's. */
  locale?: string;
  /** Show the profile card when a user is clicked. Defaults to true. */
  profileCards?: boolean;
  /** Called to fetch a referenced message for reply previews. */
  getMessage?: (id: string) => FluxerMessageData | undefined;
}

export const FormatterContext = createContext<FormatterOptions>({});

export function useFormatter(): FormatterOptions {
  return useContext(FormatterContext);
}

function isUrl(value: string) {
  return /^(https?:|data:|blob:)/.test(value);
}

function joinUrl(base: string, path: string) {
  return `${base.replace(/\/+$/, '')}/${path}`;
}

/** Resolves a user's avatar to a URL, or null to use the initials fallback. */
export function avatarUrl(user: Pick<FluxerUser, 'id' | 'avatar'>, options: FormatterOptions, size = 80): string | null {
  if (!user.avatar) return null;
  if (isUrl(user.avatar)) return user.avatar;
  if (!options.mediaEndpoint) return null;
  return joinUrl(options.mediaEndpoint, `avatars/${user.id}/${user.avatar}.webp?size=${size}`);
}

/** Resolves a custom emoji id to an image URL. */
export function emojiUrl(id: string, animated: boolean, options: FormatterOptions): string | null {
  if (!options.mediaEndpoint) return null;
  return joinUrl(options.mediaEndpoint, `emojis/${id}.${animated ? 'gif' : 'webp'}?size=48`);
}

/** Converts an integer colour (0xRRGGBB) or CSS string to a CSS colour. */
export function cssColor(value: number | string | null | undefined): string | undefined {
  if (value == null || value === 0) return undefined;
  if (typeof value === 'string') return value;
  return `#${value.toString(16).padStart(6, '0')}`;
}

export function displayName(user: FluxerUser) {
  return user.global_name || user.username;
}
