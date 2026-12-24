'use client';

/*
 * Modal built on the native <dialog>, which traps focus and closes on Escape by itself.
 * On a phone it becomes a sheet from the bottom, or a full-height panel for menus.
 */
import { useEffect, useRef, type ReactNode } from 'react';
import { CloseIcon } from './Icon';
import { IconButton } from './Button';
import { cn } from '@/lib/utils';
import './dialog.css';

export function Dialog({
  open,
  onClose,
  title,
  closeLabel,
  kind = 'sheet',
  children,
  footer,
  className,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  kind?: 'sheet' | 'panel' | 'top';
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      /* The browser goes to the close button; a dialog made for typing names its field. */
      dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    }
    if (!open && dialog.open) dialog.close();
    document.documentElement.classList.toggle('dialog-open', open);
    return () => document.documentElement.classList.remove('dialog-open');
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={title}
      onClose={onClose}
      /* The dialog's own box is the backdrop area: a press that lands on it is outside. */
      onClick={(event) => event.target === ref.current && ref.current.close()}
      className={cn('dialog', `dialog--${kind}`, className)}
    >
      {open && (
        <div className="dialog__box">
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-border-subtle py-2 pl-4 pr-2 sm:pl-5">
            <p className="text-base font-bold text-text-primary">{title}</p>
            <IconButton label={closeLabel} onClick={() => ref.current?.close()}>
              <CloseIcon className="size-5" />
            </IconButton>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
          {footer && (
            <div className="shrink-0 border-t border-border-subtle p-3 sm:px-5">{footer}</div>
          )}
        </div>
      )}
    </dialog>
  );
}
