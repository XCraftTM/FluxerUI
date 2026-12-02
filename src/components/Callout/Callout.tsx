import type { HTMLAttributes, ReactNode } from 'react';
import { AlertCircleIcon, InfoIcon, LightbulbIcon, WarningIcon } from '../../icons/Icon';
import { cx } from '../../utils/cx';
import './Callout.css';

export type CalloutType = 'note' | 'tip' | 'important' | 'warning' | 'caution';

const meta: Record<CalloutType, { title: string; icon: ReactNode }> = {
  note: { title: 'Note', icon: <InfoIcon /> },
  tip: { title: 'Tip', icon: <LightbulbIcon /> },
  important: { title: 'Important', icon: <WarningIcon /> },
  warning: { title: 'Warning', icon: <AlertCircleIcon /> },
  caution: { title: 'Caution', icon: <AlertCircleIcon /> },
};

export interface CalloutProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  type?: CalloutType;
  /** Override the default title ("Note", "Tip"...). */
  title?: ReactNode;
  children?: ReactNode;
}

/**
 * A highlighted block with a coloured bar, matching the `> [!NOTE]` style
 * alerts in messages. Types: note, tip, important, warning, caution.
 */
export function Callout({ type = 'note', title, className, children, ...rest }: CalloutProps) {
  return (
    <div className={cx('fx-callout', `fx-callout--${type}`, className)} role="note" {...rest}>
      <div className="fx-callout__title">
        <span className="fx-callout__icon">{meta[type].icon}</span>
        {title ?? meta[type].title}
      </div>
      {children ? <div className="fx-callout__body">{children}</div> : null}
    </div>
  );
}
