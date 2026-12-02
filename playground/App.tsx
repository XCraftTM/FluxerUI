import { useEffect, useState } from 'react';
import { CloseIcon, GearIcon, IconButton, Tabs, ThemeProvider, ToastProvider, Tooltip, type FxTheme } from '@xcrafttm/fluxer-ui';
import { ChatDemo } from './ChatDemo';
import { DesignSystem } from './DesignSystem';
import { FormatterPage } from './FormatterPage';

type View = 'chat' | 'design' | 'formatter';

const DEFAULT_ACCENT = '#4641d9';

function readHash(): View {
  const hash = window.location.hash.replace('#', '');
  return hash === 'design' || hash === 'formatter' ? hash : 'chat';
}

export function App() {
  const [theme, setTheme] = useState<FxTheme>('dark');
  const [view, setView] = useState<View>(readHash);
  const [accent, setAccent] = useState(DEFAULT_ACCENT);
  const [toolbarOpen, setToolbarOpen] = useState(false);

  useEffect(() => {
    window.location.hash = view;
  }, [view]);

  return (
    <ThemeProvider theme={theme} accent={accent} fill>
      <ToastProvider>
        {view === 'chat' ? <ChatDemo /> : null}
        {view === 'design' ? <DesignSystem accent={accent} onAccentChange={setAccent} defaultAccent={DEFAULT_ACCENT} /> : null}
        {view === 'formatter' ? <FormatterPage /> : null}
        <div className={toolbarOpen ? 'pg-toolbar pg-toolbar--open' : 'pg-toolbar'}>
          <IconButton
            className="pg-toolbar__toggle"
            label={toolbarOpen ? 'Hide playground controls' : 'Show playground controls'}
            icon={toolbarOpen ? <CloseIcon /> : <GearIcon />}
            variant="filled"
            onClick={() => setToolbarOpen((v) => !v)}
          />
          <Tabs<View>
            label="Page"
            value={view}
            onValueChange={setView}
            items={[
              { value: 'chat', label: 'Chat demo' },
              { value: 'design', label: 'Design system' },
              { value: 'formatter', label: 'Message formatter' },
            ]}
          />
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
      </ToastProvider>
    </ThemeProvider>
  );
}
