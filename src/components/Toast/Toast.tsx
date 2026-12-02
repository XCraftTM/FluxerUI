import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useThemePortal } from '../../hooks/useThemePortal';
import { AlertCircleIcon, CheckIcon, CloseIcon, InfoIcon, WarningIcon } from '../../icons/Icon';
import { useTheme } from '../../theme/ThemeProvider';
import { cx } from '../../utils/cx';
import './Toast.css';

export type ToastTone = 'info' | 'success' | 'warning' | 'error';

export interface ToastOptions {
  title: ReactNode;
  description?: ReactNode;
  tone?: ToastTone;
  /** Milliseconds before it hides. 0 keeps it until dismissed. Defaults to 4000. */
  duration?: number;
  /** Optional action button, e.g. "Undo". */
  action?: { label: string; onClick: () => void };
}

interface ToastEntry extends ToastOptions {
  id: number;
}

interface ToastApi {
  /** Shows a toast and returns its id. */
  toast: (options: ToastOptions | string) => number;
  dismiss: (id: number) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

/** Returns `{ toast, dismiss }`. Must be used inside a <ToastProvider>. */
export function useToast(): ToastApi {
  const api = useContext(ToastContext);
  if (!api) throw new Error('useToast must be used inside <ToastProvider>.');
  return api;
}

const icons: Record<ToastTone, ReactNode> = {
  info: <InfoIcon />,
  success: <CheckIcon />,
  warning: <WarningIcon />,
  error: <AlertCircleIcon />,
};

export interface ToastProviderProps {
  children: ReactNode;
  /** Where toasts stack. Defaults to bottom-center. */
  position?: 'bottom-center' | 'bottom-right' | 'top-center' | 'top-right';
  /** Max toasts on screen. Defaults to 4. */
  limit?: number;
}

/** Provides `useToast()` and renders the toast stack. Place it inside <ThemeProvider>. */
export function ToastProvider({ children, position = 'bottom-center', limit = 4 }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastEntry[]>([]);
  const nextId = useRef(1);
  const theme = useTheme();
  const portal = useThemePortal(true, theme);

  const dismiss = useCallback((id: number) => setToasts((list) => list.filter((t) => t.id !== id)), []);
  const toast = useCallback(
    (options: ToastOptions | string) => {
      const entry: ToastEntry = { id: nextId.current++, ...(typeof options === 'string' ? { title: options } : options) };
      setToasts((list) => [...list, entry].slice(-limit));
      return entry.id;
    },
    [limit],
  );
  const api = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      {portal
        ? createPortal(
            <div className={cx('fx-toasts', `fx-toasts--${position}`)} role="region" aria-label="Notifications">
              {toasts.map((t) => (
                <ToastItem key={t.id} entry={t} onDismiss={() => dismiss(t.id)} />
              ))}
            </div>,
            portal,
          )
        : null}
    </ToastContext.Provider>
  );
}

function ToastItem({ entry, onDismiss }: { entry: ToastEntry; onDismiss: () => void }) {
  const { title, description, tone = 'info', duration = 4000, action } = entry;
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!duration || paused) return;
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [duration, paused, onDismiss]);

  return (
    <div
      className={cx('fx-toast', `fx-toast--${tone}`)}
      role={tone === 'error' ? 'alert' : 'status'}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <span className="fx-toast__icon">{icons[tone]}</span>
      <div className="fx-toast__text">
        <div className="fx-toast__title">{title}</div>
        {description ? <div className="fx-toast__description">{description}</div> : null}
      </div>
      {action ? (
        <button
          type="button"
          className="fx-toast__action fx-focusable"
          onClick={() => {
            action.onClick();
            onDismiss();
          }}
        >
          {action.label}
        </button>
      ) : null}
      <button type="button" className="fx-toast__close fx-focusable" aria-label="Dismiss" onClick={onDismiss}>
        <CloseIcon size={16} />
      </button>
    </div>
  );
}
