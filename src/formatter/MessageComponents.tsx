import { useState } from 'react';
import { Button, type ButtonVariant } from '../components/Button/Button';
import { ExternalLinkIcon } from '../icons/Icon';
import { emojiUrl, useFormatter } from './context';
import type { FluxerActionRow, FluxerButtonComponent, FluxerMessageData } from './types';

export interface MessageActionContext {
  /** The button's custom_id. */
  customId: string;
  button: FluxerButtonComponent;
  message: FluxerMessageData;
}

/**
 * A function run when a button is clicked. Return a promise to show a loading
 * state until it settles.
 */
export type MessageActionHandler = (context: MessageActionContext) => void | Promise<unknown>;

const variantFor: Record<string, ButtonVariant> = {
  primary: 'primary',
  secondary: 'secondary',
  success: 'success',
  danger: 'danger',
  link: 'secondary',
};

function safeUrl(url: string | undefined) {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.href : undefined;
  } catch {
    return undefined;
  }
}

function ComponentButton({
  button,
  message,
  actions,
  onAction,
}: {
  button: FluxerButtonComponent;
  message: FluxerMessageData;
  actions?: Record<string, MessageActionHandler>;
  onAction?: MessageActionHandler;
}) {
  const options = useFormatter();
  const [pending, setPending] = useState(false);
  const emoji =
    typeof button.emoji === 'string' ? (
      <span className="fx-components__emoji">{button.emoji}</span>
    ) : button.emoji?.id && emojiUrl(button.emoji.id, Boolean(button.emoji.animated), options) ? (
      <img className="fx-components__emoji-img" src={emojiUrl(button.emoji.id, Boolean(button.emoji.animated), options)!} alt={button.emoji.name} />
    ) : button.emoji ? (
      <span className="fx-components__emoji">:{button.emoji.name}:</span>
    ) : undefined;

  if (button.style === 'link') {
    const href = safeUrl(button.url);
    return (
      <a
        className="fx-button fx-button--secondary fx-button--sm fx-focusable fx-components__link"
        href={href}
        target="_blank"
        rel="noreferrer noopener"
        aria-disabled={button.disabled || !href || undefined}
        onClick={(event) => {
          if (button.disabled || !href || options.onLinkClick?.(href) === false) event.preventDefault();
        }}
      >
        <span className="fx-button__content">
          {emoji ? <span className="fx-button__icon">{emoji}</span> : null}
          {button.label ? <span className="fx-button__label">{button.label}</span> : null}
          <span className="fx-button__icon">
            <ExternalLinkIcon size={14} />
          </span>
        </span>
      </a>
    );
  }

  const handler = (button.custom_id && actions?.[button.custom_id]) || onAction;
  return (
    <Button
      size="sm"
      variant={variantFor[button.style ?? 'secondary'] ?? 'secondary'}
      leftIcon={emoji}
      loading={pending}
      disabled={button.disabled || !handler}
      onClick={() => {
        if (!handler) return;
        const result = handler({ customId: button.custom_id ?? '', button, message });
        if (result && typeof (result as Promise<unknown>).then === 'function') {
          setPending(true);
          (result as Promise<unknown>).finally(() => setPending(false));
        }
      }}
    >
      {button.label}
    </Button>
  );
}

export interface MessageComponentsProps {
  rows: FluxerActionRow[];
  message: FluxerMessageData;
  actions?: Record<string, MessageActionHandler>;
  onAction?: MessageActionHandler;
}

/** Rows of buttons under a message. */
export function MessageComponents({ rows, message, actions, onAction }: MessageComponentsProps) {
  return (
    <div className="fx-components">
      {rows.map((row, r) => (
        <div key={r} className="fx-components__row" role="group">
          {row.components.slice(0, 5).map((button, b) => (
            <ComponentButton key={button.custom_id ?? `${r}-${b}`} button={button} message={message} actions={actions} onAction={onAction} />
          ))}
        </div>
      ))}
    </div>
  );
}
