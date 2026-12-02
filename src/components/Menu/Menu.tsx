import {
  cloneElement,
  createContext,
  isValidElement,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactElement,
  type ReactNode,
  type RefObject,
} from 'react';
import { createPortal } from 'react-dom';
import { useFloating } from '../../hooks/useFloating';
import { useThemePortal } from '../../hooks/useThemePortal';
import { CheckIcon, ChevronRightIcon } from '../../icons/Icon';
import { useTheme } from '../../theme/ThemeProvider';
import { cx } from '../../utils/cx';
import type { Align, Placement } from '../../utils/position';
import { Slider, type SliderProps } from '../Slider/Slider';
import './Menu.css';

/** Closes the whole menu tree (root and any open submenus). */
const MenuCloseContext = createContext<() => void>(() => {});

const ITEM_SELECTOR = '[role="menuitem"], [role="menuitemcheckbox"], [role="menuitemradio"]';

function focusItem(menu: HTMLElement | null, direction: 1 | -1 | 'first' | 'last') {
  if (!menu) return;
  const items = Array.from(menu.querySelectorAll<HTMLElement>(ITEM_SELECTOR)).filter(
    (item) => item.getAttribute('aria-disabled') !== 'true' && item.closest('.fx-menu') === menu,
  );
  if (items.length === 0) return;
  const current = items.indexOf(document.activeElement as HTMLElement);
  let next = 0;
  if (direction === 'first') next = 0;
  else if (direction === 'last') next = items.length - 1;
  else next = current === -1 ? (direction === 1 ? 0 : items.length - 1) : (current + direction + items.length) % items.length;
  items[next].focus();
}

interface MenuSurfaceProps {
  open: boolean;
  /** Close just this surface (Escape / ArrowLeft in a submenu). */
  onClose: () => void;
  /** Close the whole tree (outside click, Tab, item selected). */
  onCloseAll: () => void;
  anchorRef: RefObject<HTMLElement | null>;
  placement: Placement;
  align: Align;
  label?: string;
  className?: string;
  isSubmenu?: boolean;
  children: ReactNode;
}

function MenuSurface({ open, onClose, onCloseAll, anchorRef, placement, align, label, className, isSubmenu, children }: MenuSurfaceProps) {
  const theme = useTheme();
  const portal = useThemePortal(open, theme);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const { position, update } = useFloating(open, anchorRef, menuRef, placement, align, isSubmenu ? 2 : 6);

  useEffect(() => {
    if (!portal) return;
    update();
    const raf = requestAnimationFrame(() => (isSubmenu ? focusItem(menuRef.current, 'first') : menuRef.current?.focus()));
    if (isSubmenu) return () => cancelAnimationFrame(raf);
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Element;
      if (target.closest?.('.fx-menu') || anchorRef.current?.contains(target)) return;
      onCloseAll();
    };
    document.addEventListener('pointerdown', onPointerDown, true);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('pointerdown', onPointerDown, true);
    };
  }, [portal, update, onCloseAll, anchorRef, isSubmenu]);

  const onKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (event.target instanceof HTMLElement && event.target.closest('.fx-menu') !== menuRef.current) return;
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        focusItem(menuRef.current, 1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        focusItem(menuRef.current, -1);
        break;
      case 'Home':
        event.preventDefault();
        focusItem(menuRef.current, 'first');
        break;
      case 'End':
        event.preventDefault();
        focusItem(menuRef.current, 'last');
        break;
      case 'ArrowLeft':
        if (isSubmenu) {
          event.preventDefault();
          event.stopPropagation();
          onClose();
        }
        break;
      case 'Escape':
        event.preventDefault();
        event.stopPropagation();
        onClose();
        break;
      case 'Tab':
        onCloseAll();
        break;
    }
  };

  if (!open || !portal) return null;
  return createPortal(
    <MenuCloseContext.Provider value={onCloseAll}>
      <div
        ref={menuRef}
        role="menu"
        aria-label={label}
        tabIndex={-1}
        className={cx('fx-menu', className)}
        onKeyDown={onKeyDown}
        style={{ top: position?.top ?? 0, left: position?.left ?? 0, visibility: position ? 'visible' : 'hidden' }}
      >
        {children}
      </div>
    </MenuCloseContext.Provider>,
    portal,
  );
}

export interface MenuProps {
  /** Element that opens the menu on click (usually a Button or IconButton). */
  trigger: ReactElement;
  children: ReactNode;
  placement?: Placement;
  align?: Align;
  /** Accessible name for the menu. */
  label?: string;
  /** Controlled open state. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

/** A dropdown menu attached to a trigger element, with full keyboard support. */
export function Menu({ trigger, children, placement = 'bottom', align = 'start', label, open, onOpenChange, className }: MenuProps) {
  const [innerOpen, setInnerOpen] = useState(false);
  const isOpen = open ?? innerOpen;
  const anchorRef = useRef<HTMLElement | null>(null);

  const setOpen = useCallback(
    (value: boolean) => {
      if (open === undefined) setInnerOpen(value);
      onOpenChange?.(value);
    },
    [open, onOpenChange],
  );
  const close = useCallback(() => {
    setOpen(false);
    anchorRef.current?.focus();
  }, [setOpen]);

  if (!isValidElement(trigger)) return null;
  const triggerProps = trigger.props as { onClick?: (e: ReactMouseEvent) => void };

  return (
    <>
      {cloneElement(trigger as ReactElement<Record<string, unknown>>, {
        ref: (node: HTMLElement | null) => {
          anchorRef.current = node;
        },
        'aria-haspopup': 'menu',
        'aria-expanded': isOpen,
        onClick: (event: ReactMouseEvent) => {
          triggerProps.onClick?.(event);
          setOpen(!isOpen);
        },
      })}
      <MenuSurface
        open={isOpen}
        onClose={close}
        onCloseAll={close}
        anchorRef={anchorRef}
        placement={placement}
        align={align}
        label={label}
        className={className}
      >
        {children}
      </MenuSurface>
    </>
  );
}

export interface ContextMenuProps {
  /** The area that opens the menu on right-click. */
  children: ReactElement;
  /** Menu items. */
  menu: ReactNode;
  label?: string;
  disabled?: boolean;
}

/** Opens a menu at the pointer when its child is right-clicked. */
export function ContextMenu({ children, menu, label, disabled }: ContextMenuProps) {
  const [point, setPoint] = useState<{ x: number; y: number } | null>(null);
  const virtualAnchor = useRef<HTMLElement | null>(null);
  const close = useCallback(() => setPoint(null), []);

  if (!isValidElement(children)) return null;
  const childProps = children.props as { onContextMenu?: (e: ReactMouseEvent) => void };

  if (point) {
    // A minimal stand-in element: only getBoundingClientRect/contains are used.
    virtualAnchor.current = {
      getBoundingClientRect: () => new DOMRect(point.x, point.y, 0, 0),
      contains: () => false,
      focus: () => {},
    } as unknown as HTMLElement;
  }

  return (
    <>
      {cloneElement(children as ReactElement<Record<string, unknown>>, {
        onContextMenu: (event: ReactMouseEvent) => {
          childProps.onContextMenu?.(event);
          if (disabled || event.defaultPrevented) return;
          event.preventDefault();
          setPoint({ x: event.clientX, y: event.clientY });
        },
      })}
      <MenuSurface
        open={point !== null}
        onClose={close}
        onCloseAll={close}
        anchorRef={virtualAnchor}
        placement="right"
        align="start"
        label={label}
      >
        {menu}
      </MenuSurface>
    </>
  );
}

export interface MenuItemProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  icon?: ReactNode;
  /** Keyboard hint shown on the right, e.g. "Ctrl+K". */
  shortcut?: ReactNode;
  /** Red, for destructive actions. */
  danger?: boolean;
  disabled?: boolean;
  /** Keep the menu open after selecting. */
  keepOpen?: boolean;
  onSelect?: () => void;
}

function ItemBase({
  role = 'menuitem',
  icon,
  shortcut,
  trailing,
  danger,
  disabled,
  keepOpen,
  onSelect,
  className,
  children,
  ...rest
}: MenuItemProps & { role?: string; trailing?: ReactNode }) {
  const close = useContext(MenuCloseContext);
  const select = () => {
    if (disabled) return;
    onSelect?.();
    if (!keepOpen) close();
  };
  return (
    <div
      role={role}
      tabIndex={-1}
      aria-disabled={disabled || undefined}
      className={cx('fx-menu__item', danger && 'fx-menu__item--danger', className)}
      onClick={select}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          select();
        }
      }}
      onMouseEnter={(event) => event.currentTarget.focus()}
      {...rest}
    >
      {icon ? <span className="fx-menu__icon fx-menu__icon--leading">{icon}</span> : null}
      <span className="fx-menu__label">{children}</span>
      {shortcut ? <span className="fx-menu__shortcut">{shortcut}</span> : null}
      {trailing}
    </div>
  );
}

/**
 * A menu action. The icon renders on the right, like in Fluxer; pass
 * `iconPosition="left"` on the item via className if you prefer it leading.
 */
export function MenuItem({ icon, ...props }: MenuItemProps) {
  return <ItemBase {...props} trailing={icon ? <span className="fx-menu__icon">{icon}</span> : null} />;
}

export interface MenuCheckboxItemProps extends Omit<MenuItemProps, 'onSelect' | 'keepOpen'> {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}

/** A toggle inside a menu. Stays open when toggled. */
export function MenuCheckboxItem({ checked, onCheckedChange, ...props }: MenuCheckboxItemProps) {
  return (
    <ItemBase
      {...props}
      role="menuitemcheckbox"
      aria-checked={checked}
      keepOpen
      onSelect={() => onCheckedChange(!checked)}
      trailing={
        <span className={cx('fx-menu__checkbox', checked && 'fx-menu__checkbox--checked')} aria-hidden="true">
          {checked ? <CheckIcon size={12} strokeWidth={3.5} /> : null}
        </span>
      }
    />
  );
}

interface RadioContextValue {
  value: string | undefined;
  onValueChange: (value: string) => void;
}
const MenuRadioContext = createContext<RadioContextValue | null>(null);

export interface MenuRadioGroupProps {
  value: string | undefined;
  onValueChange: (value: string) => void;
  children: ReactNode;
}

/** Groups MenuRadioItems so only one can be selected. */
export function MenuRadioGroup({ value, onValueChange, children }: MenuRadioGroupProps) {
  return (
    <MenuRadioContext.Provider value={{ value, onValueChange }}>
      <div role="group">{children}</div>
    </MenuRadioContext.Provider>
  );
}

export interface MenuRadioItemProps extends Omit<MenuItemProps, 'onSelect' | 'keepOpen'> {
  value: string;
}

export function MenuRadioItem({ value, ...props }: MenuRadioItemProps) {
  const group = useContext(MenuRadioContext);
  const checked = group?.value === value;
  return (
    <ItemBase
      {...props}
      role="menuitemradio"
      aria-checked={checked}
      keepOpen
      onSelect={() => group?.onValueChange(value)}
      trailing={<span className={cx('fx-menu__radio', checked && 'fx-menu__radio--checked')} aria-hidden="true" />}
    />
  );
}

export interface MenuSliderProps extends Omit<SliderProps, 'label' | 'description' | 'markers'> {
  label: ReactNode;
}

/** A labelled slider inside a menu, e.g. for volume or opacity. */
export function MenuSlider({ label, format = (v) => `${v}%`, ...props }: MenuSliderProps) {
  const [shown, setShown] = useState(props.value ?? props.defaultValue ?? 0);
  return (
    <div className="fx-menu__slider" role="group">
      <div className="fx-menu__slider-head">
        <span>{label}</span>
        <span className="fx-menu__slider-value">{format(props.value ?? shown)}</span>
      </div>
      <Slider
        {...props}
        format={format}
        showValue={false}
        aria-label={typeof label === 'string' ? label : undefined}
        onValueChange={(v) => {
          setShown(v);
          props.onValueChange?.(v);
        }}
      />
    </div>
  );
}

export interface SubMenuProps {
  label: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
  children: ReactNode;
}

/** An item that opens a nested menu on hover, click or ArrowRight. */
export function SubMenu({ label, icon, disabled, children }: SubMenuProps) {
  const [open, setOpen] = useState(false);
  const itemRef = useRef<HTMLDivElement | null>(null);
  const closeAll = useContext(MenuCloseContext);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  const closeSub = useCallback(() => {
    setOpen(false);
    itemRef.current?.focus();
  }, []);

  return (
    <>
      <div
        ref={itemRef}
        role="menuitem"
        tabIndex={-1}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-disabled={disabled || undefined}
        className={cx('fx-menu__item', open && 'fx-menu__item--open')}
        onClick={() => !disabled && setOpen(true)}
        onKeyDown={(event) => {
          if (disabled) return;
          if (event.key === 'ArrowRight' || event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            event.stopPropagation();
            setOpen(true);
          }
        }}
        onMouseEnter={(event) => {
          event.currentTarget.focus();
          clearTimeout(hoverTimer.current);
          if (!disabled) hoverTimer.current = setTimeout(() => setOpen(true), 120);
        }}
        onMouseLeave={() => clearTimeout(hoverTimer.current)}
      >
        <span className="fx-menu__label">{label}</span>
        {icon ? <span className="fx-menu__icon">{icon}</span> : null}
        <ChevronRightIcon className="fx-menu__chevron" size={16} />
      </div>
      <MenuSurface open={open} onClose={closeSub} onCloseAll={closeAll} anchorRef={itemRef} placement="right" align="start" isSubmenu>
        {children}
      </MenuSurface>
    </>
  );
}

export function MenuSeparator() {
  return <div role="separator" className="fx-menu__separator" />;
}

export function MenuLabel({ children }: { children: ReactNode }) {
  return <div className="fx-menu__group-label">{children}</div>;
}
