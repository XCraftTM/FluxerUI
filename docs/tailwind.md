# Using FluxerUI with Tailwind CSS

FluxerUI works in Tailwind CSS apps (tested with Tailwind v4.3 and v3.4). Components render the same with or without Tailwind's base reset (preflight), and you can use Tailwind classes for layout around and on FluxerUI components.

## Tailwind v4 (recommended setup)

Put this in your main CSS file instead of importing `styles.css` from JavaScript:

```css
/* app.css */
@layer theme, base, fluxer-ui, components, utilities;

@import "tailwindcss";
@import "@xcrafttm/fluxer-ui/styles.css" layer(fluxer-ui);
@import "@xcrafttm/fluxer-ui/tailwind.css";
```

What each line does:

1. **The `@layer` line** sets the order of the cascade layers: Tailwind's reset, then FluxerUI, then your Tailwind classes. It must come first.
2. **`layer(fluxer-ui)`** puts FluxerUI's styles in that layer. Because Tailwind's utilities layer comes later, a class like `bg-red-500` or `rounded-none` on a FluxerUI component wins over the component's own style.
3. **`tailwind.css`** (optional) adds FluxerUI's design tokens to your Tailwind theme, so you can style your own elements with them (see below).

### Without the layer setup

Importing the stylesheet the usual way also works:

```ts
import '@xcrafttm/fluxer-ui/styles.css';
```

Everything renders correctly and layout classes (`mt-4`, `w-64`, `grid`…) work on components. Only *overriding* a component's own look needs Tailwind's important modifier, for example `bg-red-500!`, because Tailwind v4 classes live in a cascade layer and un-layered CSS always wins over layered CSS.

## Tailwind v3

Import FluxerUI's stylesheet before your Tailwind CSS, the normal way:

```ts
// main.tsx
import '@xcrafttm/fluxer-ui/styles.css';
import './index.css'; // @tailwind base; @tailwind components; @tailwind utilities;
```

Don't use the `layer()` import with v3: v3 doesn't use native cascade layers, so a layered FluxerUI would lose to Tailwind's reset. Layout classes work as usual; to override a component's own look, use the important modifier: `!bg-red-500`.

## Tailwind classes for FluxerUI's colours

The token classes follow the active theme (dark, coal, light) and the accent colour, and work inside a `ThemeProvider`:

```tsx
<div className="bg-fx-elevated text-fx-strong border border-fx-border rounded-fx-xl p-4 font-fx">
  <span className="text-fx-brand-light">Matches FluxerUI</span>
</div>
```

| Kind | Classes (use with `bg-`, `text-`, `border-`…) |
| --- | --- |
| Backgrounds | `fx-base`, `fx-sidebar`, `fx-raised`, `fx-elevated`, `fx-input`, `fx-floating`, `fx-hover`, `fx-selected` |
| Text | `fx-strong`, `fx-normal`, `fx-muted`, `fx-subtle`, `fx-faint`, `fx-link` |
| Brand | `fx-brand`, `fx-brand-secondary`, `fx-brand-light`, `fx-brand-contrast`, `fx-tint` |
| Status | `fx-online`, `fx-idle`, `fx-dnd`, `fx-offline`, `fx-success`, `fx-danger`, `fx-warning` |
| Borders | `fx-border`, `fx-border-strong` |
| Radius | `rounded-fx-sm`, `-md`, `-lg`, `-xl`, `-2xl` |
| Fonts | `font-fx`, `font-fx-mono` |
| Shadows | `shadow-fx-sm`, `-md`, `-lg` |

- **v4:** `@import "@xcrafttm/fluxer-ui/tailwind.css";` (see above).
- **v3:** add this to `tailwind.config.js`:

```js
const fx = (name) => `var(--fx-${name})`;

export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        fx: {
          base: fx('bg-base'), sidebar: fx('bg-sidebar'), raised: fx('bg-sidebar-raised'), elevated: fx('bg-elevated'),
          input: fx('bg-input'), floating: fx('bg-floating'), hover: fx('bg-hover'), selected: fx('bg-selected'),
          strong: fx('text-strong'), normal: fx('text-normal'), muted: fx('text-muted'), subtle: fx('text-subtle'),
          faint: fx('text-faint'), link: fx('text-link'),
          brand: fx('brand'), 'brand-secondary': fx('brand-secondary'), 'brand-light': fx('brand-light'),
          'brand-contrast': fx('brand-contrast'), tint: fx('brand-tint'),
          online: fx('status-online'), idle: fx('status-idle'), dnd: fx('status-dnd'), offline: fx('status-offline'),
          success: fx('success'), danger: fx('danger'), warning: fx('warning'),
          border: fx('border'), 'border-strong': fx('border-strong'),
        },
      },
      borderRadius: { 'fx-sm': fx('radius-sm'), 'fx-md': fx('radius-md'), 'fx-lg': fx('radius-lg'), 'fx-xl': fx('radius-xl'), 'fx-2xl': fx('radius-2xl') },
      fontFamily: { fx: fx('font-sans'), 'fx-mono': fx('font-mono') },
      boxShadow: { 'fx-sm': fx('shadow-sm'), 'fx-md': fx('shadow-md'), 'fx-lg': fx('shadow-lg') },
    },
  },
};
```

## Notes

- FluxerUI's styles only apply inside a `ThemeProvider`, so Tailwind-styled parts of your app are never affected by it.
- Tailwind's `dark:` variant is independent of FluxerUI's themes. If you switch both together, set FluxerUI's `theme` prop from the same state you use for Tailwind's dark mode.
