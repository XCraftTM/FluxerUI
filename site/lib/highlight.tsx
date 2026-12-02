import type { ReactNode } from 'react';

/**
 * A tiny TSX/CSS/shell highlighter for the docs code samples: comments,
 * strings, keywords, JSX tags, attributes and numbers.
 */
const TOKEN = new RegExp(
  [
    String.raw`(\/\/[^\n]*|\/\*[\s\S]*?\*\/|#[^\n{]*$)`, // 1 comment
    String.raw`('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|\x60(?:\\.|[^\x60\\])*\x60)`, // 2 string
    String.raw`(<\/?[A-Za-z][\w.]*|\/?>)`, // 3 tag
    String.raw`\b(import|from|export|default|const|let|var|function|return|if|else|for|of|in|new|async|await|type|interface|extends|as|typeof|null|undefined|true|false|npm|install|run)\b`, // 4 keyword
    String.raw`([A-Za-z_][\w-]*)(?==)`, // 5 attribute
    String.raw`\b(\d+(?:\.\d+)?)\b`, // 6 number
  ].join('|'),
  'gm',
);

const classes = ['', 'hl-comment', 'hl-string', 'hl-tag', 'hl-keyword', 'hl-attr', 'hl-number'];

export function highlight(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const match of code.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > last) out.push(code.slice(last, index));
    const group = match.findIndex((value, i) => i > 0 && value !== undefined);
    out.push(
      <span key={key++} className={classes[group]}>
        {match[0]}
      </span>,
    );
    last = index + match[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}
