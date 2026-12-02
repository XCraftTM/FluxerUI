import { useEffect, useRef, useState, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import './InlineEdit.css';

export interface InlineEditProps {
  value: string;
  /** Called with the new text when the user presses Enter or leaves the field. */
  onSave: (value: string) => void;
  placeholder?: string;
  /** Rendered instead of the plain text when not editing. */
  display?: ReactNode;
  disabled?: boolean;
  maxLength?: number;
  className?: string;
  'aria-label'?: string;
}

/** Text that turns into an input on click. Enter saves, Escape cancels. */
export function InlineEdit({ value, onSave, placeholder = 'Click to edit', display, disabled, maxLength, className, ...rest }: InlineEditProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.select();
  }, [editing]);

  const save = () => {
    setEditing(false);
    const next = draft.trim();
    if (next && next !== value) onSave(next);
    else setDraft(value);
  };

  if (editing) {
    return (
      <input
        ref={inputRef}
        className={cx('fx-inline-edit', 'fx-inline-edit--editing', className)}
        value={draft}
        maxLength={maxLength}
        aria-label={rest['aria-label']}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={save}
        onKeyDown={(event) => {
          if (event.key === 'Enter') save();
          if (event.key === 'Escape') {
            setDraft(value);
            setEditing(false);
          }
        }}
        style={{ width: `${Math.max(draft.length, placeholder.length / 2, 4) + 2}ch` }}
      />
    );
  }

  return (
    <button
      type="button"
      className={cx('fx-inline-edit', 'fx-focusable', className)}
      disabled={disabled}
      aria-label={rest['aria-label'] ? `${rest['aria-label']}: ${value}. Click to edit` : undefined}
      onClick={() => {
        setDraft(value);
        setEditing(true);
      }}
    >
      {display ?? (value || <span className="fx-inline-edit__placeholder">{placeholder}</span>)}
    </button>
  );
}
