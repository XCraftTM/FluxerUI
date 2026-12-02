import { useState } from 'react';
import { CheckIcon, CopyIcon, IconButton } from '@xcrafttm/fluxer-ui';
import { highlight } from './highlight';

export function CodeBlock({ code, language = 'tsx' }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="site-code">
      <div className="site-code__bar">
        <span>{language}</span>
        <IconButton
          size="sm"
          label={copied ? 'Copied' : 'Copy code'}
          icon={copied ? <CheckIcon /> : <CopyIcon />}
          onClick={() =>
            void navigator.clipboard?.writeText(code).then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            })
          }
        />
      </div>
      <pre className="site-code__pre">
        <code>{highlight(code.trim())}</code>
      </pre>
    </div>
  );
}
