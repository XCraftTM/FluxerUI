import { useId, useState, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './RadioGroup.css';

export interface RadioOption<T extends string = string> {
  value: T;
  label: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
}

export interface RadioGroupProps<T extends string = string> {
  options: RadioOption<T>[];
  value?: T;
  defaultValue?: T;
  onValueChange?: (value: T) => void;
  /** Group label (rendered as a legend). */
  label?: ReactNode;
  name?: string;
  disabled?: boolean;
  /** "list" = plain rows; "cards" = bordered rows that highlight when selected. */
  variant?: 'list' | 'cards';
  orientation?: 'vertical' | 'horizontal';
  className?: string;
}

/** A group of radio buttons built on native inputs (arrow keys work out of the box). */
export function RadioGroup<T extends string = string>({
  options,
  value,
  defaultValue,
  onValueChange,
  label,
  name,
  disabled = false,
  variant = 'list',
  orientation = 'vertical',
  className,
}: RadioGroupProps<T>) {
  const autoName = useId();
  const groupName = name ?? autoName;
  const [inner, setInner] = useState<T | undefined>(defaultValue);
  const current = value ?? inner;

  return (
    <fieldset className={cx('fx-radio-group', `fx-radio-group--${variant}`, `fx-radio-group--${orientation}`, className)} disabled={disabled}>
      {label ? <legend className="fx-radio-group__legend">{label}</legend> : null}
      {options.map((option) => {
        const checked = option.value === current;
        return (
          <label key={option.value} className={cx('fx-radio', checked && 'fx-radio--checked', (option.disabled || disabled) && 'fx-radio--disabled')}>
            <input
              type="radio"
              className="fx-radio__input"
              name={groupName}
              value={option.value}
              checked={checked}
              disabled={option.disabled}
              onChange={() => {
                if (value === undefined) setInner(option.value);
                onValueChange?.(option.value);
              }}
            />
            <span className="fx-radio__circle" aria-hidden="true" />
            <span className="fx-radio__text">
              <span className="fx-radio__label">{option.label}</span>
              {option.description ? <span className="fx-radio__description">{option.description}</span> : null}
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
