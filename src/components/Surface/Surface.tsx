import { forwardRef, type ElementType, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './Surface.css';

/**
 * Background levels, from the page itself up to floating overlays. They follow
 * the active theme, so a "raised" box is always slightly lighter than "base"
 * in dark mode and slightly darker in light mode.
 */
export type SurfaceLevel =
  | 'base'
  | 'sidebar'
  | 'raised'
  | 'elevated'
  | 'input'
  | 'floating'
  | 'strong'
  | 'brand'
  | 'tint'
  | 'success'
  | 'warning'
  | 'danger'
  | 'transparent';

export type SurfacePadding = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type SurfaceRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

export interface SurfaceProps extends HTMLAttributes<HTMLElement> {
  /** Background level. Defaults to "elevated". */
  level?: SurfaceLevel;
  padding?: SurfacePadding;
  radius?: SurfaceRadius;
  /** Draw a subtle border. Defaults to true. */
  bordered?: boolean;
  /** Add a shadow (for floating content). */
  shadow?: 'none' | 'sm' | 'md' | 'lg';
  /** Highlight on hover, for clickable cards. */
  interactive?: boolean;
  /** HTML element to render. Defaults to "div". */
  as?: ElementType;
  children?: ReactNode;
}

/**
 * A themed container. Use it for panels, boxes and sections that should match
 * the current theme's backgrounds. Avatars inside get matching status cut-outs.
 */
export const Surface = forwardRef<HTMLElement, SurfaceProps>(function Surface(
  { level = 'elevated', padding = 'md', radius = 'xl', bordered = true, shadow = 'none', interactive = false, as: Tag = 'div', className, children, ...rest },
  ref,
) {
  return (
    <Tag
      ref={ref}
      className={cx(
        'fx-surface',
        `fx-surface--${level}`,
        `fx-surface--pad-${padding}`,
        `fx-surface--radius-${radius}`,
        bordered && 'fx-surface--bordered',
        shadow !== 'none' && `fx-surface--shadow-${shadow}`,
        interactive && 'fx-surface--interactive',
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
});

export interface CardProps extends Omit<SurfaceProps, 'title'> {
  title?: ReactNode;
  description?: ReactNode;
  /** Element on the right of the header, e.g. a button or menu. */
  headerAction?: ReactNode;
  /** Media shown full-bleed at the top (image, banner...). */
  media?: ReactNode;
  /** Footer bar, usually buttons. */
  footer?: ReactNode;
}

/** A Surface with optional media, title, description, body and footer. */
export const Card = forwardRef<HTMLElement, CardProps>(function Card(
  { title, description, headerAction, media, footer, padding = 'lg', className, children, ...rest },
  ref,
) {
  return (
    <Surface ref={ref} padding="none" className={cx('fx-card', className)} {...rest}>
      {media ? <div className="fx-card__media">{media}</div> : null}
      <div className={cx('fx-card__inner', `fx-surface--pad-${padding}`)}>
        {title || description || headerAction ? (
          <div className="fx-card__header">
            <div className="fx-card__heading">
              {title ? <h3 className="fx-card__title">{title}</h3> : null}
              {description ? <p className="fx-card__description">{description}</p> : null}
            </div>
            {headerAction ? <div className="fx-card__header-action">{headerAction}</div> : null}
          </div>
        ) : null}
        {children ? <div className="fx-card__body">{children}</div> : null}
      </div>
      {footer ? <div className="fx-card__footer">{footer}</div> : null}
    </Surface>
  );
});

export interface DividerProps extends HTMLAttributes<HTMLDivElement> {
  orientation?: 'horizontal' | 'vertical';
  /** Text in the middle of a horizontal divider. */
  label?: ReactNode;
  spacing?: 'none' | 'sm' | 'md' | 'lg';
}

export function Divider({ orientation = 'horizontal', label, spacing = 'md', className, ...rest }: DividerProps) {
  return (
    <div
      role="separator"
      aria-orientation={orientation}
      className={cx('fx-divider', `fx-divider--${orientation}`, `fx-divider--space-${spacing}`, label ? 'fx-divider--labelled' : null, className)}
      {...rest}
    >
      {label ? <span className="fx-divider__label">{label}</span> : null}
    </div>
  );
}

