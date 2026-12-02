/**
 * Message data shapes accepted by <FluxerMessage>.
 *
 * Field names follow the Fluxer API (snake_case) so a message object from the
 * API can be passed straight in. Everything except `content` is optional.
 * `components` is a FluxerUI extension for interactive buttons.
 */

export interface FluxerUser {
  id: string;
  username: string;
  global_name?: string | null;
  /** Avatar hash from the API, or a full image URL. */
  avatar?: string | null;
  /** Fallback colour as an integer (0xRRGGBB) when there is no avatar. */
  avatar_color?: number | null;
  bot?: boolean;
  system?: boolean;
}

export interface FluxerEmbedAuthor {
  name: string;
  url?: string | null;
  icon_url?: string | null;
}

export interface FluxerEmbedFooter {
  text: string;
  icon_url?: string | null;
}

export interface FluxerEmbedMedia {
  url: string;
  proxy_url?: string | null;
  width?: number | null;
  height?: number | null;
  content_type?: string | null;
  description?: string | null;
}

export interface FluxerEmbedField {
  name: string;
  value: string;
  inline?: boolean;
}

export interface FluxerEmbed {
  type?: 'rich' | 'image' | 'video' | 'gifv' | 'link' | 'article' | string;
  url?: string | null;
  title?: string | null;
  /** Integer colour (0xRRGGBB) for the left bar. */
  color?: number | null;
  /** ISO timestamp shown in the footer. */
  timestamp?: string | null;
  description?: string | null;
  author?: FluxerEmbedAuthor | null;
  image?: FluxerEmbedMedia | null;
  thumbnail?: FluxerEmbedMedia | null;
  footer?: FluxerEmbedFooter | null;
  fields?: FluxerEmbedField[] | null;
  provider?: { name?: string | null; url?: string | null } | null;
  video?: FluxerEmbedMedia | null;
}

export interface FluxerAttachment {
  id: string;
  filename: string;
  url: string;
  proxy_url?: string | null;
  content_type?: string | null;
  size?: number;
  width?: number | null;
  height?: number | null;
  description?: string | null;
  /** Shown blurred until clicked. */
  spoiler?: boolean;
}

export interface FluxerReaction {
  emoji: { id?: string | null; name: string; animated?: boolean };
  count: number;
  me?: boolean;
}

export type FluxerButtonStyle = 'primary' | 'secondary' | 'success' | 'danger' | 'link';

export interface FluxerButtonComponent {
  type: 'button';
  style?: FluxerButtonStyle;
  label?: string;
  /** Unicode emoji or a custom emoji `{ id, name }`. */
  emoji?: string | { id?: string; name: string; animated?: boolean };
  /** Looked up in the `actions` prop when clicked. */
  custom_id?: string;
  /** For style "link": opens this URL instead of running an action. */
  url?: string;
  disabled?: boolean;
}

export interface FluxerActionRow {
  type: 'action_row';
  components: FluxerButtonComponent[];
}

export interface FluxerMessageReference {
  message_id?: string | null;
  channel_id?: string | null;
  guild_id?: string | null;
}

export interface FluxerMessageData {
  id?: string;
  channel_id?: string;
  author: FluxerUser;
  content?: string;
  /** ISO timestamp. */
  timestamp?: string;
  edited_timestamp?: string | null;
  pinned?: boolean;
  mention_everyone?: boolean;
  /** Users mentioned in the content, used to resolve <@id>. */
  mentions?: FluxerUser[];
  mention_roles?: string[];
  embeds?: FluxerEmbed[];
  attachments?: FluxerAttachment[];
  reactions?: FluxerReaction[];
  message_reference?: FluxerMessageReference | null;
  /** The message being replied to, if you have it. */
  referenced_message?: FluxerMessageData | null;
  /** FluxerUI extension: rows of interactive buttons. */
  components?: FluxerActionRow[];
  /** Display-only extras for the author (role colour, member nickname...). */
  member?: { nick?: string | null; color?: number | string | null; roles?: string[] } | null;
}

export interface FluxerRole {
  id: string;
  name: string;
  /** Integer (0xRRGGBB) or CSS colour. */
  color?: number | string | null;
}

export interface FluxerChannel {
  id: string;
  name: string;
}

/** Extra profile info shown in the profile card. */
export interface FluxerProfile {
  bio?: string | null;
  pronouns?: string | null;
  /** Integer or CSS colour for the banner. */
  banner_color?: number | string | null;
  banner_url?: string | null;
  status?: 'online' | 'idle' | 'dnd' | 'invisible' | 'offline';
  custom_status?: string | null;
  roles?: FluxerRole[];
  member_since?: string | null;
}
