import { useEffect, useRef, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { useFloating } from '../../hooks/useFloating';
import { useThemePortal } from '../../hooks/useThemePortal';
import { useTheme } from '../../theme/ThemeProvider';
import { cx } from '../../utils/cx';
import type { Align, Placement } from '../../utils/position';
import './Popover.css';

export interface PopoverProps {
  open: boolean;
  onClose: () => void;
  /** Element the popover is positioned next to. */
  anchorRef: RefObject<HTMLElement | null>;
  placement?: Placement;
  align?: Align;
  /** Accessible label of the dialog. */
  label?: string;
  className?: string;
  children: ReactNode;
}

/**
 * A floating panel anchored to an element (profile cards, pickers...). Closes
 * on outside click and Escape, and returns focus to the anchor.
 */
export function Popover({ open, onClose, anchorRef, placement = 'right', align = 'start', label, className, children }: PopoverProps) {
  const theme = useTheme();
  const portal = useThemePortal(open, theme);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const { position, update } = useFloating(open, anchorRef, panelRef, placement, align, 8);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!portal) return;
    update();
    const raf = requestAnimationFrame(() => panelRef.current?.focus());
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target) || anchorRef.current?.contains(target)) return;
      if ((target as Element).closest?.('.fx-menu, .fx-popover')) return;
      onCloseRef.current();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onCloseRef.current();
        anchorRef.current?.focus?.();
      }
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('keydown', onKeyDown);
    // Content (e.g. images) can change the size after the first measure.
    const observer = new ResizeObserver(() => update());
    if (panelRef.current) observer.observe(panelRef.current);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [portal, update, anchorRef]);

  if (!open || !portal) return null;
  return createPortal(
    <div
      ref={panelRef}
      role="dialog"
      aria-label={label}
      tabIndex={-1}
      className={cx('fx-popover', className)}
      style={{ top: position?.top ?? 0, left: position?.left ?? 0, visibility: position ? 'visible' : 'hidden' }}
    >
      {children}
    </div>,
    portal,
  );
}
