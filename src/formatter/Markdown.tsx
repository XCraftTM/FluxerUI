import { Fragment, useState, type ReactNode } from 'react';
import { Callout, type CalloutType } from '../components/Callout/Callout';
import { CopyIcon, CheckIcon } from '../icons/Icon';
import { cx } from '../utils/cx';
import { emojiUrl, cssColor, displayName, useFormatter, type FormatterOptions } from './context';
import { UserMention } from './UserMention';
import './Markdown.css';

/* ------------------------------------------------------------------ */
/* Timestamps                                                          */
/* ------------------------------------------------------------------ */

const relativeUnits: [Intl.RelativeTimeFormatUnit, number][] = [
  ['year', 31_536_000],
  ['month', 2_592_000],
  ['week', 604_800],
  ['day', 86_400],
  ['hour', 3_600],
  ['minute', 60],
  ['second', 1],
];

/** Formats a unix timestamp in one of the <t:…:X> styles (t, T, d, D, f, F, R). */
export function formatTimestamp(unixSeconds: number, style: string = 'f', locale?: string): string {
  const date = new Date(unixSeconds * 1000);
  if (Number.isNaN(date.getTime())) return 'Invalid date';
  switch (style) {
    case 't':
      return date.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit' });
    case 'T':
      return date.toLocaleTimeString(locale, { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    case 'd':
      return date.toLocaleDateString(locale, { day: '2-digit', month: '2-digit', year: 'numeric' });
    case 'D':
      return date.toLocaleDateString(locale, { day: 'numeric', month: 'long', year: 'numeric' });
    case 'F':
      return date.toLocaleString(locale, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    case 'R': {
      const diff = (date.getTime() - Date.now()) / 1000;
      const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });
      for (const [unit, seconds] of relativeUnits) {
        if (Math.abs(diff) >= seconds || unit === 'second') return rtf.format(Math.round(diff / seconds), unit);
      }
      return '';
    }
    default:
      return date.toLocaleString(locale, { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }
}

/* ------------------------------------------------------------------ */
/* Inline parsing                                                      */
/* ------------------------------------------------------------------ */

interface InlineRule {
  name: string;
  re: RegExp;
  /** Return null to reject the match and treat it as text. */
  render: (m: RegExpExecArray, ctx: RenderContext, key: string, prev: string) => ReactNode | null;
}

interface RenderContext {
  options: FormatterOptions;
  /** Inside a link label: no nested links. */
  inLink?: boolean;
}

function safeHref(url: string): string | null {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.href : null;
  } catch {
    return null;
  }
}

function Link({ href, children, title }: { href: string; children: ReactNode; title?: string }) {
  const { onLinkClick } = useFormatter();
  return (
    <a
      className="fx-md__link"
      href={href}
      title={title ?? href}
      target="_blank"
      rel="noreferrer noopener"
      onClick={(event) => {
        if (onLinkClick && onLinkClick(href) === false) event.preventDefault();
      }}
    >
      {children}
    </a>
  );
}

function Spoiler({ children }: { children: ReactNode }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <span
      className={cx('fx-md__spoiler', revealed && 'fx-md__spoiler--revealed')}
      role={revealed ? undefined : 'button'}
      tabIndex={revealed ? undefined : 0}
      aria-label={revealed ? undefined : 'Spoiler, click to reveal'}
      onClick={() => setRevealed(true)}
      onKeyDown={(event) => {
        if (!revealed && (event.key === 'Enter' || event.key === ' ')) {
          event.preventDefault();
          setRevealed(true);
        }
      }}
    >
      <span className="fx-md__spoiler-content" aria-hidden={!revealed}>
        {children}
      </span>
    </span>
  );
}

const rules: InlineRule[] = [
  {
    name: 'escape',
    re: /\\([*_~`|\\<>#\-[\]()@:!.])/y,
    render: (m) => m[1],
  },
  {
    name: 'code',
    re: /(`+)([\s\S]*?[^`])\1(?!`)/y,
    render: (m, _c, key) => (
      <code key={key} className="fx-md__code">
        {m[2].trim() === '' ? m[2] : m[2].replace(/^ (.*) $/s, '$1')}
      </code>
    ),
  },
  {
    name: 'customEmoji',
    re: /<(a?):(\w{2,32}):(\d+)>/y,
    render: (m, ctx, key) => {
      const src = emojiUrl(m[3], m[1] === 'a', ctx.options);
      return src ? <img key={key} className="fx-md__emoji" src={src} alt={`:${m[2]}:`} title={`:${m[2]}:`} draggable={false} /> : `:${m[2]}:`;
    },
  },
  {
    name: 'timestamp',
    re: /<t:(-?\d{1,13})(?::([tTdDfFR]))?>/y,
    render: (m, ctx, key) => {
      const seconds = Number(m[1]);
      const full = formatTimestamp(seconds, 'F', ctx.options.locale);
      return (
        <time key={key} className="fx-md__timestamp" dateTime={new Date(seconds * 1000).toISOString()} title={full}>
          {formatTimestamp(seconds, m[2] ?? 'f', ctx.options.locale)}
        </time>
      );
    },
  },
  {
    name: 'userMention',
    re: /<@!?(\d+)>/y,
    render: (m, ctx, key) => <UserMention key={key} userId={m[1]} user={ctx.options.users?.[m[1]]} />,
  },
  {
    name: 'roleMention',
    re: /<@&(\d+)>/y,
    render: (m, ctx, key) => {
      const role = ctx.options.roles?.[m[1]];
      const color = cssColor(role?.color);
      return (
        <span
          key={key}
          className="fx-md__mention fx-md__mention--role"
          style={color ? { color, background: `color-mix(in srgb, ${color} 15%, transparent)` } : undefined}
        >
          @{role?.name ?? 'unknown-role'}
        </span>
      );
    },
  },
  {
    name: 'channelMention',
    re: /<#(\d+)>/y,
    render: (m, ctx, key) => {
      const channel = ctx.options.channels?.[m[1]];
      return (
        <span
          key={key}
          className="fx-md__mention fx-md__mention--channel"
          role="button"
          tabIndex={0}
          onClick={() => ctx.options.onChannelClick?.(channel ?? { id: m[1] })}
          onKeyDown={(event) => event.key === 'Enter' && ctx.options.onChannelClick?.(channel ?? { id: m[1] })}
        >
          #{channel?.name ?? 'unknown-channel'}
        </span>
      );
    },
  },
  {
    name: 'everyone',
    re: /@(everyone|here)\b/y,
    render: (m, _c, key) => (
      <span key={key} className="fx-md__mention">
        @{m[1]}
      </span>
    ),
  },
  {
    name: 'maskedLink',
    re: /\[((?:\\.|[^\]\\])+)\]\(\s*<?(https?:\/\/[^\s)>]+)>?(?:\s+"([^"]*)")?\s*\)/y,
    render: (m, ctx, key) => {
      if (ctx.inLink) return null;
      const href = safeHref(m[2]);
      if (!href) return null;
      return (
        <Link key={key} href={href} title={m[3] ?? href}>
          {parseInline(m[1], { ...ctx, inLink: true }, key)}
        </Link>
      );
    },
  },
  {
    name: 'angleLink',
    re: /<(https?:\/\/[^\s>]+)>/y,
    render: (m, ctx, key) => {
      const href = safeHref(m[1]);
      if (!href || ctx.inLink) return m[1];
      return (
        <Link key={key} href={href}>
          {m[1]}
        </Link>
      );
    },
  },
  {
    name: 'url',
    re: /https?:\/\/[^\s<]+[^\s<.,:;"')\]!?*_~|]/y,
    render: (m, ctx, key) => {
      const href = safeHref(m[0]);
      if (!href || ctx.inLink) return m[0];
      return (
        <Link key={key} href={href}>
          {m[0]}
        </Link>
      );
    },
  },
  {
    name: 'spoiler',
    re: /\|\|([\s\S]+?)\|\|/y,
    render: (m, ctx, key) => <Spoiler key={key}>{parseInline(m[1], ctx, key)}</Spoiler>,
  },
  {
    name: 'bold',
    re: /\*\*([\s\S]+?)\*\*(?!\*)/y,
    render: (m, ctx, key) => <strong key={key}>{parseInline(m[1], ctx, key)}</strong>,
  },
  {
    name: 'underline',
    re: /__([\s\S]+?)__(?!_)/y,
    render: (m, ctx, key) => <u key={key}>{parseInline(m[1], ctx, key)}</u>,
  },
  {
    name: 'italicStar',
    re: /\*(?![\s*])([\s\S]*?[^\s\\])\*(?!\*)/y,
    render: (m, ctx, key) => <em key={key}>{parseInline(m[1], ctx, key)}</em>,
  },
  {
    name: 'italicUnderscore',
    re: /_(?![\s_])([\s\S]*?[^\s\\])_(?![A-Za-z0-9_])/y,
    render: (m, ctx, key, prev) => (/[A-Za-z0-9]$/.test(prev) ? null : <em key={key}>{parseInline(m[1], ctx, key)}</em>),
  },
  {
    name: 'strike',
    re: /~~([\s\S]+?)~~/y,
    render: (m, ctx, key) => <s key={key}>{parseInline(m[1], ctx, key)}</s>,
  },
];

/** Characters that can start an inline rule; anything else is plain text. */
const TRIGGERS = new Set(['\\', '`', '<', '@', '[', 'h', '|', '*', '_', '~']);

function parseInline(text: string, ctx: RenderContext, keyPrefix = 'i'): ReactNode[] {
  const out: ReactNode[] = [];
  let buffer = '';
  let i = 0;
  let n = 0;
  while (i < text.length) {
    const ch = text[i];
    let matched = false;
    if (TRIGGERS.has(ch)) {
      for (const rule of rules) {
        rule.re.lastIndex = i;
        const m = rule.re.exec(text);
        if (!m) continue;
        const prev = buffer.length ? buffer : typeof out[out.length - 1] === 'string' ? (out[out.length - 1] as string) : '';
        const node = rule.render(m, ctx, `${keyPrefix}.${n++}`, prev);
        if (node === null) continue;
        if (typeof node === 'string') buffer += node;
        else {
          if (buffer) out.push(buffer);
          buffer = '';
          out.push(node);
        }
        i += m[0].length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      buffer += ch;
      i++;
    }
  }
  if (buffer) out.push(buffer);
  return out;
}

/* ------------------------------------------------------------------ */
/* Block parsing                                                       */
/* ------------------------------------------------------------------ */

function CodeBlock({ code, language }: { code: string; language: string }) {
  const { highlight } = useFormatter();
  const [copied, setCopied] = useState(false);
  return (
    <div className="fx-md__codeblock">
      <div className="fx-md__codeblock-bar">
        <span className="fx-md__codeblock-lang">{language || 'text'}</span>
        <button
          type="button"
          className="fx-md__codeblock-copy fx-focusable"
          aria-label={copied ? 'Copied' : 'Copy code'}
          onClick={() => {
            void navigator.clipboard?.writeText(code).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            });
          }}
        >
          {copied ? <CheckIcon size={14} /> : <CopyIcon size={14} />}
        </button>
      </div>
      <pre className="fx-md__pre">
        <code>{highlight ? highlight(code, language) : code}</code>
      </pre>
    </div>
  );
}

const CALLOUT_RE = /^\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*$/i;
const LIST_RE = /^(\s*)([-*]|\d{1,3}\.)\s+(.*)$/;

interface ListItem {
  indent: number;
  ordered: boolean;
  start: number;
  text: string;
}

function renderList(items: ListItem[], ctx: RenderContext, key: string): ReactNode {
  // Group consecutive items into one list; deeper-indented items nest under the previous one.
  const baseIndent = items[0].indent;
  const ordered = items[0].ordered;
  const nodes: ReactNode[] = [];
  let i = 0;
  while (i < items.length) {
    const item = items[i];
    const children: ListItem[] = [];
    let j = i + 1;
    while (j < items.length && items[j].indent > baseIndent) children.push(items[j++]);
    nodes.push(
      <li key={`${key}.${i}`}>
        {parseInline(item.text, ctx, `${key}.${i}`)}
        {children.length ? renderList(children, ctx, `${key}.${i}.n`) : null}
      </li>,
    );
    i = j;
  }
  return ordered ? (
    <ol key={key} className="fx-md__list" start={items[0].start}>
      {nodes}
    </ol>
  ) : (
    <ul key={key} className="fx-md__list">
      {nodes}
    </ul>
  );
}

function parseBlocks(source: string, ctx: RenderContext, keyPrefix = 'b'): ReactNode[] {
  const lines = source.replace(/\r\n?/g, '\n').split('\n');
  const out: ReactNode[] = [];
  let paragraph: string[] = [];
  let k = 0;
  const key = () => `${keyPrefix}.${k++}`;

  const flushParagraph = () => {
    // Blank lines next to blocks (headings, lists, quotes...) only separate them; drop them.
    while (paragraph.length && paragraph[0].trim() === '') paragraph.shift();
    while (paragraph.length && paragraph[paragraph.length - 1].trim() === '') paragraph.pop();
    if (!paragraph.length) return;
    const text = paragraph.join('\n');
    out.push(
      <Fragment key={key()}>
        {parseInline(text, ctx, `${keyPrefix}.p${k}`)}
        {'\n'}
      </Fragment>,
    );
    paragraph = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Fenced code block
    const fence = line.match(/^```([\w+#.-]*)\s*(.*)$/);
    if (fence) {
      const end = lines.findIndex((l, idx) => idx > i && /^```\s*$/.test(l));
      const sameLineEnd = fence[2].endsWith('```') && fence[2].length > 3;
      if (sameLineEnd) {
        flushParagraph();
        out.push(<CodeBlock key={key()} code={fence[2].slice(0, -3)} language="" />);
        continue;
      }
      if (end !== -1) {
        flushParagraph();
        const body = [fence[2], ...lines.slice(i + 1, end)].filter((l, idx) => idx > 0 || l !== '').join('\n');
        out.push(<CodeBlock key={key()} code={body} language={fence[1]} />);
        i = end;
        continue;
      }
    }

    // Multi-line quote: everything after >>> is quoted
    if (line.startsWith('>>> ')) {
      flushParagraph();
      const rest = [line.slice(4), ...lines.slice(i + 1)].join('\n');
      out.push(
        <blockquote key={key()} className="fx-md__quote">
          {parseBlocks(rest, ctx, `${keyPrefix}.q${k}`)}
        </blockquote>,
      );
      break;
    }

    // Quote lines (and GitHub-style callouts)
    if (/^>( |$)/.test(line)) {
      flushParagraph();
      const quoted: string[] = [];
      while (i < lines.length && /^>( |$)/.test(lines[i])) {
        quoted.push(lines[i].replace(/^> ?/, ''));
        i++;
      }
      i--;
      const callout = quoted[0]?.match(CALLOUT_RE);
      if (callout) {
        out.push(
          <Callout key={key()} type={callout[1].toLowerCase() as CalloutType} className="fx-md__callout">
            {parseBlocks(quoted.slice(1).join('\n'), ctx, `${keyPrefix}.c${k}`)}
          </Callout>,
        );
      } else {
        out.push(
          <blockquote key={key()} className="fx-md__quote">
            {parseBlocks(quoted.join('\n'), ctx, `${keyPrefix}.q${k}`)}
          </blockquote>,
        );
      }
      continue;
    }

    // Headings and subtext
    const heading = line.match(/^(#{1,3}) (.+)$/);
    if (heading) {
      flushParagraph();
      const level = heading[1].length;
      const Tag = (`h${level}` as 'h1');
      out.push(
        <Tag key={key()} className={cx('fx-md__heading', `fx-md__heading--${level}`)}>
          {parseInline(heading[2], ctx, `${keyPrefix}.h${k}`)}
        </Tag>,
      );
      continue;
    }
    const subtext = line.match(/^-# (.+)$/);
    if (subtext) {
      flushParagraph();
      out.push(
        <small key={key()} className="fx-md__subtext">
          {parseInline(subtext[1], ctx, `${keyPrefix}.s${k}`)}
        </small>,
      );
      continue;
    }

    // Lists
    if (LIST_RE.test(line)) {
      flushParagraph();
      const items: ListItem[] = [];
      while (i < lines.length) {
        const m = lines[i].match(LIST_RE);
        if (!m) break;
        const item = { indent: m[1].length, ordered: m[2] !== '-' && m[2] !== '*', start: parseInt(m[2], 10) || 1, text: m[3] };
        // A top-level switch between bullets and numbers starts a new list.
        if (items.length && item.indent <= items[0].indent && item.ordered !== items[0].ordered) break;
        items.push(item);
        i++;
      }
      i--;
      out.push(renderList(items, ctx, key()));
      continue;
    }

    paragraph.push(line);
  }
  flushParagraph();

  // Drop the trailing newline of the last paragraph.
  const last = out[out.length - 1];
  if (last && typeof last === 'object' && 'type' in last && last.type === Fragment) {
    const props = (last as { props: { children: ReactNode[] } }).props;
    out[out.length - 1] = <Fragment key={(last as { key: string }).key}>{props.children[0]}</Fragment>;
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Public component                                                    */
/* ------------------------------------------------------------------ */

const EMOJI_ONLY = /^(?:\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic}|\p{Emoji_Modifier})*|<a?:\w+:\d+>|\s)+$/u;

export interface MarkdownProps {
  children: string;
  /** Inline-only (no blocks), for titles and field names. */
  inline?: boolean;
  /** Make emoji-only content large ("jumbo"). Defaults to true. */
  jumbo?: boolean;
  className?: string;
}

/** Renders Fluxer-flavoured Markdown to React elements. Never injects raw HTML. */
export function Markdown({ children, inline = false, jumbo = true, className }: MarkdownProps) {
  const options = useFormatter();
  const ctx: RenderContext = { options };
  const source = children ?? '';
  const isJumbo = jumbo && !inline && source.trim().length > 0 && EMOJI_ONLY.test(source) && countEmoji(source) <= 27;
  return (
    <div className={cx('fx-md', inline && 'fx-md--inline', isJumbo && 'fx-md--jumbo', className)}>
      {inline ? parseInline(source, ctx) : parseBlocks(source, ctx)}
    </div>
  );
}

function countEmoji(text: string) {
  return (text.match(/\p{Extended_Pictographic}|<a?:\w+:\d+>/gu) ?? []).length;
}

export { displayName };
