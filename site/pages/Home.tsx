import { Button, Callout, Card, ExternalLinkIcon, Stack } from '@xcrafttm/fluxer-ui';
import { CodeBlock } from '../lib/CodeBlock';
import { Example } from '../lib/Example';
import { FluxerSymbol, TRADEMARK_NOTE } from '../lib/Logo';
import { href } from '../lib/router';

const GITHUB = 'https://github.com/XCraftTM/FluxerUI';

export function Home() {
  return (
    <div className="site-page">
      <section className="site-hero">
        <div className="site-eyebrow">React UI kit · MIT</div>
        <h1 className="site-hero__title">
          The <span className="site-gradient">Fluxer</span> look,
          <br />
          for your React site.
        </h1>
        <p className="site-lead">
          50+ themeable components, a complete chat layout and a formatter that turns Fluxer message JSON into real messages. Dark, coal and light
          themes, recoloured with a single accent colour.
        </p>
        <Stack direction="row" gap={3} wrap>
          <Button size="lg" onClick={() => (window.location.hash = '/getting-started')}>
            Get started
          </Button>
          <Button size="lg" variant="secondary" onClick={() => (window.location.hash = '/demo/chat')}>
            Live chat demo
          </Button>
          <a className="fx-button fx-button--ghost fx-button--lg fx-focusable site-plain-link" href={GITHUB} target="_blank" rel="noreferrer">
            <span className="fx-button__content">
              GitHub <ExternalLinkIcon size={16} />
            </span>
          </a>
        </Stack>
      </section>

      <CodeBlock language="bash" code="npm install @xcrafttm/fluxer-ui" />

      <div className="site-features">
        <Card title="Components" description="Buttons, inputs, selects, sliders, menus, modals, toasts, avatars…" footer={<a href={href('/components/button')}>Browse →</a>} />
        <Card title="Chat layout" description="Server rail, channels, messages, composer and member list." footer={<a href={href('/components/chat-layout')}>See it →</a>} />
        <Card title="Theming" description="Three themes and one accent colour that recolours everything." footer={<a href={href('/theming')}>Learn →</a>} />
        <Card title="Message formatter" description="Markdown, mentions, embeds, buttons with your own handlers." footer={<a href={href('/formatter')}>Read →</a>} />
      </div>

      <Example name="ChatLayout" title="A whole chat app in a few components" />

      <Callout type="note" title="Unofficial project">
        FluxerUI is an independent, MIT-licensed project inspired by the design of{' '}
        <a className="site-inline-brand" href="https://fluxer.com" target="_blank" rel="noreferrer">
          <FluxerSymbol size={16} /> Fluxer
        </a>
        . It is not made by, affiliated with or endorsed by Fluxer Platform AB, and contains no Fluxer source code. {TRADEMARK_NOTE}
      </Callout>
    </div>
  );
}
