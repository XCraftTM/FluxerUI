import { forwardRef, useMemo, useRef, useState, type ReactNode } from 'react';
import { Tag } from '../components/Badge/Badge';
import { Message, type MessageProps, type MessageReaction } from '../components/Message/Message';
import { Attachments } from './Attachments';
import { avatarUrl, cssColor, displayName, emojiUrl, FormatterContext, useFormatter, type FormatterOptions } from './context';
import { Embed } from './Embed';
import { Markdown, formatTimestamp } from './Markdown';
import { MessageComponents, type MessageActionHandler } from './MessageComponents';
import { ProfilePopover } from './ProfileCard';
import type { FluxerMessageData, FluxerReaction } from './types';
import { ImageViewer, type ViewerImage } from '../components/ImageViewer/ImageViewer';
import { MediaViewerContext } from './viewer';
import './Formatter.css';

export interface FluxerMessageProps
  extends Omit<MessageProps, 'author' | 'children' | 'reactions' | 'replyTo' | 'accessories' | 'timestamp' | 'onReactionClick' | 'actions'> {
  /** The message object, in Fluxer API format. Also accepts a JSON string. */
  message: FluxerMessageData | string;
  /** Resolution and click handling. Merged over any surrounding <FormatterProvider>. */
  options?: FormatterOptions;
  /** Hover toolbar (e.g. <MessageActions> with IconButtons). */
  toolbar?: ReactNode;
  /** Handlers for buttons, keyed by custom_id. */
  actions?: Record<string, MessageActionHandler>;
  /** Fallback handler for buttons without a matching entry in `actions`. */
  onAction?: MessageActionHandler;
  /** Called when a reaction is clicked. */
  onReactionClick?: (reaction: FluxerReaction, index: number) => void;
  /** Rendered when `message` is a string that is not valid JSON. */
  renderError?: (error: Error) => ReactNode;
}

function parseMessage(input: FluxerMessageData | string): FluxerMessageData {
  if (typeof input !== 'string') return input;
  const parsed = JSON.parse(input) as FluxerMessageData;
  if (!parsed || typeof parsed !== 'object' || !parsed.author) throw new Error('The JSON must be a message object with an "author".');
  return parsed;
}

function formatMessageTime(iso: string | undefined, locale?: string) {
  if (!iso) return { full: undefined, short: undefined };
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return { full: undefined, short: undefined };
  const now = new Date();
  const time = date.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  let full: string;
  if (date.toDateString() === now.toDateString()) full = `Today at ${time}`;
  else if (date.toDateString() === yesterday.toDateString()) full = `Yesterday at ${time}`;
  else full = `${date.toLocaleDateString(locale, { day: '2-digit', month: '2-digit', year: 'numeric' })} ${time}`;
  return { full, short: time };
}

/**
 * Renders a Fluxer message object (as returned by the API) as a full chat
 * message: avatar, name, Markdown content, mentions, embeds, attachments,
 * reactions, reply preview, buttons and a profile card on click.
 */
export const FluxerMessage = forwardRef<HTMLDivElement, FluxerMessageProps>(function FluxerMessage(
  { message: input, options: localOptions, actions, onAction, onReactionClick, renderError, highlighted, toolbar, ...messageProps },
  ref,
) {
  const parent = useFormatter();
  const [profileOpen, setProfileOpen] = useState(false);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const anchorRef = useRef<HTMLElement | null>(null);

  const parsed = useMemo(() => {
    try {
      return { message: parseMessage(input), error: null };
    } catch (error) {
      return { message: null, error: error as Error };
    }
  }, [input]);

  const message = parsed.message;
  const options = useMemo<FormatterOptions>(() => {
    const merged = { ...parent, ...localOptions };
    const users = { ...merged.users };
    for (const user of message?.mentions ?? []) users[user.id] ??= user;
    if (message?.author) users[message.author.id] ??= message.author;
    return { ...merged, users };
  }, [parent, localOptions, message]);

  // Every image/video in the message, so the viewer can browse between them.
  const media = useMemo<ViewerImage[]>(() => {
    const list: ViewerImage[] = [];
    for (const a of message?.attachments ?? []) {
      const src = a.proxy_url ?? a.url;
      if (a.content_type?.startsWith('image/')) list.push({ src, filename: a.filename, alt: a.description ?? a.filename, originalUrl: a.url });
    }
    for (const e of message?.embeds ?? []) {
      const image = e.image?.proxy_url ?? e.image?.url;
      const thumb = e.thumbnail?.proxy_url ?? e.thumbnail?.url;
      if (image) list.push({ src: image, alt: e.image?.description ?? e.title ?? undefined, originalUrl: e.image?.url });
      else if (thumb) list.push({ src: thumb, alt: e.title ?? undefined, originalUrl: e.thumbnail?.url });
    }
    return list;
  }, [message]);
  const openMedia = useMemo(
    () => (src: string) => {
      const index = media.findIndex((item) => item.src === src || item.originalUrl === src);
      setViewerIndex(index === -1 ? 0 : index);
    },
    [media],
  );

  if (!message) {
    return renderError ? <>{renderError(parsed.error!)}</> : <div className="fx-formatter-error">Invalid message: {parsed.error?.message}</div>;
  }

  const { author } = message;
  const name = message.member?.nick || displayName(author);
  const color = cssColor(message.member?.color);
  const time = formatMessageTime(message.timestamp, options.locale);
  const mentionsMe =
    highlighted ??
    Boolean(
      message.mention_everyone ||
        (options.currentUserId && message.mentions?.some((user) => user.id === options.currentUserId)) ||
        (options.currentUserId && message.content?.includes(`<@${options.currentUserId}>`)),
    );

  const referenced =
    message.referenced_message ?? (message.message_reference?.message_id ? options.getMessage?.(message.message_reference.message_id) : undefined);

  const reactions: MessageReaction[] | undefined = message.reactions?.map((reaction) => {
    const src = reaction.emoji.id ? emojiUrl(reaction.emoji.id, Boolean(reaction.emoji.animated), options) : null;
    return {
      emoji: src ? <img className="fx-md__emoji" src={src} alt={reaction.emoji.name} /> : reaction.emoji.name,
      count: reaction.count,
      me: reaction.me,
      label: `${reaction.emoji.name}: ${reaction.count}`,
    };
  });

  const hasAccessories = Boolean(message.embeds?.length || message.attachments?.length || message.components?.length);

  return (
    <FormatterContext.Provider value={options}>
      <MediaViewerContext.Provider value={media.length ? openMedia : null}>
      <Message
        ref={ref}
        onClickCapture={(event) => {
          const target = (event.target as Element).closest<HTMLElement>('.fx-message__avatar-button, .fx-message__author');
          if (target) anchorRef.current = target;
          messageProps.onClickCapture?.(event);
        }}
        author={name}
        authorName={name}
        avatarSrc={avatarUrl(author, options)}
        authorColor={color}
        authorTags={author.bot ? <Tag>{author.system ? 'System' : 'Bot'}</Tag> : undefined}
        timestamp={time.full}
        shortTime={time.short}
        edited={Boolean(message.edited_timestamp)}
        highlighted={mentionsMe}
        onAuthorClick={options.profileCards === false ? undefined : () => setProfileOpen(true)}
        replyTo={
          referenced
            ? {
                author: referenced.member?.nick || displayName(referenced.author),
                authorName: displayName(referenced.author),
                avatarSrc: avatarUrl(referenced.author, options, 32),
                content: referenced.content ? (
                  <Markdown inline>{referenced.content.split('\n')[0]}</Markdown>
                ) : (
                  <em>Click to see attachment</em>
                ),
              }
            : message.message_reference?.message_id
              ? { author: '', content: <em>Original message was deleted</em> }
              : undefined
        }
        reactions={reactions}
        actions={toolbar}
        onReactionClick={onReactionClick ? (_, index) => onReactionClick(message.reactions![index], index) : undefined}
        accessories={
          hasAccessories ? (
            <>
              {message.attachments?.length ? <Attachments attachments={message.attachments} /> : null}
              {message.embeds?.map((embed, index) => <Embed key={index} embed={embed} />)}
              {message.components?.length ? (
                <MessageComponents rows={message.components} message={message} actions={actions} onAction={onAction} />
              ) : null}
            </>
          ) : undefined
        }
        {...messageProps}
      >
        {message.content ? <Markdown>{message.content}</Markdown> : null}
      </Message>
      <ProfilePopover user={author} open={profileOpen} onClose={() => setProfileOpen(false)} anchorRef={anchorRef} />
      <ImageViewer
        open={viewerIndex !== null}
        images={media}
        index={viewerIndex ?? 0}
        onIndexChange={setViewerIndex}
        onClose={() => setViewerIndex(null)}
      />
      </MediaViewerContext.Provider>
    </FormatterContext.Provider>
  );
});

export interface FormatterProviderProps extends FormatterOptions {
  children: ReactNode;
}

/** Shares formatter options (users, channels, roles, media endpoint...) with every message inside. */
export function FormatterProvider({ children, ...options }: FormatterProviderProps) {
  const parent = useFormatter();
  const value = useMemo(() => ({ ...parent, ...options }), [parent, options]);
  return <FormatterContext.Provider value={value}>{children}</FormatterContext.Provider>;
}

export { formatTimestamp };
