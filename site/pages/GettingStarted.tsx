import { Callout } from '@xcrafttm/fluxer-ui';
import { CodeBlock } from '../lib/CodeBlock';
import { C, PageHeader } from '../lib/ui';

export function GettingStarted() {
  return (
    <div className="site-page site-prose">
      <PageHeader eyebrow="Guide" title="Getting started">
        Install the package, import the stylesheet once and wrap your app in a ThemeProvider.
      </PageHeader>

      <h2>1. Install</h2>
      <CodeBlock language="bash" code="npm install @xcrafttm/fluxer-ui" />
      <p>React 18 or newer is required. For the intended look, add the IBM Plex fonts too (optional):</p>
      <CodeBlock language="bash" code="npm install @fontsource/ibm-plex-sans @fontsource/ibm-plex-mono" />

      <h2>2. Import the styles</h2>
      <p>Import the stylesheet once, at your app&apos;s entry point:</p>
      <CodeBlock
        code={`import '@xcrafttm/fluxer-ui/styles.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-mono/400.css';`}
      />

      <h2>3. Add a ThemeProvider</h2>
      <CodeBlock
        code={`import { ThemeProvider, ToastProvider, Button } from '@xcrafttm/fluxer-ui';

export default function App() {
  return (
    <ThemeProvider theme="dark" accent="#4641d9">
      <ToastProvider>
        <Button>Hello FluxerUI</Button>
      </ToastProvider>
    </ThemeProvider>
  );
}`}
      />
      <p>
        Styles only apply inside a <C>ThemeProvider</C> (it renders a <C>div.fx-root</C>), so FluxerUI never restyles the rest of your site. Add{' '}
        <C>ToastProvider</C> if you want to use <C>useToast()</C>.
      </p>

      <h2>Next.js (App Router)</h2>
      <CodeBlock
        code={`// app/layout.tsx
import '@xcrafttm/fluxer-ui/styles.css';
import { ThemeProvider } from '@xcrafttm/fluxer-ui';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider theme="dark" fill>{children}</ThemeProvider>
      </body>
    </html>
  );
}`}
      />
      <Callout type="tip">
        The package ships with a <C>&apos;use client&apos;</C> directive and is safe to server-render, so it works in Server Components without extra setup.
      </Callout>

      <h2>Vite, Create React App, Remix…</h2>
      <p>Any React setup works the same way: import the CSS once and render inside a ThemeProvider.</p>

      <h2>Full-page chat apps</h2>
      <p>
        <C>AppShell</C> fills its parent. Give the page a height and use <C>fill</C> on the provider:
      </p>
      <CodeBlock
        code={`/* global CSS */
html, body, #root { height: 100%; margin: 0; }

<ThemeProvider fill>
  <AppShell rail={…} sidebar={…} header={…}>…</AppShell>
</ThemeProvider>`}
      />
    </div>
  );
}
