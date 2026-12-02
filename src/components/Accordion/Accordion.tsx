import { useId, useState, type ReactNode } from 'react';
import { ChevronDownIcon } from '../../icons/Icon';
import { cx } from '../../utils/cx';
import './Accordion.css';

export interface AccordionProps {
  title: ReactNode;
  /** Small text under the title. */
  description?: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Heading level used for the title. Defaults to 2. */
  level?: 2 | 3 | 4;
  className?: string;
  children?: ReactNode;
}

/** A collapsible section with a large header and a chevron. */
export function Accordion({ title, description, open, defaultOpen = true, onOpenChange, level = 2, className, children }: AccordionProps) {
  const [inner, setInner] = useState(defaultOpen);
  const isOpen = open ?? inner;
  const panelId = useId();
  const Heading = `h${level}` as 'h2';
  return (
    <section className={cx('fx-accordion', isOpen && 'fx-accordion--open', className)}>
      <Heading className="fx-accordion__heading">
        <button
          type="button"
          className="fx-accordion__trigger fx-focusable"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => {
            if (open === undefined) setInner(!isOpen);
            onOpenChange?.(!isOpen);
          }}
        >
          <span className="fx-accordion__title">{title}</span>
          <ChevronDownIcon className="fx-accordion__chevron" size={20} />
        </button>
      </Heading>
      {description ? <p className="fx-accordion__description">{description}</p> : null}
      <div id={panelId} className="fx-accordion__panel" hidden={!isOpen}>
        {children}
      </div>
    </section>
  );
}
