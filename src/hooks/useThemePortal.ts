import { useEffect, useState } from 'react';
import { useThemeVars, type FxTheme } from '../theme/ThemeProvider';

/**
 * Creates a themed container on document.body for portals (tooltips, menus,
 * modals), so floating UI keeps the theme even though it renders outside the
 * ThemeProvider's DOM subtree.
 */
export function useThemePortal(active: boolean, theme: FxTheme): HTMLElement | null {
  const [node, setNode] = useState<HTMLElement | null>(null);
  const vars = useThemeVars();

  useEffect(() => {
    if (!active) return;
    const el = document.createElement('div');
    el.className = 'fx-root fx-portal';
    el.setAttribute('data-fx-theme', theme);
    // Carry the accent and token overrides over, since the portal lives outside the provider.
    for (const [name, value] of Object.entries(vars)) el.style.setProperty(name, String(value));
    document.body.appendChild(el);
    setNode(el);
    return () => {
      el.remove();
      setNode(null);
    };
  }, [active, theme, vars]);

  return node;
}
