import { useCallback, useLayoutEffect, useState, type RefObject } from 'react';
import { computeFloatingPosition, type Align, type FloatingPosition, type Placement } from '../utils/position';

/**
 * Keeps a fixed-position floating element next to its anchor while `open` is
 * true, re-measuring on scroll and resize.
 */
export function useFloating(
  open: boolean,
  anchorRef: RefObject<HTMLElement | null>,
  floatingRef: RefObject<HTMLElement | null>,
  placement: Placement,
  align: Align = 'center',
  offset = 8,
) {
  const [position, setPosition] = useState<FloatingPosition | null>(null);

  const update = useCallback(() => {
    const anchor = anchorRef.current;
    const floating = floatingRef.current;
    if (!anchor || !floating) return;
    setPosition(
      computeFloatingPosition(anchor.getBoundingClientRect(), floating.getBoundingClientRect(), placement, align, offset),
    );
  }, [anchorRef, floatingRef, placement, align, offset]);

  useLayoutEffect(() => {
    if (!open) {
      setPosition(null);
      return;
    }
    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, true);
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update, true);
    };
  }, [open, update]);

  return { position, update };
}
