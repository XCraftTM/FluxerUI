import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { Spinner } from '../Spinner/Spinner';
import './Button.css';

export type ButtonVariant = 'primary' | 'secondary' | 'success' | 'danger' | 'danger-outline' | 'ghost' | 'inverted' | 'link';
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Stretch to the full width of the container. */
  fullWidth?: boolean;
  /** Show a spinner and block clicks while an action runs. */
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    loading = false,
    leftIcon,
    rightIcon,
    disabled,
    type = 'button',
    className,
    children,
    ...rest
  },
  ref,
) {
  const square = children == null && Boolean(leftIcon || rightIcon);
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx(
        'fx-button',
        'fx-focusable',
        `fx-button--${variant}`,
        `fx-button--${size}`,
        fullWidth && 'fx-button--full',
        square && 'fx-button--square',
        loading && 'fx-button--loading',
        className,
      )}
      {...rest}
    >
      <span className="fx-button__content">
        {leftIcon ? <span className="fx-button__icon">{leftIcon}</span> : null}
        {children != null ? <span className="fx-button__label">{children}</span> : null}
        {rightIcon ? <span className="fx-button__icon">{rightIcon}</span> : null}
      </span>
      {loading ? (
        <span className="fx-button__spinner">
          <Spinner size="sm" />
        </span>
      ) : null}
    </button>
  );
});
