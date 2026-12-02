import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { cx } from '../../utils/cx';
import './AppShell.css';

/** Below this width (of the shell itself, not the window) the sidebar becomes a drawer. */
export const SHELL_COMPACT_WIDTH = 768;
/** Below this width the member list becomes a drawer. */
export const SHELL_ASIDE_WIDTH = 1100;

export interface AppShellState {
  /** True when the shell is narrower than SHELL_COMPACT_WIDTH: rail and sidebar live in a drawer. */
  compact: boolean;
  /** True when the aside (member list) is shown inline rather than as a drawer. */
  asideInline: boolean;
  /** Whether the shell has a sidebar/rail to open. */
  hasNav: boolean;
  /** Whether the shell has an aside to open. */
  hasAside: boolean;
  navOpen: boolean;
  asideOpen: boolean;
  setNavOpen: (open: boolean) => void;
  setAsideOpen: (open: boolean) => void;
  toggleNav: () => void;
  /**
   * Toggles the member list: as a drawer when it can't be inline, otherwise it
   * calls `onAsideToggle` so you can show or hide the inline column.
   */
  toggleAside: () => void;
}

const AppShellContext = createContext<AppShellState | null>(null);

/**
 * Layout state of the nearest AppShell (compact mode, drawers). Returns null
 * outside an AppShell. Use it to adapt headers or buttons to small screens.
 */
export function useAppShell(): AppShellState | null {
  return useContext(AppShellContext);
}

export interface AppShellProps extends HTMLAttributes<HTMLDivElement> {
  /** Far-left column, usually a <ServerRail>. */
  rail?: ReactNode;
  /** Second column, usually a <ChannelSidebar>. */
  sidebar?: ReactNode;
  /** Right column, usually a <MemberList>. Becomes a drawer on narrower layouts. */
  aside?: ReactNode;
  /** Top bar of the main column, usually a <ChannelHeader>. */
  header?: ReactNode;
  /** Hide the sidebar (e.g. for a focus mode). */
  sidebarHidden?: boolean;
  /** Hide the inline aside column (the drawer can still be opened in compact layouts). */
  asideHidden?: boolean;
  /** Called by `toggleAside()` when the aside is inline (to flip `asideHidden`). */
  onAsideToggle?: () => void;
  /** Override the automatic width detection. */
  compact?: boolean;
  /** Main column content. */
  children?: ReactNode;
}

/**
 * The chat layout: server rail, channel sidebar, main column with a header,
 * and an optional member list. It adapts to its own width (so it also works
 * inside a smaller box): the member list turns into a drawer below 1100px and
 * the rail + sidebar turn into a drawer below 768px, opened from the header.
 * Give its parent a height (e.g. 100vh).
 */
export const AppShell = forwardRef<HTMLDivElement, AppShellProps>(function AppShell(
  { rail, sidebar, aside, header, sidebarHidden, asideHidden, onAsideToggle, compact: compactProp, className, children, ...rest },
  ref,
) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [width, setWidth] = useState<number | null>(null);
  const [navOpen, setNavOpen] = useState(false);
  const [asideOpen, setAsideOpen] = useState(false);

  useLayoutEffect(() => {
    const el = rootRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const measure = () => setWidth(el.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const compact = compactProp ?? (width !== null && width < SHELL_COMPACT_WIDTH);
  const asideInline = !compact && (width === null || width >= SHELL_ASIDE_WIDTH);
  const hasNav = Boolean(rail || (sidebar && !sidebarHidden));
  const hasAside = Boolean(aside);

  // Drawers close when the layout no longer needs them.
  useEffect(() => {
    if (!compact) setNavOpen(false);
  }, [compact]);
  useEffect(() => {
    if (asideInline) setAsideOpen(false);
  }, [asideInline]);

  const anyDrawer = (compact && navOpen) || (!asideInline && asideOpen);
  useEffect(() => {
    if (!anyDrawer) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setNavOpen(false);
        setAsideOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [anyDrawer]);

  const toggleNav = useCallback(() => setNavOpen((open) => !open), []);
  const toggleAside = useCallback(() => {
    if (asideInline) onAsideToggle?.();
    else setAsideOpen((open) => !open);
  }, [asideInline, onAsideToggle]);

  const state = useMemo<AppShellState>(
    () => ({ compact, asideInline, hasNav, hasAside, navOpen, asideOpen, setNavOpen, setAsideOpen, toggleNav, toggleAside }),
    [compact, asideInline, hasNav, hasAside, navOpen, asideOpen, toggleNav, toggleAside],
  );

  // In the drawer, choosing a channel (a link or button inside the channel list) closes it.
  const onNavClick = (event: MouseEvent<HTMLDivElement>) => {
    if (!compact) return;
    if ((event.target as Element).closest('.fx-channel__main, .fx-member')) setNavOpen(false);
  };

  const showAsideColumn = hasAside && (asideInline ? !asideHidden : true);

  return (
    <AppShellContext.Provider value={state}>
      <div
        ref={(node) => {
          rootRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        className={cx(
          'fx-shell',
          compact && 'fx-shell--compact',
          !asideInline && 'fx-shell--aside-drawer',
          compact && navOpen && 'fx-shell--nav-open',
          !asideInline && asideOpen && 'fx-shell--aside-open',
          className,
        )}
        {...rest}
      >
        {hasNav ? (
          <div className="fx-shell__nav" onClick={onNavClick} aria-hidden={compact && !navOpen ? true : undefined}>
            {rail ? <div className="fx-shell__rail">{rail}</div> : null}
            {sidebar && !sidebarHidden ? <div className="fx-shell__sidebar">{sidebar}</div> : null}
          </div>
        ) : null}
        <main className="fx-shell__main">
          {header ? <div className="fx-shell__header">{header}</div> : null}
          <div className="fx-shell__body">
            <div className="fx-shell__content">{children}</div>
            {showAsideColumn ? (
              <div className="fx-shell__aside" aria-hidden={!asideInline && !asideOpen ? true : undefined}>
                {aside}
              </div>
            ) : null}
          </div>
        </main>
        {anyDrawer ? (
          <div
            className="fx-shell__scrim"
            aria-hidden="true"
            onClick={() => {
              setNavOpen(false);
              setAsideOpen(false);
            }}
          />
        ) : null}
      </div>
    </AppShellContext.Provider>
  );
});

