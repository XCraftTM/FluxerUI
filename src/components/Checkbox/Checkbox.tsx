import { forwardRef, useEffect, useId, useImperativeHandle, useRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { CheckIcon } from '../../icons/Icon';
import { cx } from '../../utils/cx';
import './Checkbox.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  label?: ReactNode;
  description?: ReactNode;
  /** Shows a dash instead of a check, for "some selected" states. */
  indeterminate?: boolean;
  /** Use a round radio-like shape. */
  round?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  onChange?: InputHTMLAttributes<HTMLInputElement>['onChange'];
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { id, label, description, indeterminate = false, round = false, className, onCheckedChange, onChange, disabled, ...rest },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const innerRef = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => innerRef.current as HTMLInputElement);
  useEffect(() => {
    if (innerRef.current) innerRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  return (
    <label className={cx('fx-checkbox', round && 'fx-checkbox--round', disabled && 'fx-checkbox--disabled', className)} htmlFor={inputId}>
      <input
        ref={innerRef}
        id={inputId}
        type="checkbox"
        disabled={disabled}
        className="fx-checkbox__input"
        onChange={(event) => {
          onChange?.(event);
          onCheckedChange?.(event.currentTarget.checked);
        }}
        {...rest}
      />
      <span className="fx-checkbox__box" aria-hidden="true">
        <CheckIcon className="fx-checkbox__check" size={14} strokeWidth={3} />
        <span className="fx-checkbox__dash" />
      </span>
      {label || description ? (
        <span className="fx-checkbox__text">
          {label ? <span className="fx-checkbox__label">{label}</span> : null}
          {description ? <span className="fx-checkbox__description">{description}</span> : null}
        </span>
      ) : null}
    </label>
  );
});
