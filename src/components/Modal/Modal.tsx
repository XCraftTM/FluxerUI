import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useThemePortal } from '../../hooks/useThemePortal';
import { CloseIcon } from '../../icons/Icon';
import { useTheme } from '../../theme/ThemeProvider';
import { cx } from '../../utils/cx';
import './Modal.css';

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: ReactNode;
  description?: ReactNode;
  /** Buttons shown in the footer bar. */
  footer?: ReactNode;
  size?: 'sm' | 'md' | 'lg';
  /** Close when the backdrop is clicked. Defaults to true. */
  closeOnBackdrop?: boolean;
  hideCloseButton?: boolean;
  className?: string;
  children?: ReactNode;
}

/** A centred dialog with backdrop, focus trap, Escape to close and scroll lock. */
export function Modal({
  open,
  onClose,
  title,
  description,
  footer,
  size = 'md',
  closeOnBackdrop = true,
  hideCloseButton = false,
  className,
  children,
}: ModalProps) {
  const theme = useTheme();
  const portal = useThemePortal(open, theme);
  const dialogRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const descId = useId();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open || !portal) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;
    const first = dialog?.querySelector<HTMLElement>(FOCUSABLE);
    (first ?? dialog)?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCloseRef.current();
        return;
      }
      if (event.key !== 'Tab' || !dialog) return;
      const items = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (items.length === 0) {
        event.preventDefault();
        return;
      }
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open, portal]);

  if (!open || !portal) return null;

  return createPortal(
    <div className="fx-modal__backdrop" onMouseDown={(e) => closeOnBackdrop && e.target === e.currentTarget && onClose()}>
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descId : undefined}
        tabIndex={-1}
        className={cx('fx-modal', `fx-modal--${size}`, className)}
      >
        {title || !hideCloseButton ? (
          <div className="fx-modal__header">
            <div className="fx-modal__heading">
              {title ? (
                <h2 className="fx-modal__title" id={titleId}>
                  {title}
                </h2>
              ) : null}
              {description ? (
                <p className="fx-modal__description" id={descId}>
                  {description}
                </p>
              ) : null}
            </div>
            {!hideCloseButton ? (
              <button type="button" className="fx-modal__close fx-focusable" aria-label="Close" onClick={onClose}>
                <CloseIcon size={22} />
              </button>
            ) : null}
          </div>
        ) : null}
        {children ? <div className="fx-modal__body fx-scroll">{children}</div> : null}
        {footer ? <div className="fx-modal__footer">{footer}</div> : null}
      </div>
    </div>,
    portal,
  );
}
