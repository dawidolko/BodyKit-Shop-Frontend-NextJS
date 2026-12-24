'use client';

/* One short message under the header, or at the bottom of a phone, with an optional link. Announced politely. */
import Link from 'next/link';
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from 'react';
import { CheckIcon } from './Icon';

type Message = { text: string; link?: { href: string; label: string } };

const ToastContext = createContext<(message: Message) => void>(() => {});

export function ToastProvider({ children }: { children: ReactNode }) {
  const [message, setMessage] = useState<(Message & { key: number }) | null>(null);
  const timer = useRef<number>(undefined);

  const show = useCallback((next: Message) => {
    window.clearTimeout(timer.current);
    setMessage({ ...next, key: Date.now() });
    timer.current = window.setTimeout(() => setMessage(null), 5000);
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      {/* The region is always in the page, so screen readers notice what appears in it. */}
      <div
        role="status"
        className="pointer-events-none fixed inset-x-0 bottom-20 z-[70] flex justify-center px-4 lg:bottom-auto lg:top-20 lg:justify-end lg:px-6 xl:right-[max(0px,calc((100vw-80rem)/2))]"
      >
        {message && (
          <div
            key={message.key}
            className="toast pointer-events-auto flex max-w-full items-center gap-3 rounded-lg bg-carbon-950 py-2 pl-4 pr-2 text-[0.9375rem] text-white shadow-lg dark:bg-carbon-50 dark:text-carbon-950"
          >
            <CheckIcon className="size-5 shrink-0" />
            <span className="py-1.5 pr-2">{message.text}</span>
            {message.link && (
              <Link
                href={message.link.href}
                className="inline-flex min-h-9 shrink-0 items-center rounded-sm bg-white/15 px-3 font-semibold hover:bg-white/25 focus-visible:outline-white dark:bg-carbon-950/10 dark:hover:bg-carbon-950/20 dark:focus-visible:outline-carbon-950 pointer-coarse:min-h-11"
              >
                {message.link.label}
              </Link>
            )}
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
