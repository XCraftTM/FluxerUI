# FluxerUI

A React UI kit inspired by the look and feel of the [Fluxer](https://fluxer.app) chat app. It gives your React or Next.js site the same dark, clean chat-app style: themed components, a full chat layout, and a formatter that turns Fluxer message JSON into real-looking messages.

> **Unofficial.** FluxerUI is an independent project. It is not made by, affiliated with or endorsed by Fluxer Platform AB. All code is written from scratch and released under the MIT licence; no Fluxer source code is included. Fluxer and the Fluxer logo are trademarks of Fluxer Platform AB; the docs site shows the official Fluxer symbol only when referring to Fluxer, as their [trademark policy](https://fluxer.com/trademark) allows.

- **50+ components**: buttons, inputs, selects, sliders, switches, menus, modals, toasts, tooltips, avatars with presence, cards and more.
- **Chat layout**: server rail, channel sidebar, channel header, message list, composer, member list and user panel.
- **Three themes**: `dark`, `coal` (near-black for OLED) and `light`.
- **One-line accent colour**: `accent="#e5487a"` re-themes every brand-coloured element.
- **Message formatter**: render Fluxer API message objects with Markdown, mentions, embeds, attachments, reactions, buttons and profile cards.
- **Accessible**: keyboard navigation, focus management, ARIA roles, reduced-motion support.
- **Works anywhere**: styles are scoped to `.fx-root`, so FluxerUI can live inside an existing site. SSR-safe and ready for the Next.js App Router.

## Install

```bash
npm install @xcrafttm/fluxer-ui
```

React 18 or newer is required. For the intended look, also install the IBM Plex fonts (optional; without them a system font is used):

```bash
npm install @fontsource/ibm-plex-sans @fontsource/ibm-plex-mono
```

## Quick start

```tsx
import '@xcrafttm/fluxer-ui/styles.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/600.css';
import { ThemeProvider, Button, Card } from '@xcrafttm/fluxer-ui';

export default function App() {
  return (
    <ThemeProvider theme="dark" accent="#4641d9">
      <Card title="Welcome" footer={<Button>Get started</Button>}>
        Everything inside the provider is styled and themed.
      </Card>
    </ThemeProvider>
  );
}
```

Every FluxerUI tree needs a `ThemeProvider` around it. You can have several, for example a light section inside a dark page.

### Next.js (App Router)

Import the stylesheet once in your root layout and wrap the page content:

```tsx
// app/layout.tsx
import '@xcrafttm/fluxer-ui/styles.css';
import { ThemeProvider } from '@xcrafttm/fluxer-ui';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider theme="dark" fill>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
```

The package ships with a `'use client'` directive, so you can use the components from Server Components without adding it yourself.

### Tailwind CSS

FluxerUI works alongside Tailwind (tested with v4 and v3). With Tailwind v4, import it into its own cascade layer so Tailwind classes can override component styles, and optionally add FluxerUI's colours to your Tailwind theme:

```css
@layer theme, base, fluxer-ui, components, utilities;
@import "tailwindcss";
@import "@xcrafttm/fluxer-ui/styles.css" layer(fluxer-ui);
@import "@xcrafttm/fluxer-ui/tailwind.css"; /* bg-fx-elevated, text-fx-strong, rounded-fx-xl… */
```

See **[docs/tailwind.md](docs/tailwind.md)** for Tailwind v3 and the full class list.

## Theming in one minute

```tsx
<ThemeProvider
  theme="light"                // "dark" | "coal" | "light"
  accent="#16a34a"             // one colour for buttons, links, switches, mentions…
  tokens={{ 'radius-lg': '4px', 'bg-base': '#0b0b10' }} // override any design token
>
```

Or in plain CSS:

```css
.fx-root { --fx-brand: #16a34a; }
```

See **[docs/theming.md](docs/theming.md)** for every token, nested themes and the details.

## A chat layout

```tsx
<ThemeProvider fill>
  <AppShell
    rail={<ServerRail>…</ServerRail>}
    sidebar={<ChannelSidebar title="My Server" footer={<UserPanel name="You" />}>…</ChannelSidebar>}
    header={<ChannelHeader title="general" topic="Say hi!" />}
    aside={<MemberList>…</MemberList>}
  >
    <MessageList>…</MessageList>
    <Composer placeholder="Message #general" onSend={send} />
  </AppShell>
</ThemeProvider>
```

## Rendering Fluxer messages

```tsx
<FluxerMessage
  message={messageFromApi}                       // object or JSON string
  options={{ mediaEndpoint: 'https://media.example.com', currentUserId: me.id }}
  actions={{ vote_yes: ({ message }) => vote(message.id) }} // button handlers by custom_id
/>
```

See **[docs/formatter.md](docs/formatter.md)** for the message format, supported Markdown, embeds, buttons and options.

## Documentation

**Docs site:** https://xcrafttm.github.io/FluxerUI/ (live examples with code)

| Guide | What's in it |
| --- | --- |
| [docs/theming.md](docs/theming.md) | Themes, accent colour, design tokens, CSS overrides |
| [docs/components.md](docs/components.md) | Every component with its props and examples |
| [docs/formatter.md](docs/formatter.md) | Message formatter: JSON format, Markdown, embeds, buttons, profiles |
| [docs/tailwind.md](docs/tailwind.md) | Using FluxerUI in Tailwind CSS v4 and v3 apps |

## Development

```bash
npm install
npm run dev          # playground at http://localhost:5173 (chat demo, design system, formatter)
npm run typecheck
npm run build        # builds dist/ (ESM, CJS, types, styles.css)
```

The playground has three pages: a working **chat demo**, a **design system** page showing every component in every state, and a **message formatter** with a live JSON editor.

### Documentation site

The public docs site lives in `site/`: guides, a page per component with live examples and their source code, and the demos.

```bash
npm run site:dev     # http://localhost:5174
npm run site:build   # static build in site/dist
```

Examples are plain files in `site/examples/`. The code shown on the site is read from those files, so it always matches what is rendered. Pages are listed in `site/registry.ts`.

The workflow in `.github/workflows/pages.yml` publishes the site on every push to `main`. Turn it on once under **Settings → Pages → Build and deployment → Source: GitHub Actions**.

To reach the dev server through a proxy (e.g. code-server), allow the host and serve under the proxy path:

```bash
FX_ALLOWED_HOSTS=code.example.com npm run dev:proxy   # serves under /absproxy/5173/
```

## License

[MIT](LICENSE) © XCraftTM
