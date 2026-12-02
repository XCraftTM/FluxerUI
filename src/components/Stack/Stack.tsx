import { forwardRef, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';

type Space = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 8 | 10 | 12;

export interface StackProps extends HTMLAttributes<HTMLElement> {
  /** "column" (default) or "row". */
  direction?: 'column' | 'row';
  /** Gap on the spacing scale (1 = 0.25rem, 4 = 1rem...). Defaults to 3. */
  gap?: Space;
  align?: CSSProperties['alignItems'];
  justify?: CSSProperties['justifyContent'];
  wrap?: boolean;
  as?: ElementType;
  children?: ReactNode;
}

/** A flex container with spacing from the token scale. */
export const Stack = forwardRef<HTMLElement, StackProps>(function Stack(
  { direction = 'column', gap = 3, align, justify, wrap = false, as: Tag = 'div', className, style, children, ...rest },
  ref,
) {
  return (
    <Tag
      ref={ref}
      className={cx('fx-stack', className)}
      style={{
        display: 'flex',
        flexDirection: direction,
        gap: gap === 0 ? 0 : `var(--fx-space-${gap})`,
        alignItems: align,
        justifyContent: justify,
        flexWrap: wrap ? 'wrap' : undefined,
        minWidth: 0,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
});
