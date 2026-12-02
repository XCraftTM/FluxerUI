import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './Tabs.css';

export interface TabItem<T extends string = string> {
  value: T;
  label: ReactNode;
  icon?: ReactNode;
  /** Optional counter, e.g. pending friend requests. */
  badge?: ReactNode;
  disabled?: boolean;
}

export interface TabsProps<T extends string = string> {
  items: TabItem<T>[];
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  /** "segmented" = pill buttons in a track, "underline" = text tabs with an indicator, "pill" = standalone pills. */
  variant?: 'segmented' | 'underline' | 'pill';
  /** Accessible label for the tab list. */
  label?: string;
  className?: string;
  /** Render the selected tab's panel. Omit to use the tabs as a plain switcher. */
  renderPanel?: (value: T) => ReactNode;
}

export function Tabs<T extends string = string>({
  items,
  value,
  defaultValue,
  onValueChange,
  variant = 'segmented',
  label,
  className,
  renderPanel,
}: TabsProps<T>) {
  const [inner, setInner] = useState<T | undefined>(defaultValue ?? items[0]?.value);
  const current = value ?? inner;
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);

  const select = (next: T) => {
    if (value === undefined) setInner(next);
    onValueChange?.(next);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const enabled = items.filter((item) => !item.disabled);
    const index = enabled.findIndex((item) => item.value === current);
    let next = -1;
    if (event.key === 'ArrowRight') next = (index + 1) % enabled.length;
    else if (event.key === 'ArrowLeft') next = (index - 1 + enabled.length) % enabled.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = enabled.length - 1;
    if (next === -1) return;
    event.preventDefault();
    select(enabled[next].value);
    listRef.current?.querySelector<HTMLElement>(`[data-value="${CSS.escape(enabled[next].value)}"]`)?.focus();
  };

  return (
    <div className={cx('fx-tabs', className)}>
      <div ref={listRef} role="tablist" aria-label={label} className={cx('fx-tabs__list', `fx-tabs__list--${variant}`)} onKeyDown={onKeyDown}>
        {items.map((item) => {
          const selected = item.value === current;
          return (
            <button
              key={item.value}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.value}`}
              aria-selected={selected}
              aria-controls={renderPanel ? `${baseId}-panel` : undefined}
              tabIndex={selected ? 0 : -1}
              disabled={item.disabled}
              data-value={item.value}
              className={cx('fx-tabs__tab', 'fx-focusable', selected && 'fx-tabs__tab--selected')}
              onClick={() => select(item.value)}
            >
              {item.icon ? <span className="fx-tabs__icon">{item.icon}</span> : null}
              <span>{item.label}</span>
              {item.badge != null ? <span className="fx-tabs__badge">{item.badge}</span> : null}
            </button>
          );
        })}
      </div>
      {renderPanel && current !== undefined ? (
        <div role="tabpanel" id={`${baseId}-panel`} aria-labelledby={`${baseId}-tab-${current}`} className="fx-tabs__panel">
          {renderPanel(current)}
        </div>
      ) : null}
    </div>
  );
}
