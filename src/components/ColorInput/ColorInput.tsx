import { useEffect, useId, useRef, useState } from 'react';
import { PipetteIcon } from '../../icons/Icon';
import { cx } from '../../utils/cx';
import { describedBy, FieldWrapper, type FieldChromeProps } from '../Field/Field';
import './ColorInput.css';

export interface ColorInputProps extends FieldChromeProps {
  /** Any CSS colour: hex, rgb(), hsl() or a name. */
  value?: string;
  defaultValue?: string;
  /** Called with the typed text once it parses as a colour, or the picker's hex. */
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  id?: string;
  placeholder?: string;
}

/** Resolves any CSS colour string to #rrggbb, or null if it is not a colour. */
export function toHexColor(input: string): string | null {
  if (typeof document === 'undefined') return /^#[0-9a-f]{6}$/i.test(input) ? input : null;
  const probe = document.createElement('span');
  probe.style.color = '';
  probe.style.color = input.trim();
  if (!probe.style.color) return null;
  document.body.appendChild(probe);
  const rgb = getComputedStyle(probe).color;
  probe.remove();
  const match = rgb.match(/\d+(\.\d+)?/g);
  if (!match || match.length < 3) return null;
  return `#${match
    .slice(0, 3)
    .map((n) => Math.round(Number(n)).toString(16).padStart(2, '0'))
    .join('')}`.toUpperCase();
}

/** A text field for colours with a swatch button that opens the system colour picker. */
export function ColorInput({
  value,
  defaultValue = '#4641D9',
  onValueChange,
  disabled = false,
  id,
  placeholder = '#RRGGBB',
  label,
  description = 'Type a colour (hex, rgb(), hsl() or a name) or use the picker.',
  error,
  required,
  className,
}: ColorInputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const [text, setText] = useState(value ?? defaultValue);
  const [invalid, setInvalid] = useState(false);
  const pickerRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (value !== undefined) setText(value);
  }, [value]);

  const hex = toHexColor(text) ?? '#000000';
  const commit = (next: string) => {
    setText(next);
    const valid = toHexColor(next) !== null;
    setInvalid(!valid && next.trim() !== '');
    if (valid) onValueChange?.(next);
  };

  return (
    <FieldWrapper
      id={inputId}
      label={label}
      description={description}
      error={error ?? (invalid ? 'That is not a valid colour.' : undefined)}
      required={required}
      className={className}
    >
      <div className={cx('fx-input', 'fx-color-input', disabled && 'fx-input--disabled')}>
        <input
          id={inputId}
          className="fx-input__control fx-color-input__text"
          value={text}
          placeholder={placeholder}
          disabled={disabled}
          spellCheck={false}
          aria-invalid={invalid || Boolean(error) || undefined}
          aria-describedby={describedBy(inputId, error ?? (invalid ? 'x' : undefined), description)}
          onChange={(event) => commit(event.target.value)}
        />
        <button
          type="button"
          className="fx-color-input__swatch fx-focusable"
          style={{ background: hex, color: contrastText(hex) }}
          disabled={disabled}
          aria-label="Open colour picker"
          onClick={() => pickerRef.current?.click()}
        >
          <PipetteIcon size={16} />
        </button>
        <input
          ref={pickerRef}
          type="color"
          tabIndex={-1}
          aria-hidden="true"
          className="fx-color-input__native"
          value={hex.toLowerCase()}
          onChange={(event) => commit(event.target.value.toUpperCase())}
        />
      </div>
    </FieldWrapper>
  );
}

function contrastText(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? '#000' : '#fff';
}
