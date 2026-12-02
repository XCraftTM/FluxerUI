import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useFloating } from '../../hooks/useFloating';
import { useThemePortal } from '../../hooks/useThemePortal';
import { CheckIcon, ChevronDownIcon } from '../../icons/Icon';
import { useTheme } from '../../theme/ThemeProvider';
import { cx } from '../../utils/cx';
import { describedBy, FieldWrapper, type FieldChromeProps } from '../Field/Field';
import './Select.css';

export interface SelectOption<T extends string = string> {
  value: T;
  label: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  disabled?: boolean;
}

export interface SelectProps<T extends string = string> extends FieldChromeProps {
  options: SelectOption<T>[];
  value?: T | null;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  placeholder?: ReactNode;
  disabled?: boolean;
  id?: string;
  size?: 'sm' | 'md' | 'lg';
}

/** A styled single-choice dropdown (listbox) with keyboard navigation and type-ahead. */
export function Select<T extends string = string>({
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = 'Select…',
  disabled = false,
  id,
  size = 'md',
  label,
  description,
  error,
  required,
  className,
}: SelectProps<T>) {
  const autoId = useId();
  const triggerId = id ?? autoId;
  const listId = `${triggerId}-list`;
  const [inner, setInner] = useState<T | undefined>(defaultValue);
  const current = value === undefined ? inner : value ?? undefined;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const typeahead = useRef({ text: '', time: 0 });
  const theme = useTheme();
  const portal = useThemePortal(open, theme);
  const { position, update } = useFloating(open, triggerRef, listRef, 'bottom', 'start', 4);
  const selected = options.find((option) => option.value === current);

  useEffect(() => {
    if (!portal) return;
    update();
    const onDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (listRef.current?.contains(target) || triggerRef.current?.contains(target)) return;
      setOpen(false);
    };
    document.addEventListener('pointerdown', onDown, true);
    return () => document.removeEventListener('pointerdown', onDown, true);
  }, [portal, update]);

  useEffect(() => {
    if (open) listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active, open]);

  const openList = () => {
    if (disabled) return;
    setActive(Math.max(0, options.findIndex((option) => option.value === current)));
    setOpen(true);
  };

  const choose = (index: number) => {
    const option = options[index];
    if (!option || option.disabled) return;
    if (value === undefined) setInner(option.value);
    onValueChange?.(option.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const move = (from: number, step: 1 | -1) => {
    for (let i = 1; i <= options.length; i++) {
      const next = (from + step * i + options.length) % options.length;
      if (!options[next].disabled) return next;
    }
    return from;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        openList();
      }
      return;
    }
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        setActive((index) => move(index, 1));
        return;
      case 'ArrowUp':
        event.preventDefault();
        setActive((index) => move(index, -1));
        return;
      case 'Home':
        event.preventDefault();
        setActive(move(-1, 1));
        return;
      case 'End':
        event.preventDefault();
        setActive(move(options.length, -1));
        return;
      case 'Enter':
      case ' ':
        event.preventDefault();
        choose(active);
        return;
      case 'Escape':
      case 'Tab':
        setOpen(false);
        return;
    }
    if (event.key.length === 1) {
      const now = Date.now();
      const buffer = now - typeahead.current.time > 600 ? event.key : typeahead.current.text + event.key;
      typeahead.current = { text: buffer, time: now };
      const match = options.findIndex(
        (option) => !option.disabled && typeof option.label === 'string' && option.label.toLowerCase().startsWith(buffer.toLowerCase()),
      );
      if (match !== -1) setActive(match);
    }
  };

  return (
    <FieldWrapper id={triggerId} label={label} description={description} error={error} required={required} className={className}>
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-activedescendant={open && active >= 0 ? `${listId}-${active}` : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(triggerId, error, description)}
        disabled={disabled}
        className={cx('fx-select', `fx-select--${size}`, open && 'fx-select--open', 'fx-focusable')}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
      >
        {selected?.icon ? <span className="fx-select__icon">{selected.icon}</span> : null}
        <span className={cx('fx-select__value', !selected && 'fx-select__placeholder')}>{selected ? selected.label : placeholder}</span>
        <ChevronDownIcon className="fx-select__chevron" size={18} />
      </button>
      {open && portal
        ? createPortal(
            <div
              ref={listRef}
              id={listId}
              role="listbox"
              aria-labelledby={triggerId}
              className="fx-select__list fx-scroll"
              style={{
                top: position?.top ?? 0,
                left: position?.left ?? 0,
                minWidth: triggerRef.current?.offsetWidth,
                visibility: position ? 'visible' : 'hidden',
              }}
            >
              {options.map((option, index) => {
                const isSelected = option.value === current;
                return (
                  <div
                    key={option.value}
                    id={`${listId}-${index}`}
                    data-index={index}
                    role="option"
                    aria-selected={isSelected}
                    aria-disabled={option.disabled || undefined}
                    className={cx(
                      'fx-select__option',
                      index === active && 'fx-select__option--active',
                      isSelected && 'fx-select__option--selected',
                    )}
                    onMouseEnter={() => !option.disabled && setActive(index)}
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={() => choose(index)}
                  >
                    {option.icon ? <span className="fx-select__icon">{option.icon}</span> : null}
                    <span className="fx-select__option-text">
                      <span>{option.label}</span>
                      {option.description ? <span className="fx-select__option-description">{option.description}</span> : null}
                    </span>
                    {isSelected ? <CheckIcon className="fx-select__check" size={16} strokeWidth={2.5} /> : null}
                  </div>
                );
              })}
            </div>,
            portal,
          )
        : null}
    </FieldWrapper>
  );
}
