import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './Switch.css';

export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  label?: ReactNode;
  description?: ReactNode;
  /** Called with the new checked state. */
  onCheckedChange?: (checked: boolean) => void;
  onChange?: InputHTMLAttributes<HTMLInputElement>['onChange'];
}

/** A toggle switch. Renders a real checkbox input with role="switch". */
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch(
  { id, label, description, className, onCheckedChange, onChange, disabled, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <label className={cx('fx-switch', disabled && 'fx-switch--disabled', className)} htmlFor={inputId}>
      {label || description ? (
        <span className="fx-switch__text">
          {label ? <span className="fx-switch__label">{label}</span> : null}
          {description ? <span className="fx-switch__description">{description}</span> : null}
        </span>
      ) : null}
      <input
        ref={ref}
        id={inputId}
        type="checkbox"
        role="switch"
        disabled={disabled}
        className="fx-switch__input"
        onChange={(event) => {
          onChange?.(event);
          onCheckedChange?.(event.currentTarget.checked);
        }}
        {...rest}
      />
      <span className="fx-switch__track" aria-hidden="true">
        <span className="fx-switch__thumb" />
      </span>
    </label>
  );
});
