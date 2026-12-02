# Theming

FluxerUI is styled entirely with CSS custom properties (design tokens) whose names start with `--fx-`. A theme is just a set of values for those tokens. You can switch themes, change the accent colour, or override any single token.

## Themes

Wrap your UI in a `ThemeProvider` and pick a theme:

```tsx
<ThemeProvider theme="dark">…</ThemeProvider>   // default
<ThemeProvider theme="coal">…</ThemeProvider>   // near-black, great on OLED screens
<ThemeProvider theme="light">…</ThemeProvider>
```

`ThemeProvider` renders a `<div class="fx-root" data-fx-theme="…">`. Base typography, colours and the reset only apply inside it, so FluxerUI never restyles the rest of your site.

### Nesting

Providers can be nested. The inner one wins for its subtree:

```tsx
<ThemeProvider theme="dark">
  <Sidebar />
  <ThemeProvider theme="light">
    <Preview />
  </ThemeProvider>
</ThemeProvider>
```

A nested provider keeps the parent's `accent` and `tokens` unless you pass new ones.

### Reading the theme

```tsx
const theme = useTheme();   // "dark" | "coal" | "light"
const accent = useAccent(); // the accent colour, if one is set
```

### Without React

The tokens also work with plain HTML: add `class="fx-root" data-fx-theme="light"` to any element.

## Accent colour

One colour drives everything brand-coloured: primary buttons, links in menus, switches, checkboxes, radios, sliders, focus rings, mentions, selected states and tinted cards.

```tsx
<ThemeProvider accent="#e5487a">…</ThemeProvider>
```

Any CSS colour works (`#hex`, `rgb()`, `hsl()`, names). FluxerUI derives the related shades for you:

| Token | Derived as |
| --- | --- |
| `--fx-brand` | the accent itself |
| `--fx-brand-secondary` | accent mixed with 14 % black (hover) |
| `--fx-brand-light` | accent mixed with 58 % white (text on dark backgrounds) |
| `--fx-brand-pressed` | accent mixed with 10 % black |
| `--fx-brand-border` | accent mixed with 18 % white |
| `--fx-brand-tint` / `--fx-brand-tint-hover` | accent blended into the sidebar background |
| `--fx-brand-contrast` | black or white, whichever reads better on the accent (hex values only) |

The same works in plain CSS. Set the variable on the root element, where the derived shades are calculated:

```css
.fx-root {
  --fx-brand: #16a34a;
  --fx-brand-contrast: #fff; /* set this yourself when not using the accent prop */
}
```

> Set `--fx-brand` on `.fx-root` (or on the provider through `accent` / `tokens`). If you set it on a nested element, the derived shades keep the root's value. Use a nested `ThemeProvider accent="…"` for a differently coloured section instead.

Menus, tooltips, modals and toasts render in portals at the end of `<body>`. They automatically receive the theme, accent and token overrides of the provider they were opened from.

## Overriding tokens

Pass `tokens` to change any token for a provider. Keys are token names without the `--fx-` prefix:

```tsx
<ThemeProvider
  tokens={{
    'bg-base': '#000000',
    'radius-lg': '4px',
    'radius-xl': '6px',
    'font-sans': '"Inter", sans-serif',
  }}
>
```

Or override them in CSS for a theme:

```css
[data-fx-theme='dark'] {
  --fx-bg-base: #000;
  --fx-bg-sidebar: #0d0d12;
}
```

`themeStyle(accent, tokens)` returns the same overrides as a style object, if you want to apply them to your own element.

## Token reference

### Backgrounds

From the page itself up to floating overlays:

| Token | Used for |
| --- | --- |
| `--fx-bg-base` | Main page and chat area |
| `--fx-bg-sidebar` | Server rail, channel sidebar, modals |
| `--fx-bg-sidebar-raised` | Member list |
| `--fx-bg-elevated` | Cards, embeds, secondary buttons, user panel |
| `--fx-bg-input` | Text inputs, selects, the composer |
| `--fx-bg-header` | Header areas |
| `--fx-bg-rail-item` | Server icons without an image |
| `--fx-bg-floating` | Menus, tooltips, popovers, toasts |
| `--fx-bg-strong` / `--fx-bg-strongest` | Pressed / track backgrounds |
| `--fx-bg-hover` | Translucent hover overlay |
| `--fx-bg-selected` | Translucent selected overlay |
| `--fx-bg-accent` | Inline highlights (timestamps, revealed spoilers) |
| `--fx-bg-overlay` | Modal backdrop |

### Text

| Token | Used for |
| --- | --- |
| `--fx-text-strong` | Headings, names, selected items |
| `--fx-text-chat` | Message text |
| `--fx-text-normal` | Default body text |
| `--fx-text-muted` | Secondary text |
| `--fx-text-subtle` | Descriptions, topics |
| `--fx-text-faint` | Timestamps, helper text, category names |
| `--fx-text-ghost` | Placeholders |
| `--fx-text-link` | Links |
| `--fx-text-code` | Inline code |

### Status and feedback

`--fx-status-online`, `--fx-status-idle`, `--fx-status-dnd`, `--fx-status-offline`, `--fx-success`, `--fx-danger`, `--fx-warning`, `--fx-mention`, `--fx-accent-purple`.

### Borders

`--fx-border` (subtle) and `--fx-border-strong`.

### Shape, spacing and type

| Group | Tokens |
| --- | --- |
| Radius | `--fx-radius-sm` (4px), `-md` (6px), `-lg` (8px), `-xl` (12px), `-2xl` (16px), `-full` |
| Spacing | `--fx-space-1` (0.25rem) … `--fx-space-12` (3rem), plus `--fx-space-1-5` |
| Fonts | `--fx-font-sans` (IBM Plex Sans), `--fx-font-mono` (IBM Plex Mono) |
| Font sizes | `--fx-text-xs` … `--fx-text-2xl` |
| Weights | `--fx-weight-normal`, `-medium`, `-semibold`, `-bold` |
| Shadows | `--fx-shadow-sm`, `-md`, `-lg` |
| Motion | `--fx-ease`, `--fx-duration-fast`, `--fx-duration`, `--fx-duration-slow` |
| Layout | `--fx-rail-width`, `--fx-header-height`, `--fx-sidebar-width`, `--fx-members-width` |

## Containers that match the theme

Use `Surface` (or `Card`) instead of hard-coded backgrounds, so boxes follow the theme:

```tsx
<Surface level="elevated" padding="md">…</Surface>
<Surface level="tint">Follows the accent colour</Surface>
<Card level="raised" title="Stats" footer={<Button>Open</Button>}>…</Card>
```

Levels: `base`, `sidebar`, `raised`, `elevated`, `input`, `floating`, `strong`, `tint`, `brand`, `success`, `warning`, `danger`, `transparent`.

## Avatar status cut-outs

Presence badges on avatars have a gap ring cut into the avatar (transparent, so it works on any background) and a filled centre for the idle moon, the do-not-disturb bar and the offline ring. The fill uses `--fx-status-backdrop`, which defaults to `--fx-bg-base`. `Surface` sets it automatically. On other custom backgrounds set it yourself:

```css
.my-panel { background: #222; --fx-status-backdrop: #222; }
```

## Fonts

FluxerUI looks best with IBM Plex Sans and IBM Plex Mono (SIL Open Font License). They are not bundled; install `@fontsource/ibm-plex-sans` and `@fontsource/ibm-plex-mono` or load them from Google Fonts. Without them, the system UI font is used.
