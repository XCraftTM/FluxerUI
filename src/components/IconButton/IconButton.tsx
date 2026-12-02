import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './IconButton.css';

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** The icon to render. */
  icon: ReactNode;
  /** Required accessible label (also used as the native tooltip unless `title` is set). */
  label: string;
  size?: 'sm' | 'md' | 'lg';
  /** Visual style: plain icon, or a filled round button. */
  variant?: 'ghost' | 'filled' | 'danger';
  /** Toggled-on state, e.g. a muted microphone. Rendered with aria-pressed. */
  active?: boolean;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, size = 'md', variant = 'ghost', active, type = 'button', title, className, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={title ?? label}
      aria-pressed={active}
      className={cx(
        'fx-icon-button',
        'fx-focusable',
        `fx-icon-button--${size}`,
        `fx-icon-button--${variant}`,
        active && 'fx-icon-button--active',
        className,
      )}
      {...rest}
    >
      {icon}
    </button>
  );
});
