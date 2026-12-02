import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react';
import { CloseIcon, PlusCircleIcon } from '../../icons/Icon';
import { cx } from '../../utils/cx';
import './Composer.css';

export interface ComposerProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'defaultValue' | 'onChange' | 'children'> {
  /** Controlled text. */
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /**
   * Called on Enter (Shift+Enter inserts a newline) with the trimmed text.
   * The input clears itself after sending when uncontrolled.
   */
  onSend?: (value: string) => void;
  /** Button on the left, e.g. upload. Defaults to a "+" button; pass null to hide. */
  leading?: ReactNode;
  /** Buttons on the right (GIF, emoji, send...). */
  trailing?: ReactNode;
  /** Shows a "Replying to X" bar above the input. */
  replyingTo?: ReactNode;
  onCancelReply?: () => void;
  /** Content under the input, e.g. a <TypingIndicator>. */
  footer?: ReactNode;
  /** Max height before the input scrolls, in px. Defaults to 50% of the viewport. */
  maxHeight?: number;
  onLeadingClick?: () => void;
  /** Class for the outer wrapper (`className` goes on the textarea). */
  wrapperClassName?: string;
}

/** The chat input at the bottom of a channel. Grows with its content. */
export const Composer = forwardRef<HTMLTextAreaElement, ComposerProps>(function Composer(
  {
    value,
    defaultValue = '',
    onValueChange,
    onSend,
    leading,
    trailing,
    replyingTo,
    onCancelReply,
    footer,
    maxHeight,
    onLeadingClick,
    placeholder = 'Message',
    disabled,
    wrapperClassName,
    className,
    onKeyDown,
    ...rest
  },
  ref,
) {
  const [inner, setInner] = useState(defaultValue);
  const text = value ?? inner;
  const areaRef = useRef<HTMLTextAreaElement>(null);
  useImperativeHandle(ref, () => areaRef.current as HTMLTextAreaElement);

  const resize = useCallback(() => {
    const el = areaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const limit = maxHeight ?? window.innerHeight * 0.5;
    el.style.height = `${Math.min(el.scrollHeight, limit)}px`;
    el.style.overflowY = el.scrollHeight > limit ? 'auto' : 'hidden';
  }, [maxHeight]);

  useLayoutEffect(resize, [text, resize]);

  // Re-measure when the width changes (wrapping changes the needed height).
  useEffect(() => {
    const el = areaRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    let lastWidth = -1; // the first callback always re-measures
    const observer = new ResizeObserver(() => {
      if (el.clientWidth !== lastWidth) {
        lastWidth = el.clientWidth;
        resize();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [resize]);

  const setText = (next: string) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault();
      const trimmed = text.trim();
      if (!trimmed || !onSend) return;
      onSend(trimmed);
      if (value === undefined) setInner('');
    }
    if (event.key === 'Escape' && replyingTo && onCancelReply) onCancelReply();
  };

  const leadingNode =
    leading === undefined ? (
      <button type="button" className="fx-composer__button fx-focusable" aria-label="Upload a file" onClick={onLeadingClick} disabled={disabled}>
        <PlusCircleIcon />
      </button>
    ) : (
      leading
    );

  return (
    <div className={cx('fx-composer', disabled && 'fx-composer--disabled', wrapperClassName)}>
      {replyingTo ? (
        <div className="fx-composer__reply">
          <span className="fx-composer__reply-text">
            Replying to <strong>{replyingTo}</strong>
          </span>
          {onCancelReply ? (
            <button type="button" className="fx-composer__reply-cancel fx-focusable" aria-label="Cancel reply" onClick={onCancelReply}>
              <CloseIcon size={16} />
            </button>
          ) : null}
        </div>
      ) : null}
      <div className={cx('fx-composer__box', replyingTo ? 'fx-composer__box--attached' : null)}>
        {leadingNode ? <div className="fx-composer__leading">{leadingNode}</div> : null}
        <textarea
          ref={areaRef}
          rows={1}
          value={text}
          placeholder={placeholder}
          disabled={disabled}
          aria-label={typeof placeholder === 'string' ? placeholder : 'Message'}
          className={cx('fx-composer__input', className)}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={handleKeyDown}
          {...rest}
        />
        {trailing ? <div className="fx-composer__trailing">{trailing}</div> : null}
      </div>
      <div className="fx-composer__footer">{footer}</div>
    </div>
  );
});

export interface ComposerButtonProps {
  icon: ReactNode;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  /** Highlight with the brand colour (e.g. the Send button when there is text). */
  primary?: boolean;
}

/** An icon button styled for the composer's left and right slots. */
export function ComposerButton({ icon, label, onClick, disabled, primary }: ComposerButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={cx('fx-composer__button', 'fx-focusable', primary && 'fx-composer__button--primary')}
    >
      {icon}
    </button>
  );
}

export interface TypingIndicatorProps {
  /** Names of people typing. */
  users: string[];
}

/** "Alex is typing..." with animated dots. Renders nothing when nobody types. */
export function TypingIndicator({ users }: TypingIndicatorProps) {
  if (users.length === 0) return null;
  let text: ReactNode;
  if (users.length === 1) text = <><strong>{users[0]}</strong> is typing…</>;
  else if (users.length === 2) text = <><strong>{users[0]}</strong> and <strong>{users[1]}</strong> are typing…</>;
  else if (users.length === 3)
    text = <><strong>{users[0]}</strong>, <strong>{users[1]}</strong> and <strong>{users[2]}</strong> are typing…</>;
  else text = 'Several people are typing…';
  return (
    <div className="fx-typing" aria-live="polite">
      <span className="fx-typing__dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span className="fx-typing__text">{text}</span>
    </div>
  );
}
