'use client';

/*
 * Select with its own list instead of the system one.
 *
 * Follows the WAI-ARIA "select-only combobox" pattern: focus stays on the button and
 * aria-activedescendant names the option. The value also travels in a hidden input, so
 * a form can read it like any other field.
 */
import { useEffect, useId, useRef, useState } from 'react';
import { CheckIcon, ChevronDownIcon } from './Icon';
import { cn } from '@/lib/utils';

export type SelectOption = { value: string; label: string; hint?: string };

type SelectProps = {
  id?: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly SelectOption[];
  /** Id of the visible label. Use ariaLabel when there is none. */
  labelledBy?: string;
  ariaLabel?: string;
  placeholder?: string;
  size?: 'sm' | 'md' | 'lg';
  required?: boolean;
  invalid?: boolean;
  describedBy?: string;
  onClose?: (value: string) => void;
  className?: string;
};

const heights = {
  sm: 'min-h-9 text-sm pointer-coarse:min-h-11',
  md: 'min-h-10 text-[0.9375rem] pointer-coarse:min-h-11',
  lg: 'min-h-11 text-base',
};

export function Select({
  id,
  name,
  value,
  onChange,
  options,
  labelledBy,
  ariaLabel,
  placeholder = '',
  size = 'md',
  required,
  invalid,
  describedBy,
  onClose,
  className,
}: SelectProps) {
  const ownId = useId();
  const buttonId = id ?? `${ownId}-button`;
  const listId = `${ownId}-list`;
  const [open, setOpen] = useState(false);
  const [upwards, setUpwards] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typed = useRef({ text: '', at: 0 });

  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = options[selectedIndex];

  function show() {
    const box = rootRef.current?.getBoundingClientRect();
    if (box) {
      const wanted = Math.min(320, options.length * 44 + 12);
      setUpwards(window.innerHeight - box.bottom < wanted && box.top > wanted);
    }
    setActive(Math.max(0, selectedIndex));
    setOpen(true);
  }

  function hide(next = value) {
    setOpen(false);
    onClose?.(next);
  }

  function choose(index: number) {
    const option = options[index];
    if (!option) return;
    onChange(option.value);
    hide(option.value);
  }

  useEffect(() => {
    if (!open) return;
    listRef.current?.children[active]?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  function onKeyDown(event: React.KeyboardEvent) {
    const last = options.length - 1;
    const move = (index: number) => {
      event.preventDefault();
      if (open) setActive(Math.min(last, Math.max(0, index)));
      else show();
    };
    switch (event.key) {
      case 'ArrowDown':
        return move(active + 1);
      case 'ArrowUp':
        return move(active - 1);
      case 'Home':
        return move(0);
      case 'End':
        return move(last);
      case 'Enter':
      case ' ':
        event.preventDefault();
        return open ? choose(active) : show();
      case 'Escape':
        if (open) {
          event.preventDefault();
          event.stopPropagation();
          hide();
        }
        return;
      case 'Tab':
        if (open) choose(active);
        return;
      default:
        if (event.key.length !== 1 || event.ctrlKey || event.metaKey) return;
    }
    /* Typing jumps to the first option that starts with the typed letters. */
    const now = Date.now();
    typed.current = {
      text: (now - typed.current.at < 700 ? typed.current.text : '') + event.key.toLowerCase(),
      at: now,
    };
    const hit = options.findIndex((option) =>
      option.label.toLowerCase().startsWith(typed.current.text),
    );
    if (hit < 0) return;
    if (open) setActive(hit);
    else onChange(options[hit]!.value);
  }

  return (
    <div ref={rootRef} className={cn('relative', className)}>
      {name && <input type="hidden" name={name} value={value} required={required} />}
      <button
        type="button"
        id={buttonId}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-activedescendant={open ? `${ownId}-${active}` : undefined}
        aria-labelledby={labelledBy ? `${labelledBy} ${buttonId}` : undefined}
        aria-label={ariaLabel ? `${ariaLabel}: ${selected?.label ?? placeholder}` : undefined}
        aria-required={required || undefined}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => (open ? hide() : show())}
        onKeyDown={onKeyDown}
        onBlur={() => open && hide()}
        className={cn(
          'control flex cursor-pointer items-center justify-between gap-3 py-1.5 pl-3.5 pr-3 text-left',
          heights[size],
        )}
      >
        <span className={cn('min-w-0 truncate', !selected && 'text-text-muted')}>
          {selected?.label ?? placeholder}
        </span>
        <ChevronDownIcon
          className={cn(
            'size-4 shrink-0 text-text-muted transition-transform',
            open && 'rotate-180',
          )}
        />
      </button>

      <ul
        ref={listRef}
        id={listId}
        role="listbox"
        aria-labelledby={labelledBy}
        aria-label={ariaLabel}
        hidden={!open}
        className={cn(
          'absolute left-0 z-40 max-h-80 w-max min-w-full max-w-[min(24rem,calc(100vw-2rem))] overflow-y-auto',
          'rounded-lg border border-border-subtle bg-surface-raised p-1.5 shadow-lg',
          upwards ? 'bottom-full mb-1.5' : 'top-full mt-1.5',
        )}
      >
        {options.map((option, index) => (
          <li
            key={option.value}
            id={`${ownId}-${index}`}
            role="option"
            aria-selected={option.value === value}
            /* mousedown keeps the focus on the button, so blur does not close the list first */
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => choose(index)}
            onPointerMove={() => setActive(index)}
            className={cn(
              'flex min-h-10 cursor-pointer items-center gap-3 rounded-sm py-1.5 pl-3 pr-2 text-[0.9375rem] pointer-coarse:min-h-11',
              index === active && 'bg-bg-muted',
              option.value === value ? 'font-semibold text-text-primary' : 'text-text-secondary',
            )}
          >
            <span className="flex-1">
              {option.label}
              {option.hint && (
                <span className="block text-sm font-normal text-text-muted">{option.hint}</span>
              )}
            </span>
            <CheckIcon
              className={cn(
                'size-4 shrink-0 text-accent-fg',
                option.value !== value && 'invisible',
              )}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
