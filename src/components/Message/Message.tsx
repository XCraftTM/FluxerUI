import { forwardRef, useEffect, useLayoutEffect, useRef, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Avatar } from '../Avatar/Avatar';
import './Message.css';

export interface MessageListProps extends HTMLAttributes<HTMLDivElement> {
  /**
   * Keep the view pinned to the newest message while the user is already at
   * the bottom. Defaults to true.
   */
  stickToBottom?: boolean;
  /** Content shown above the first message, e.g. a channel welcome. */
  header?: ReactNode;
  children?: ReactNode;
}

/** Scrollable message area. Messages render oldest first, top to bottom. */
export const MessageList = forwardRef<HTMLDivElement, MessageListProps>(function MessageList(
  { stickToBottom = true, header, className, children, ...rest },
  ref,
) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const atBottom = useRef(true);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      atBottom.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (el && stickToBottom && atBottom.current) el.scrollTop = el.scrollHeight;
  });

  return (
    <div
      ref={(node) => {
        scrollRef.current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) ref.current = node;
      }}
      role="log"
      aria-live="polite"
      className={cx('fx-messages', 'fx-scroll', className)}
      {...rest}
    >
      <div className="fx-messages__inner">
        {header}
        {children}
      </div>
    </div>
  );
});

export interface MessageReaction {
  emoji: ReactNode;
  count: number;
  /** The current user reacted. */
  me?: boolean;
  label?: string;
}

export interface MessageProps extends Omit<HTMLAttributes<HTMLDivElement>, 'content'> {
  author: ReactNode;
  /** Name used for the avatar fallback and alt text. Defaults to `author` when it's a string. */
  authorName?: string;
  avatarSrc?: string | null;
  /** Colour of the author's name (role colour). */
  authorColor?: string;
  /** Badges after the name, e.g. <Tag>BOT</Tag>. */
  authorTags?: ReactNode;
  /** Full timestamp shown next to the name. */
  timestamp?: ReactNode;
  /** Short time shown in the gutter of continuation messages on hover. */
  shortTime?: ReactNode;
  /** Follow-up message from the same author: no avatar or header. */
  continuation?: boolean;
  /** Mentions the current user: yellow highlight. */
  highlighted?: boolean;
  /** Shows "(edited)" after the content. */
  edited?: boolean;
  /** Greyed out while sending. */
  pending?: boolean;
  /** Red text: failed to send. */
  failed?: boolean;
  /** Message being replied to. */
  replyTo?: { author: ReactNode; content: ReactNode; avatarSrc?: string | null; authorName?: string };
  reactions?: MessageReaction[];
  onReactionClick?: (reaction: MessageReaction, index: number) => void;
  /** Toolbar shown at the top right on hover (react, reply, more...). */
  actions?: ReactNode;
  /** Called when the avatar or name is clicked, e.g. to open a profile. */
  onAuthorClick?: () => void;
  /** Extra content under the text: attachments, embeds... */
  accessories?: ReactNode;
  children?: ReactNode;
}

export const Message = forwardRef<HTMLDivElement, MessageProps>(function Message(
  {
    author,
    authorName,
    avatarSrc,
    authorColor,
    authorTags,
    timestamp,
    shortTime,
    continuation = false,
    highlighted = false,
    edited = false,
    pending = false,
    failed = false,
    replyTo,
    reactions,
    onReactionClick,
    actions,
    onAuthorClick,
    accessories,
    className,
    children,
    ...rest
  },
  ref,
) {
  const name = authorName ?? (typeof author === 'string' ? author : 'User');
  const showHeader = !continuation || Boolean(replyTo);
  const AuthorTag = onAuthorClick ? 'button' : 'span';

  return (
    <div
      ref={ref}
      role="article"
      className={cx(
        'fx-message',
        showHeader ? 'fx-message--group-start' : 'fx-message--continuation',
        highlighted && 'fx-message--highlighted',
        pending && 'fx-message--pending',
        failed && 'fx-message--failed',
        className,
      )}
      {...rest}
    >
      {replyTo ? (
        <div className="fx-message__reply">
          <span className="fx-message__reply-spine" aria-hidden="true" />
          <Avatar name={replyTo.authorName ?? (typeof replyTo.author === 'string' ? replyTo.author : 'User')} src={replyTo.avatarSrc} size={16} />
          <span className="fx-message__reply-author">{replyTo.author}</span>
          <span className="fx-message__reply-content">{replyTo.content}</span>
        </div>
      ) : null}
      <div className="fx-message__gutter">
        {showHeader ? (
          onAuthorClick ? (
            <button type="button" className="fx-message__avatar-button fx-focusable" onClick={onAuthorClick} aria-label={`Open profile of ${name}`}>
              <Avatar name={name} src={avatarSrc} size={40} />
            </button>
          ) : (
            <Avatar name={name} src={avatarSrc} size={40} />
          )
        ) : shortTime ? (
          <span className="fx-message__short-time">{shortTime}</span>
        ) : null}
      </div>
      <div className="fx-message__body">
        {showHeader ? (
          <div className="fx-message__header">
            <AuthorTag
              className={cx('fx-message__author', onAuthorClick && 'fx-message__author--button')}
              style={authorColor ? { color: authorColor } : undefined}
              {...(onAuthorClick ? { type: 'button' as const, onClick: onAuthorClick } : {})}
            >
              {author}
            </AuthorTag>
            {authorTags}
            {timestamp ? <time className="fx-message__timestamp">{timestamp}</time> : null}
          </div>
        ) : null}
        <div className="fx-message__content">
          {children}
          {edited ? <span className="fx-message__edited">(edited)</span> : null}
        </div>
        {accessories ? <div className="fx-message__accessories">{accessories}</div> : null}
        {reactions && reactions.length > 0 ? (
          <div className="fx-message__reactions">
            {reactions.map((reaction, index) => (
              <button
                key={index}
                type="button"
                aria-pressed={Boolean(reaction.me)}
                aria-label={reaction.label}
                className={cx('fx-reaction', 'fx-focusable', reaction.me && 'fx-reaction--me')}
                onClick={() => onReactionClick?.(reaction, index)}
              >
                <span className="fx-reaction__emoji">{reaction.emoji}</span>
                <span className="fx-reaction__count">{reaction.count}</span>
              </button>
            ))}
          </div>
        ) : null}
      </div>
      {actions ? <div className="fx-message__actions">{actions}</div> : null}
    </div>
  );
});

export interface MessageDividerProps extends HTMLAttributes<HTMLDivElement> {
  /** "date" for a day separator, "new" for the red unread marker. */
  variant?: 'date' | 'new';
  children?: ReactNode;
}

export function MessageDivider({ variant = 'date', className, children, ...rest }: MessageDividerProps) {
  return (
    <div role="separator" className={cx('fx-message-divider', `fx-message-divider--${variant}`, className)} {...rest}>
      {children ? <span className="fx-message-divider__label">{children}</span> : null}
    </div>
  );
}

export interface SystemMessageProps extends HTMLAttributes<HTMLDivElement> {
  icon?: ReactNode;
  timestamp?: ReactNode;
  children: ReactNode;
}

/** A line for events such as "Alex joined the server". */
export function SystemMessage({ icon, timestamp, className, children, ...rest }: SystemMessageProps) {
  return (
    <div className={cx('fx-system-message', className)} {...rest}>
      <span className="fx-system-message__icon">{icon ?? '→'}</span>
      <span className="fx-system-message__text">{children}</span>
      {timestamp ? <time className="fx-message__timestamp">{timestamp}</time> : null}
    </div>
  );
}

export interface MessageActionsProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

/** Container for the hover toolbar; put small IconButtons inside. */
export function MessageActions({ className, children, ...rest }: MessageActionsProps) {
  return (
    <div role="toolbar" className={cx('fx-message-toolbar', className)} {...rest}>
      {children}
    </div>
  );
}

export interface ChannelWelcomeProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  icon?: ReactNode;
  title: ReactNode;
  children?: ReactNode;
}

/** The big "Welcome to #channel" block at the start of a channel. */
export function ChannelWelcome({ icon, title, className, children, ...rest }: ChannelWelcomeProps) {
  return (
    <div className={cx('fx-channel-welcome', className)} {...rest}>
      {icon ? <div className="fx-channel-welcome__icon">{icon}</div> : null}
      <h2 className="fx-channel-welcome__title">{title}</h2>
      {children ? <p className="fx-channel-welcome__text">{children}</p> : null}
    </div>
  );
}
