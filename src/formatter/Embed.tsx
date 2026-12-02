import { cx } from '../utils/cx';
import { cssColor, useFormatter } from './context';
import { Markdown, formatTimestamp } from './Markdown';
import type { FluxerEmbed } from './types';
import { useOpenMedia } from './viewer';
import './Embed.css';

function safeUrl(url: string | null | undefined): string | undefined {
  if (!url) return undefined;
  try {
    const parsed = new URL(url);
    return ['http:', 'https:', 'data:', 'blob:'].includes(parsed.protocol) ? parsed.href : undefined;
  } catch {
    return undefined;
  }
}

export interface EmbedProps {
  embed: FluxerEmbed;
  className?: string;
}

/** Renders a rich embed: colour bar, author, title, description, fields, images and footer. */
export function Embed({ embed, className }: EmbedProps) {
  const options = useFormatter();
  const imageUrl = safeUrl(embed.image?.proxy_url ?? embed.image?.url);
  const thumbUrl = safeUrl(embed.thumbnail?.proxy_url ?? embed.thumbnail?.url);
  const videoUrl = safeUrl(embed.video?.proxy_url ?? embed.video?.url);
  const openImage = useOpenMedia(imageUrl);
  const openThumb = useOpenMedia(thumbUrl ?? imageUrl);

  // Plain media embeds (an image or GIF link) render as just the media.
  if ((embed.type === 'image' || embed.type === 'gifv') && (thumbUrl || imageUrl || videoUrl)) {
    if (embed.type === 'gifv' && videoUrl) {
      return <video className={cx('fx-embed-media', className)} src={videoUrl} autoPlay loop muted playsInline />;
    }
    return (
      <a href={thumbUrl ?? imageUrl} target="_blank" rel="noreferrer noopener" onClick={openThumb} className="fx-embed-media-link">
        <img className={cx('fx-embed-media', className)} src={thumbUrl ?? imageUrl} alt={embed.title ?? ''} loading="lazy" />
      </a>
    );
  }

  const color = cssColor(embed.color);
  const titleUrl = safeUrl(embed.url);
  const fields = embed.fields ?? [];
  const timestamp = embed.timestamp ? new Date(embed.timestamp) : null;
  const hasFooter = Boolean(embed.footer?.text || (timestamp && !Number.isNaN(timestamp.getTime())));

  return (
    <article className={cx('fx-embed', className)} style={color ? { ['--fx-embed-color' as string]: color } : undefined}>
      <div className={cx('fx-embed__grid', thumbUrl && !imageUrl && 'fx-embed__grid--thumb')}>
        {embed.provider?.name ? (
          <div className="fx-embed__provider">
            {safeUrl(embed.provider.url) ? (
              <a href={safeUrl(embed.provider.url)} target="_blank" rel="noreferrer noopener">
                {embed.provider.name}
              </a>
            ) : (
              embed.provider.name
            )}
          </div>
        ) : null}
        {embed.author?.name ? (
          <div className="fx-embed__author">
            {safeUrl(embed.author.icon_url) ? <img className="fx-embed__author-icon" src={safeUrl(embed.author.icon_url)} alt="" /> : null}
            {safeUrl(embed.author.url) ? (
              <a href={safeUrl(embed.author.url)} target="_blank" rel="noreferrer noopener">
                {embed.author.name}
              </a>
            ) : (
              <span>{embed.author.name}</span>
            )}
          </div>
        ) : null}
        {embed.title ? (
          <div className="fx-embed__title">
            {titleUrl ? (
              <a href={titleUrl} target="_blank" rel="noreferrer noopener">
                <Markdown inline>{embed.title}</Markdown>
              </a>
            ) : (
              <Markdown inline>{embed.title}</Markdown>
            )}
          </div>
        ) : null}
        {embed.description ? (
          <Markdown className="fx-embed__description" jumbo={false}>
            {embed.description}
          </Markdown>
        ) : null}
        {fields.length ? (
          <div className="fx-embed__fields">
            {fields.map((field, index) => (
              <div key={index} className={cx('fx-embed__field', field.inline && 'fx-embed__field--inline')}>
                <div className="fx-embed__field-name">
                  <Markdown inline>{field.name}</Markdown>
                </div>
                <Markdown className="fx-embed__field-value" jumbo={false}>
                  {field.value}
                </Markdown>
              </div>
            ))}
          </div>
        ) : null}
        {imageUrl ? (
          <a className="fx-embed__image-link" href={imageUrl} target="_blank" rel="noreferrer noopener" onClick={openImage}>
            <img className="fx-embed__image" src={imageUrl} alt={embed.image?.description ?? ''} loading="lazy" />
          </a>
        ) : null}
        {!imageUrl && videoUrl ? <video className="fx-embed__image" src={videoUrl} controls preload="metadata" /> : null}
        {thumbUrl && !imageUrl ? (
          <a className="fx-embed__thumbnail-link" href={thumbUrl} target="_blank" rel="noreferrer noopener" onClick={openThumb}>
            <img className="fx-embed__thumbnail" src={thumbUrl} alt="" loading="lazy" />
          </a>
        ) : null}
        {hasFooter ? (
          <div className="fx-embed__footer">
            {safeUrl(embed.footer?.icon_url) ? <img className="fx-embed__footer-icon" src={safeUrl(embed.footer?.icon_url)} alt="" /> : null}
            {embed.footer?.text ? <span>{embed.footer.text}</span> : null}
            {embed.footer?.text && timestamp ? <span aria-hidden="true">•</span> : null}
            {timestamp && !Number.isNaN(timestamp.getTime()) ? (
              <time dateTime={timestamp.toISOString()}>{formatTimestamp(timestamp.getTime() / 1000, 'f', options.locale)}</time>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
