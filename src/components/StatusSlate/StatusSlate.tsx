import type { HTMLAttributes, ReactNode } from 'react';
import { AlertCircleIcon } from '../../icons/Icon';
import { cx } from '../../utils/cx';
import './StatusSlate.css';

export interface StatusSlateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Icon in the circle on top. Defaults to an exclamation mark. */
  icon?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Buttons under the text. */
  actions?: ReactNode;
  tone?: 'neutral' | 'danger' | 'brand';
}

/** A centred block for empty states, errors and other full-area messages. */
export function StatusSlate({ icon, title, description, actions, tone = 'neutral', className, ...rest }: StatusSlateProps) {
  return (
    <div className={cx('fx-slate', `fx-slate--${tone}`, className)} {...rest}>
      <div className="fx-slate__icon">{icon ?? <AlertCircleIcon />}</div>
      <h3 className="fx-slate__title">{title}</h3>
      {description ? <p className="fx-slate__description">{description}</p> : null}
      {actions ? <div className="fx-slate__actions">{actions}</div> : null}
    </div>
  );
}
