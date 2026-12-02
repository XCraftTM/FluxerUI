import {
  cloneElement,
  isValidElement,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactElement,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { useFloating } from '../../hooks/useFloating';
import { useThemePortal } from '../../hooks/useThemePortal';
import { useTheme } from '../../theme/ThemeProvider';
import { cx } from '../../utils/cx';
import type { Placement } from '../../utils/position';
import './Tooltip.css';

export interface TooltipProps {
  content: ReactNode;
  placement?: Placement;
  /** Delay before showing, in ms. Defaults to 300. */
  delay?: number;
  /** Disable without unwrapping the child. */
  disabled?: boolean;
  /** Larger, bolder text, as used for server names in the rail. */
  size?: 'sm' | 'lg';
  /** A single element that accepts ref and event handlers. */
  children: ReactElement;
}

type TriggerProps = {
  ref?: unknown;
  onMouseEnter?: (e: unknown) => void;
  onMouseLeave?: (e: unknown) => void;
  onFocus?: (e: unknown) => void;
  onBlur?: (e: unknown) => void;
  'aria-describedby'?: string;
};

/** Shows a small label next to its child on hover and keyboard focus. */
export function Tooltip({ content, placement = 'top', delay = 300, disabled = false, size = 'sm', children }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const anchorRef = useRef<HTMLElement | null>(null);
  const floatingRef = useRef<HTMLDivElement | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const id = useId();
  const theme = useTheme();
  const portal = useThemePortal(open, theme);
  const { position, update } = useFloating(open, anchorRef, floatingRef, placement, 'center', 8);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (portal) update();
  }, [portal, update]);

  if (!isValidElement(children)) return children;
  const childProps = children.props as TriggerProps;

  const show = () => {
    if (disabled) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), delay);
  };
  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };

  const trigger = cloneElement(children as ReactElement<TriggerProps>, {
    ref: (node: HTMLElement | null) => {
      anchorRef.current = node;
      const childRef = (children as unknown as { ref?: unknown }).ref ?? childProps.ref;
      if (typeof childRef === 'function') childRef(node);
      else if (childRef && typeof childRef === 'object') (childRef as { current: unknown }).current = node;
    },
    onMouseEnter: (e: unknown) => {
      childProps.onMouseEnter?.(e);
      show();
    },
    onMouseLeave: (e: unknown) => {
      childProps.onMouseLeave?.(e);
      hide();
    },
    onFocus: (e: unknown) => {
      childProps.onFocus?.(e);
      show();
    },
    onBlur: (e: unknown) => {
      childProps.onBlur?.(e);
      hide();
    },
    'aria-describedby': open ? id : childProps['aria-describedby'],
  });

  return (
    <>
      {trigger}
      {open && portal
        ? createPortal(
            <div
              ref={floatingRef}
              id={id}
              role="tooltip"
              className={cx('fx-tooltip', `fx-tooltip--${size}`, position && `fx-tooltip--${position.placement}`)}
              style={{
                top: position?.top ?? 0,
                left: position?.left ?? 0,
                visibility: position ? 'visible' : 'hidden',
              }}
            >
              {content}
            </div>,
            portal,
          )
        : null}
    </>
  );
}
