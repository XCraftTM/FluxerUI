import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import './Spinner.css';

export interface SpinnerProps extends HTMLAttributes<HTMLSpanElement> {
  size?: 'sm' | 'md' | 'lg';
  /** Accessible label read by screen readers. */
  label?: string;
}

/** Three pulsing dots, used for loading states. */
export function Spinner({ size = 'md', label = 'Loading', className, ...rest }: SpinnerProps) {
  return (
    <span role="status" className={cx('fx-spinner', `fx-spinner--${size}`, className)} {...rest}>
      <span className="fx-spinner__dot" />
      <span className="fx-spinner__dot" />
      <span className="fx-spinner__dot" />
      <span className="fx-visually-hidden">{label}</span>
    </span>
  );
}
