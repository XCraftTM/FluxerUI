import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type InputHTMLAttributes,
  type ReactNode,
  type TextareaHTMLAttributes,
} from 'react';
import { EyeIcon, EyeOffIcon } from '../../icons/Icon';
import { cx } from '../../utils/cx';
import './Field.css';

export interface FieldChromeProps {
  label?: ReactNode;
  /** Helper text shown under the control. */
  description?: ReactNode;
  /** Error message. Turns the field red and is announced to screen readers. */
  error?: ReactNode;
  /** Mark the label with a red asterisk. */
  required?: boolean;
  className?: string;
}

interface FieldWrapperProps extends FieldChromeProps {
  id: string;
  /** Right side of the label row, e.g. a character counter. */
  labelAside?: ReactNode;
  children: ReactNode;
}

/** Label + control + description/error layout shared by every form control. */
export function FieldWrapper({ id, label, labelAside, description, error, required, className, children }: FieldWrapperProps) {
  return (
    <div className={cx('fx-field', error ? 'fx-field--invalid' : null, className)}>
      {label || labelAside ? (
        <div className="fx-field__label-row">
          {label ? (
            <label className="fx-field__label" htmlFor={id}>
              {label}
              {required ? (
                <span className="fx-field__required" aria-hidden="true">
                  *
                </span>
              ) : null}
            </label>
          ) : (
            <span />
          )}
          {labelAside}
        </div>
      ) : null}
      {children}
      {error ? (
        <p className="fx-field__error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : description ? (
        <p className="fx-field__description" id={`${id}-desc`}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function describedBy(id: string, error: ReactNode, description: ReactNode) {
  if (error) return `${id}-error`;
  if (description) return `${id}-desc`;
  return undefined;
}

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>, FieldChromeProps {
  /** Element shown inside the input on the left, e.g. an icon. */
  leading?: ReactNode;
  /** Element shown inside the input on the right, e.g. a button. */
  trailing?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /**
   * Adds a show/hide toggle. Defaults to true for type="password".
   */
  revealable?: boolean;
  /** Class applied to the <input> itself; `className` goes on the wrapper. */
  inputClassName?: string;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  {
    id,
    label,
    description,
    error,
    required,
    className,
    inputClassName,
    leading,
    trailing,
    size = 'md',
    type = 'text',
    revealable,
    disabled,
    ...rest
  },
  ref,
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const [revealed, setRevealed] = useState(false);
  const canReveal = revealable ?? type === 'password';
  const inputType = canReveal && revealed ? 'text' : type;

  return (
    <FieldWrapper id={inputId} label={label} description={description} error={error} required={required} className={className}>
      <div className={cx('fx-input', `fx-input--${size}`, disabled && 'fx-input--disabled')}>
        {leading ? <span className="fx-input__adornment">{leading}</span> : null}
        <input
          ref={ref}
          id={inputId}
          type={inputType}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(inputId, error, description)}
          className={cx('fx-input__control', inputClassName)}
          {...rest}
        />
        {canReveal ? (
          <button
            type="button"
            className="fx-input__reveal fx-focusable"
            aria-label={revealed ? 'Hide password' : 'Show password'}
            aria-pressed={revealed}
            disabled={disabled}
            onClick={() => setRevealed((value) => !value)}
          >
            {revealed ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
          </button>
        ) : null}
        {trailing ? <span className="fx-input__adornment">{trailing}</span> : null}
      </div>
    </FieldWrapper>
  );
});

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, FieldChromeProps {
  /** Grow with the content between `rows` and `maxRows`. Defaults to true. */
  autoResize?: boolean;
  maxRows?: number;
  /** Show a "12/280" counter in the label row. Uses `maxLength` when set. */
  showCount?: boolean;
  textareaClassName?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  {
    id,
    label,
    description,
    error,
    required,
    className,
    textareaClassName,
    autoResize = true,
    maxRows = 10,
    rows = 3,
    showCount = false,
    maxLength,
    value,
    defaultValue,
    onChange,
    ...rest
  },
  ref,
) {
  const autoId = useId();
  const areaId = id ?? autoId;
  const innerRef = useRef<HTMLTextAreaElement>(null);
  const [length, setLength] = useState(() => String(value ?? defaultValue ?? '').length);
  useImperativeHandle(ref, () => innerRef.current as HTMLTextAreaElement);

  const resize = () => {
    const el = innerRef.current;
    if (!el || !autoResize) return;
    const style = getComputedStyle(el);
    const lineHeight = parseFloat(style.lineHeight) || 20;
    const chrome = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom) + parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
    el.style.height = 'auto';
    const min = lineHeight * rows + chrome;
    const max = lineHeight * maxRows + chrome;
    el.style.height = `${Math.max(min, Math.min(el.scrollHeight + parseFloat(style.borderTopWidth) * 2, max))}px`;
  };

  useLayoutEffect(() => {
    if (value !== undefined) setLength(String(value).length);
    resize();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, autoResize, maxRows, rows]);

  // Re-measure when the width changes (wrapping changes the needed height).
  useEffect(() => {
    const el = innerRef.current;
    if (!el || !autoResize || typeof ResizeObserver === 'undefined') return;
    let lastWidth = -1; // the first callback always re-measures
    const observer = new ResizeObserver(() => {
      if (el.clientWidth !== lastWidth) {
        lastWidth = el.clientWidth;
        resize();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoResize, maxRows, rows]);

  const counter = showCount ? (
    <span className={cx('fx-field__counter', maxLength != null && length > maxLength && 'fx-field__counter--over')} aria-hidden="true">
      {maxLength != null ? `${length}/${maxLength}` : length}
    </span>
  ) : null;

  return (
    <FieldWrapper
      id={areaId}
      label={label}
      labelAside={counter}
      description={description}
      error={error}
      required={required}
      className={className}
    >
      <textarea
        ref={innerRef}
        id={areaId}
        rows={rows}
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(areaId, error, description)}
        className={cx('fx-textarea', autoResize && 'fx-textarea--auto', textareaClassName)}
        onChange={(event) => {
          setLength(event.target.value.length);
          resize();
          onChange?.(event);
        }}
        {...rest}
      />
    </FieldWrapper>
  );
});
