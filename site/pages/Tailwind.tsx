import { Callout } from '@xcrafttm/fluxer-ui';
import { CodeBlock } from '../lib/CodeBlock';
import { C, PageHeader, Table } from '../lib/ui';

export function Tailwind() {
  return (
    <div className="site-page site-prose">
      <PageHeader eyebrow="Guide" title="Tailwind CSS">
        FluxerUI works in Tailwind apps (tested with v4.3 and v3.4): components look the same with Tailwind&apos;s reset, and Tailwind classes work for layout
        around and on components.
      </PageHeader>

      <h2>Tailwind v4</h2>
      <p>Import FluxerUI into its own cascade layer from your main CSS file:</p>
      <CodeBlock
        language="css"
        code={`/* app.css */
@layer theme, base, fluxer-ui, components, utilities;

@import "tailwindcss";
@import "@xcrafttm/fluxer-ui/styles.css" layer(fluxer-ui);
@import "@xcrafttm/fluxer-ui/tailwind.css"; /* optional: fx-* colour classes */`}
      />
      <p>
        The <C>@layer</C> line puts FluxerUI between Tailwind&apos;s reset and its utilities, so a class like <C>bg-red-500</C> or <C>rounded-none</C> on a
        FluxerUI component overrides the component&apos;s own style:
      </p>
      <CodeBlock code={`<Button className="w-full rounded-none">Full-width, square corners</Button>`} />
      <Callout type="note">
        Importing <C>styles.css</C> from JavaScript also works. Layout classes still apply, but overriding a component&apos;s own look then needs the important
        modifier (<C>bg-red-500!</C>), because Tailwind v4 classes live in a cascade layer.
      </Callout>

      <h2>Tailwind v3</h2>
      <CodeBlock
        code={`// main.tsx: FluxerUI first, then your Tailwind CSS
import '@xcrafttm/fluxer-ui/styles.css';
import './index.css'; // @tailwind base; @tailwind components; @tailwind utilities;`}
      />
      <p>
        Don&apos;t use the <C>layer()</C> import with v3: it has no native cascade layers, so a layered FluxerUI would lose to Tailwind&apos;s reset. Override
        component styles with the important modifier: <C>!bg-red-500</C>.
      </p>

      <h2>FluxerUI colours as Tailwind classes</h2>
      <p>The token classes follow the active theme and accent colour:</p>
      <CodeBlock
        code={`<div className="bg-fx-elevated text-fx-strong border border-fx-border rounded-fx-xl p-4">
  <span className="text-fx-brand-light">Matches FluxerUI</span>
</div>`}
      />
      <Table
        head={['Kind', 'Names (with bg-, text-, border-…)']}
        rows={[
          ['Backgrounds', <C key="1">fx-base, fx-sidebar, fx-raised, fx-elevated, fx-input, fx-floating, fx-hover, fx-selected</C>],
          ['Text', <C key="2">fx-strong, fx-normal, fx-muted, fx-subtle, fx-faint, fx-link</C>],
          ['Brand', <C key="3">fx-brand, fx-brand-secondary, fx-brand-light, fx-brand-contrast, fx-tint</C>],
          ['Status', <C key="4">fx-online, fx-idle, fx-dnd, fx-offline, fx-success, fx-danger, fx-warning</C>],
          ['Borders', <C key="5">fx-border, fx-border-strong</C>],
          ['Radius, fonts, shadows', <C key="6">rounded-fx-sm … rounded-fx-2xl, font-fx, font-fx-mono, shadow-fx-sm … shadow-fx-lg</C>],
        ]}
      />
      <p>
        With v4 they come from <C>tailwind.css</C>. For v3, copy the <C>theme.extend</C> block from{' '}
        <a href="https://github.com/XCraftTM/FluxerUI/blob/main/docs/tailwind.md#tailwind-classes-for-fluxeruis-colours" target="_blank" rel="noreferrer">
          docs/tailwind.md
        </a>{' '}
        into your <C>tailwind.config.js</C>.
      </p>
    </div>
  );
}
