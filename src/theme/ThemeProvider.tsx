import '../styles/index.css';
import { createContext, forwardRef, useContext, useMemo, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../utils/cx';

export type FxTheme = 'dark' | 'coal' | 'light';

/**
 * Names of the design tokens you can override through `tokens`, without the
 * `--fx-` prefix (e.g. "bg-base", "radius-lg", "font-sans").
 */
export type FxTokenName =
  | 'brand'
  | 'brand-secondary'
  | 'brand-light'
  | 'brand-contrast'
  | 'bg-base'
  | 'bg-sidebar'
  | 'bg-sidebar-raised'
  | 'bg-elevated'
  | 'bg-input'
  | 'bg-header'
  | 'bg-rail-item'
  | 'bg-floating'
  | 'bg-strong'
  | 'bg-strongest'
  | 'bg-hover'
  | 'bg-selected'
  | 'border'
  | 'border-strong'
  | 'text-strong'
  | 'text-chat'
  | 'text-normal'
  | 'text-muted'
  | 'text-subtle'
  | 'text-faint'
  | 'text-ghost'
  | 'text-link'
  | 'status-online'
  | 'status-idle'
  | 'status-dnd'
  | 'status-offline'
  | 'success'
  | 'danger'
  | 'warning'
  | 'mention'
  | 'font-sans'
  | 'font-mono'
  | 'radius-sm'
  | 'radius-md'
  | 'radius-lg'
  | 'radius-xl'
  | 'radius-2xl'
  | (string & {});

interface ThemeContextValue {
  theme: FxTheme;
  accent?: string;
  tokens?: Partial<Record<FxTokenName, string>>;
}

const ThemeContext = createContext<ThemeContextValue>({ theme: 'dark' });

/** Returns the theme of the nearest ThemeProvider (defaults to "dark"). */
export function useTheme(): FxTheme {
  return useContext(ThemeContext).theme;
}

/** Returns the accent colour set on the nearest ThemeProvider, if any. */
export function useAccent(): string | undefined {
  return useContext(ThemeContext).accent;
}

/** The accent and token overrides in effect, as CSS custom properties. */
export function useThemeVars(): CSSProperties {
  const { accent, tokens } = useContext(ThemeContext);
  return useMemo(() => themeStyle(accent, tokens), [accent, tokens]);
}

/** Picks black or white text for readable contrast on a #rgb / #rrggbb colour. */
export function readableTextOn(color: string): string | undefined {
  const hex = color.trim().replace('#', '');
  const full = hex.length === 3 ? hex.split('').map((c) => c + c).join('') : hex;
  if (!/^[0-9a-f]{6}$/i.test(full)) return undefined;
  const n = parseInt(full, 16);
  const channel = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  const luminance = 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255);
  return luminance > 0.45 ? '#000000' : '#ffffff';
}

/** Turns an accent colour and token overrides into CSS custom properties. */
export function themeStyle(accent?: string, tokens?: Partial<Record<FxTokenName, string>>): CSSProperties {
  const style: Record<string, string> = {};
  if (accent) {
    style['--fx-brand'] = accent;
    const contrast = readableTextOn(accent);
    if (contrast) style['--fx-brand-contrast'] = contrast;
  }
  if (tokens) {
    for (const [name, value] of Object.entries(tokens)) {
      if (value != null) style[name.startsWith('--') ? name : `--fx-${name}`] = value;
    }
  }
  return style as CSSProperties;
}

export interface ThemeProviderProps extends HTMLAttributes<HTMLDivElement> {
  /** Which colour theme to apply. Defaults to "dark". */
  theme?: FxTheme;
  /**
   * Main accent colour (any CSS colour, e.g. "#e5487a"). Buttons, links,
   * switches, focus rings, mentions, sliders and highlights all follow it.
   */
  accent?: string;
  /**
   * Override any design token, e.g. `{ 'bg-base': '#000', 'radius-lg': '4px' }`.
   * Keys are token names without the `--fx-` prefix.
   */
  tokens?: Partial<Record<FxTokenName, string>>;
  /**
   * Fill the parent (height: 100%). Handy when the provider wraps a full-page
   * AppShell. Defaults to false.
   */
  fill?: boolean;
  children?: ReactNode;
}

/**
 * Root of every FluxerUI tree. It applies the theme's CSS variables and base
 * typography to its subtree, so FluxerUI can live inside any existing page.
 * Providers can be nested to theme a single section differently.
 */
export const ThemeProvider = forwardRef<HTMLDivElement, ThemeProviderProps>(function ThemeProvider(
  { theme = 'dark', accent, tokens, fill = false, className, style, children, ...rest },
  ref,
) {
  const parent = useContext(ThemeContext);
  const effectiveAccent = accent ?? parent.accent;
  const effectiveTokens = useMemo(() => (tokens || parent.tokens ? { ...parent.tokens, ...tokens } : undefined), [tokens, parent.tokens]);
  const value = useMemo(() => ({ theme, accent: effectiveAccent, tokens: effectiveTokens }), [theme, effectiveAccent, effectiveTokens]);
  const vars = useMemo(() => themeStyle(effectiveAccent, tokens), [effectiveAccent, tokens]);
  return (
    <ThemeContext.Provider value={value}>
      <div
        ref={ref}
        data-fx-theme={theme}
        className={cx('fx-root', className)}
        style={{ ...vars, ...(fill ? { height: '100%' } : null), ...style }}
        {...rest}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
});
