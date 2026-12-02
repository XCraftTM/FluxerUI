import { useState } from 'react';
import { DownloadIcon, FileIcon } from '../icons/Icon';
import { cx } from '../utils/cx';
import type { FluxerAttachment } from './types';
import { useOpenMedia } from './viewer';

function formatBytes(bytes?: number) {
  if (bytes == null) return '';
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit++;
  }
  return `${value.toFixed(value < 10 && unit > 0 ? 1 : 0)} ${units[unit]}`;
}

function safeUrl(url: string | null | undefined) {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    return ['http:', 'https:', 'data:', 'blob:'].includes(parsed.protocol) ? parsed.href : undefined;
  } catch {
    return undefined;
  }
}

function SpoilerWrap({ spoiler, children }: { spoiler?: boolean; children: React.ReactNode }) {
  const [revealed, setRevealed] = useState(!spoiler);
  if (revealed) return <>{children}</>;
  return (
    <button type="button" className="fx-attachment__spoiler" onClick={() => setRevealed(true)}>
      <span className="fx-attachment__spoiler-media" aria-hidden="true">
        {children}
      </span>
      <span className="fx-attachment__spoiler-label">Spoiler</span>
    </button>
  );
}

function ImageLink({ url, attachment }: { url: string; attachment: FluxerAttachment }) {
  const openMedia = useOpenMedia(url);
  return (
    <a className="fx-attachment__media-link" href={url} target="_blank" rel="noreferrer noopener" onClick={openMedia}>
      <img
        className="fx-attachment__image"
        src={url}
        alt={attachment.description ?? attachment.filename}
        width={attachment.width ?? undefined}
        height={attachment.height ?? undefined}
        loading="lazy"
      />
    </a>
  );
}

/** Images, videos, audio and file cards attached to a message. */
export function Attachments({ attachments }: { attachments: FluxerAttachment[] }) {
  return (
    <div className="fx-attachments">
      {attachments.map((attachment) => {
        const url = safeUrl(attachment.proxy_url ?? attachment.url);
        const type = attachment.content_type ?? '';
        const spoiler = attachment.spoiler || attachment.filename.startsWith('SPOILER_');
        if (url && type.startsWith('image/')) {
          return (
            <SpoilerWrap key={attachment.id} spoiler={spoiler}>
              <ImageLink url={url} attachment={attachment} />
            </SpoilerWrap>
          );
        }
        if (url && type.startsWith('video/')) {
          return (
            <SpoilerWrap key={attachment.id} spoiler={spoiler}>
              <video className="fx-attachment__image" src={url} controls preload="metadata" />
            </SpoilerWrap>
          );
        }
        return (
          <div key={attachment.id} className={cx('fx-attachment__file', type.startsWith('audio/') && 'fx-attachment__file--audio')}>
            <div className="fx-attachment__file-row">
              <FileIcon className="fx-attachment__file-icon" size={32} />
              <div className="fx-attachment__file-text">
                <a className="fx-attachment__file-name" href={url} target="_blank" rel="noreferrer noopener" download>
                  {attachment.filename}
                </a>
                <span className="fx-attachment__file-size">{formatBytes(attachment.size)}</span>
              </div>
              {url ? (
                <a className="fx-attachment__download" href={url} download aria-label={`Download ${attachment.filename}`}>
                  <DownloadIcon size={20} />
                </a>
              ) : null}
            </div>
            {url && type.startsWith('audio/') ? <audio className="fx-attachment__audio" src={url} controls preload="metadata" /> : null}
          </div>
        );
      })}
    </div>
  );
}
