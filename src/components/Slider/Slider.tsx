import { useCallback, useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './Slider.css';

export interface SliderProps {
  value?: number;
  defaultValue?: number;
  onValueChange?: (value: number) => void;
  /** Called when the user releases the handle. */
  onValueCommit?: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Values to show as clickable tick marks. */
  markers?: number[];
  /** Put the tick labels under the track instead of above. */
  markersBelow?: boolean;
  /** Formats the value for markers and the readout. Defaults to `${v}%`. */
  format?: (value: number) => ReactNode;
  /** Show the current value on the right. Defaults to true. */
  showValue?: boolean;
  label?: ReactNode;
  description?: ReactNode;
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function snap(value: number, min: number, step: number) {
  const snapped = Math.round((value - min) / step) * step + min;
  return Number(snapped.toFixed(6));
}

/** A horizontal slider with optional clickable markers and a value readout. */
export function Slider({
  value,
  defaultValue = 0,
  onValueChange,
  onValueCommit,
  min = 0,
  max = 100,
  step = 1,
  markers,
  markersBelow = false,
  format = (v) => `${v}%`,
  showValue = true,
  label,
  description,
  disabled = false,
  className,
  'aria-label': ariaLabel,
}: SliderProps) {
  const [inner, setInner] = useState(defaultValue);
  const current = clamp(value ?? inner, min, max);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const labelId = useId();
  const percent = max === min ? 0 : ((current - min) / (max - min)) * 100;

  const set = useCallback(
    (next: number) => {
      const v = clamp(snap(next, min, step), min, max);
      if (value === undefined) setInner(v);
      onValueChange?.(v);
      return v;
    },
    [min, max, step, value, onValueChange],
  );

  const fromPointer = (clientX: number) => {
    const rect = trackRef.current?.getBoundingClientRect();
    if (!rect) return current;
    return min + ((clientX - rect.left) / rect.width) * (max - min);
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    dragging.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    set(fromPointer(event.clientX));
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragging.current) set(fromPointer(event.clientX));
  };
  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragging.current) return;
    dragging.current = false;
    onValueCommit?.(set(fromPointer(event.clientX)));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const big = Math.max(step, (max - min) / 10);
    let next: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = current + step;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = current - step;
    else if (event.key === 'PageUp') next = current + big;
    else if (event.key === 'PageDown') next = current - big;
    else if (event.key === 'Home') next = min;
    else if (event.key === 'End') next = max;
    if (next === null) return;
    event.preventDefault();
    onValueCommit?.(set(next));
  };

  const markerRow = markers?.length ? (
    <div className={cx('fx-slider__markers', markersBelow && 'fx-slider__markers--below')} aria-hidden="true">
      {markers.map((marker) => {
        const left = ((marker - min) / (max - min)) * 100;
        return (
          <button
            key={marker}
            type="button"
            tabIndex={-1}
            disabled={disabled}
            className={cx('fx-slider__marker', marker === current && 'fx-slider__marker--active')}
            style={{ left: `${left}%` }}
            onClick={() => onValueCommit?.(set(marker))}
          >
            <span className="fx-slider__marker-label">{format(marker)}</span>
            <span className="fx-slider__tick" />
          </button>
        );
      })}
    </div>
  ) : null;

  return (
    <div className={cx('fx-slider', disabled && 'fx-slider--disabled', className)}>
      {label ? (
        <div className="fx-slider__label" id={labelId}>
          {label}
        </div>
      ) : null}
      {description ? <div className="fx-slider__description">{description}</div> : null}
      <div className="fx-slider__row">
        <div className="fx-slider__body">
          {!markersBelow ? markerRow : null}
          <div
            ref={trackRef}
            className="fx-slider__track"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <div className="fx-slider__fill" style={{ width: `${percent}%` }} />
            <div
              role="slider"
              tabIndex={disabled ? -1 : 0}
              aria-valuemin={min}
              aria-valuemax={max}
              aria-valuenow={current}
              aria-valuetext={typeof format(current) === 'string' ? (format(current) as string) : undefined}
              aria-labelledby={label ? labelId : undefined}
              aria-label={label ? undefined : ariaLabel}
              aria-disabled={disabled || undefined}
              className="fx-slider__thumb"
              style={{ left: `${percent}%` }}
              onKeyDown={onKeyDown}
            />
          </div>
          {markersBelow ? markerRow : null}
        </div>
        {showValue ? <span className="fx-slider__value">{format(current)}</span> : null}
      </div>
    </div>
  );
}
