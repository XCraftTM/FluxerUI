import { CodeBlock } from '../lib/CodeBlock';
import { Example } from '../lib/Example';
import { C, PageHeader, Table } from '../lib/ui';

export function Theming() {
  return (
    <div className="site-page site-prose">
      <PageHeader eyebrow="Guide" title="Theming">
        Every component reads CSS custom properties (tokens) starting with --fx-. Pick a theme, set one accent colour, or override any token.
      </PageHeader>

      <h2>Themes</h2>
      <CodeBlock
        code={`<ThemeProvider theme="dark">…</ThemeProvider>   // default
<ThemeProvider theme="coal">…</ThemeProvider>   // near-black, great for OLED
<ThemeProvider theme="light">…</ThemeProvider>`}
      />
      <Example name="ThemesSideBySide" title="All three themes" />

      <h2>Accent colour</h2>
      <p>
        One colour drives everything brand-coloured: primary buttons, switches, checkboxes, sliders, focus rings, mentions and tinted surfaces. The
        hover, light and pressed shades are derived from it automatically, and the text colour on top switches between black and white for contrast.
      </p>
      <CodeBlock code={`<ThemeProvider accent="#e5487a">…</ThemeProvider>`} />
      <Example name="AccentExample" title="Try it" />
      <p>Prefer CSS? Set the variable on the root element:</p>
      <CodeBlock language="css" code={`.fx-root {\n  --fx-brand: #e5487a;\n  --fx-brand-contrast: #fff;\n}`} />

      <h2>Override any token</h2>
      <CodeBlock
        code={`<ThemeProvider
  tokens={{
    'bg-base': '#000000',
    'radius-lg': '4px',
    'font-sans': '"Inter", sans-serif',
  }}
>`}
      />
      <p>
        Keys are token names without the <C>--fx-</C> prefix. Menus, tooltips and modals render in portals and still receive your overrides.
      </p>

      <h2>Token reference</h2>
      <Table
        head={['Group', 'Tokens']}
        rows={[
          ['Backgrounds', <C key="b">bg-base, bg-sidebar, bg-sidebar-raised, bg-elevated, bg-input, bg-floating, bg-strong, bg-strongest, bg-hover, bg-selected</C>],
          ['Text', <C key="t">text-strong, text-chat, text-normal, text-muted, text-subtle, text-faint, text-ghost, text-link, text-code</C>],
          ['Brand', <C key="br">brand, brand-secondary, brand-light, brand-contrast, brand-tint</C>],
          ['Status', <C key="s">status-online, status-idle, status-dnd, status-offline, success, danger, warning, mention</C>],
          ['Borders', <C key="bo">border, border-strong</C>],
          ['Radius', <C key="r">radius-sm (4px), radius-md (6px), radius-lg (8px), radius-xl (12px), radius-2xl (16px), radius-full</C>],
          ['Spacing', <C key="sp">space-1 (0.25rem) … space-12 (3rem)</C>],
          ['Type', <C key="ty">font-sans, font-mono, text-xs … text-2xl, weight-normal … weight-bold</C>],
          ['Layout', <C key="l">rail-width, header-height, sidebar-width, members-width</C>],
        ]}
      />

      <h2>Theme-aware containers</h2>
      <p>
        Use <C>Surface</C> and <C>Card</C> instead of fixed colours so boxes follow the theme:
      </p>
      <Example name="SurfaceLevels" title="Surface levels" />
    </div>
  );
}
