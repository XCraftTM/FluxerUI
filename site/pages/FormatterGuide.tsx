import { Callout } from '@xcrafttm/fluxer-ui';
import { CodeBlock } from '../lib/CodeBlock';
import { Example } from '../lib/Example';
import { href } from '../lib/router';
import { C, PageHeader, Table } from '../lib/ui';

export function FormatterGuide() {
  return (
    <div className="site-page site-prose">
      <PageHeader eyebrow="Guide" title="Message formatter">
        Pass a message object from the Fluxer API (or a JSON string) to FluxerMessage and get a complete chat message.
      </PageHeader>
      <p>
        Want to experiment? Open the <a href={href('/demo/formatter')}>live formatter</a> and edit the JSON.
      </p>

      <Example name="FormatterBasic" title="Basic usage" />

      <h2>Options</h2>
      <CodeBlock
        code={`<FormatterProvider
  mediaEndpoint="https://media.example.com"  // turns avatar & emoji hashes into URLs
  currentUserId={me.id}                       // highlights messages that mention you
  users={usersById} channels={channelsById} roles={rolesById}
  getProfile={(user) => profiles[user.id]}    // data for the profile card
  onLinkClick={(url) => confirm('Open ' + url + '?')}
>
  {messages.map((m) => <FluxerMessage key={m.id} message={m} />)}
</FormatterProvider>`}
      />

      <h2>Buttons with your own code</h2>
      <p>
        <C>components</C> is a FluxerUI extension for buttons. Each button names an action with <C>custom_id</C>, and you register the function for it
        with the <C>actions</C> prop. Return a promise to show a loading state.
      </p>
      <Example name="FormatterButtons" title="A poll" />
      <Callout type="important" title="Why no code in the JSON?">
        Messages come from other people. Running code from them would let anyone run scripts in your users&apos; browsers (XSS). With named actions, a
        message can only trigger functions you wrote.
      </Callout>

      <h2>Supported Markdown</h2>
      <Table
        head={['Syntax', 'Result']}
        rows={[
          [<C key="1">**bold** *italic* __underline__ ~~strike~~</C>, 'Text styles'],
          [<C key="2">||spoiler||</C>, 'Hidden until clicked'],
          [<C key="3">`code` and ```lang blocks```</C>, 'Inline code and code blocks with copy button'],
          [<C key="4">[label](https://…)</C>, 'Masked links (only http/https)'],
          [<C key="5"># ## ### and -# subtext</C>, 'Headings and small text'],
          [<C key="6">- item / 1. item</C>, 'Lists, with nesting'],
          [<C key="7">&gt; quote, &gt;&gt;&gt; quote rest</C>, 'Block quotes'],
          [<C key="8">&gt; [!NOTE] / TIP / IMPORTANT / WARNING / CAUTION</C>, 'Callouts'],
          [<C key="9">&lt;@id&gt; &lt;#id&gt; &lt;@&amp;id&gt; @everyone</C>, 'User, channel and role mentions'],
          [<C key="10">&lt;t:1700000000:R&gt;</C>, 'Timestamps (t, T, d, D, f, F, R)'],
          [<C key="11">&lt;:name:id&gt;</C>, 'Custom emoji'],
        ]}
      />
      <p>
        Raw HTML is never rendered. The full reference, including embeds and attachments, is in{' '}
        <a href="https://github.com/XCraftTM/FluxerUI/blob/main/docs/formatter.md" target="_blank" rel="noreferrer">
          docs/formatter.md
        </a>
        .
      </p>
    </div>
  );
}
