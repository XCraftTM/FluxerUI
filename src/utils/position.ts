export type Placement = 'top' | 'bottom' | 'left' | 'right';
export type Align = 'start' | 'center' | 'end';

export interface FloatingPosition {
  top: number;
  left: number;
  placement: Placement;
}

const opposite: Record<Placement, Placement> = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };

function compute(anchor: DOMRect, floating: DOMRect, placement: Placement, align: Align, offset: number) {
  let top = 0;
  let left = 0;
  if (placement === 'top' || placement === 'bottom') {
    top = placement === 'top' ? anchor.top - floating.height - offset : anchor.bottom + offset;
    if (align === 'start') left = anchor.left;
    else if (align === 'end') left = anchor.right - floating.width;
    else left = anchor.left + anchor.width / 2 - floating.width / 2;
  } else {
    left = placement === 'left' ? anchor.left - floating.width - offset : anchor.right + offset;
    if (align === 'start') top = anchor.top;
    else if (align === 'end') top = anchor.bottom - floating.height;
    else top = anchor.top + anchor.height / 2 - floating.height / 2;
  }
  return { top, left };
}

function fits(pos: { top: number; left: number }, floating: DOMRect, margin: number) {
  return (
    pos.top >= margin &&
    pos.left >= margin &&
    pos.top + floating.height <= window.innerHeight - margin &&
    pos.left + floating.width <= window.innerWidth - margin
  );
}

/**
 * Positions a floating element (fixed positioning) next to an anchor, flipping
 * to the opposite side when it would overflow and clamping it to the viewport.
 */
export function computeFloatingPosition(
  anchor: DOMRect,
  floating: DOMRect,
  placement: Placement,
  align: Align = 'center',
  offset = 8,
  margin = 8,
): FloatingPosition {
  let finalPlacement = placement;
  let pos = compute(anchor, floating, placement, align, offset);
  if (!fits(pos, floating, margin)) {
    const flipped = compute(anchor, floating, opposite[placement], align, offset);
    if (fits(flipped, floating, margin)) {
      pos = flipped;
      finalPlacement = opposite[placement];
    }
  }
  const maxLeft = window.innerWidth - floating.width - margin;
  const maxTop = window.innerHeight - floating.height - margin;
  return {
    top: Math.max(margin, Math.min(pos.top, maxTop)),
    left: Math.max(margin, Math.min(pos.left, maxLeft)),
    placement: finalPlacement,
  };
}
