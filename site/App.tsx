import { useEffect, useState, type ReactNode } from 'react';
import {
  AppShell,
  BookIcon,
  ChannelCategory,
  ChannelHeader,
  ChannelItem,
  ChannelSidebar,
  CompassIcon,
  ExternalLinkIcon,
  GridIcon,
  HashIcon,
  ServerRail,
  ServerRailItem,
  ServerRailSeparator,
  Tabs,
  ThemeProvider,
  ToastProvider,
  Tooltip,
  useAppShell,
  type FxTheme,
} from '@xcrafttm/fluxer-ui';
import { ChatDemo } from '../playground/ChatDemo';
import { DesignSystem } from '../playground/DesignSystem';
import { FormatterPage } from '../playground/FormatterPage';
import { FluxerSymbol, FluxerUILogo, TRADEMARK_NOTE } from './lib/Logo';
import { href, useRoute } from './lib/router';
import { ComponentPage } from './pages/ComponentPage';
import { FormatterGuide } from './pages/FormatterGuide';
import { GettingStarted } from './pages/GettingStarted';
import { Home } from './pages/Home';
import { Tailwind } from './pages/Tailwind';
import { Theming } from './pages/Theming';
import { componentDocs } from './registry';

const GITHUB = 'https://github.com/XCraftTM/FluxerUI';
const DEFAULT_ACCENT = '#4641d9';

type Section = 'guide' | 'components' | 'demos';

const guidePages = [
  { path: '/', title: 'Introduction' },
  { path: '/getting-started', title: 'Getting started' },
  { path: '/theming', title: 'Theming' },
  { path: '/tailwind', title: 'Tailwind CSS' },
  { path: '/formatter', title: 'Message formatter' },
];
const demoPages = [
  { path: '/demo/chat', title: 'Chat app' },
  { path: '/demo/design-system', title: 'Design system' },
  { path: '/demo/formatter', title: 'Formatter playground' },
];

function sectionOf(route: string): Section {
  if (route.startsWith('/components')) return 'components';
  if (route.startsWith('/demo')) return 'demos';
  return 'guide';
}

function readStored<T extends string>(key: string, fallback: T): T {
  try {
    return (localStorage.getItem(key) as T) || fallback;
  } catch {
    return fallback;
  }
}
function store(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* storage unavailable */
  }
}

/** Theme controls sit in the header, or at the bottom of the sidebar drawer on narrow screens. */
function HeaderControls({ children }: { children: ReactNode }) {
  return useAppShell()?.compact ? null : <>{children}</>;
}

function SidebarFooter({ controls }: { controls: ReactNode }) {
  const compact = useAppShell()?.compact;
  return (
    <>
      {compact ? <div className="site-drawer__controls">{controls}</div> : null}
      <div className="site-sidebar-footer">
        v0.1.0 · MIT · Unofficial
        <br />
        {TRADEMARK_NOTE}
      </div>
    </>
  );
}

export function App() {
  const route = useRoute();
  const [theme, setTheme] = useState<FxTheme>(() => readStored('fx-docs-theme', 'dark'));
  const [accent, setAccent] = useState<string>(() => readStored<string>('fx-docs-accent', DEFAULT_ACCENT));
  const [section, setSection] = useState<Section>(sectionOf(route));

  useEffect(() => setSection(sectionOf(route)), [route]);
  useEffect(() => store('fx-docs-theme', theme), [theme]);
  useEffect(() => store('fx-docs-accent', accent), [accent]);

  const doc = route.startsWith('/components/') ? componentDocs.find((d) => `/components/${d.slug}` === route) : undefined;
  let page: ReactNode;
  let title = 'FluxerUI';
  if (route === '/' || route === '') page = <Home />;
  else if (route === '/getting-started') (page = <GettingStarted />), (title = 'Getting started');
  else if (route === '/theming') (page = <Theming />), (title = 'Theming');
  else if (route === '/tailwind') (page = <Tailwind />), (title = 'Tailwind CSS');
  else if (route === '/formatter') (page = <FormatterGuide />), (title = 'Message formatter');
  else if (route === '/components' || route === '/components/') (page = <ComponentPage doc={componentDocs[0]} />), (title = componentDocs[0].name);
  else if (doc) (page = <ComponentPage doc={doc} />), (title = doc.name);
  else page = <Home />;

  useEffect(() => {
    document.title = title === 'FluxerUI' ? 'FluxerUI: React components inspired by Fluxer' : `${title} · FluxerUI`;
  }, [title]);

  // Demos take the whole screen.
  const demo = route === '/demo/chat' ? <ChatDemo /> : route === '/demo/design-system' ? <DesignSystem accent={accent} defaultAccent={DEFAULT_ACCENT} onAccentChange={setAccent} /> : route === '/demo/formatter' ? <FormatterPage /> : null;

  const controls = (
    <div className="site-controls">
      <Tabs<FxTheme>
        label="Theme"
        value={theme}
        onValueChange={setTheme}
        items={[
          { value: 'dark', label: 'Dark' },
          { value: 'coal', label: 'Coal' },
          { value: 'light', label: 'Light' },
        ]}
      />
      <Tooltip content="Accent colour">
        <label className="pg-accent" style={{ background: accent }}>
          <input type="color" value={accent} onChange={(e) => setAccent(e.target.value)} aria-label="Accent colour" />
        </label>
      </Tooltip>
    </div>
  );

  const nav = (
    <ChannelSidebar title="FluxerUI" footer={<SidebarFooter controls={controls} />}>
      {section === 'guide' ? (
        <ChannelCategory name="Guide">
          {guidePages.map((p) => (
            <ChannelItem key={p.path} name={p.title} icon={<BookIcon />} href={href(p.path)} selected={route === p.path || (p.path === '/' && route === '')} />
          ))}
        </ChannelCategory>
      ) : null}
      {section === 'components'
        ? [...new Set(componentDocs.map((d) => d.group))].map((group) => (
            <ChannelCategory key={group} name={group}>
              {componentDocs
                .filter((d) => d.group === group)
                .map((d) => (
                  <ChannelItem key={d.slug} name={d.name} href={href(`/components/${d.slug}`)} selected={route === `/components/${d.slug}` || (route.startsWith('/components') && !doc && d === componentDocs[0])} />
                ))}
            </ChannelCategory>
          ))
        : null}
      {section === 'demos' ? (
        <ChannelCategory name="Live demos">
          {demoPages.map((p) => (
            <ChannelItem key={p.path} name={p.title} icon={<CompassIcon />} href={href(p.path)} selected={route === p.path} />
          ))}
        </ChannelCategory>
      ) : null}
      <ChannelCategory name="Links">
        <ChannelItem name="GitHub" icon={<ExternalLinkIcon />} href={GITHUB} target="_blank" rel="noreferrer" />
        <ChannelItem name="Fluxer (inspiration)" icon={<FluxerSymbol size={18} />} href="https://fluxer.com" target="_blank" rel="noreferrer" />
      </ChannelCategory>
    </ChannelSidebar>
  );

  const rail = (
    <ServerRail label="Sections">
      <ServerRailItem name="FluxerUI home" variant="home" icon={<FluxerUILogo size={48} />} className="site-logo-button" selected={route === '/' || route === ''} onClick={() => (window.location.hash = '/')} />
      <ServerRailSeparator />
      <ServerRailItem name="Guide" icon={<BookIcon />} selected={section === 'guide' && route !== '/' && route !== ''} onClick={() => (window.location.hash = '/getting-started')} />
      <ServerRailItem name="Components" icon={<GridIcon />} selected={section === 'components'} onClick={() => (window.location.hash = '/components/button')} />
      <ServerRailItem name="Live demos" icon={<CompassIcon />} selected={section === 'demos'} onClick={() => (window.location.hash = '/demo/chat')} />
    </ServerRail>
  );

  return (
    <ThemeProvider theme={theme} accent={accent} fill>
      <ToastProvider>
        {demo ? (
          <div className="site-demo">
            <div className="site-demo__bar">
              <a href={href('/')} className="site-demo__back">
                ← Docs
              </a>
              <Tabs
                label="Demo"
                variant="pill"
                value={route}
                onValueChange={(value) => (window.location.hash = value)}
                items={demoPages.map((p) => ({ value: p.path, label: p.title }))}
              />
              <span style={{ flex: 1 }} />
              {controls}
            </div>
            <div className="site-demo__body">{demo}</div>
          </div>
        ) : (
          <AppShell
            rail={rail}
            sidebar={nav}
            header={
              <ChannelHeader
                title={title}
                icon={<HashIcon />}
                actions={<HeaderControls>{controls}</HeaderControls>}
              />
            }
          >
            <div className="site-main fx-scroll">{page}</div>
          </AppShell>
        )}
      </ToastProvider>
    </ThemeProvider>
  );
}
