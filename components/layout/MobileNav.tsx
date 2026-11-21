'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

export interface MobileNavProps {
  items: { label: string; href: string }[];
}

export function MobileNav({ items }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        burgerRef.current?.focus();
      }
    }

    function handleOutsideClick(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleOutsideClick);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleOutsideClick);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <div ref={rootRef} className="md:hidden">
      <button
        ref={burgerRef}
        type="button"
        aria-label="Toggle menu"
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => setOpen((value) => !value)}
        className="relative flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full text-charcoal"
      >
        <span
          className={`block h-0.5 w-5 rounded-full bg-current transition-transform ${
            open ? 'translate-y-[6.5px] rotate-45' : ''
          }`}
        />
        <span
          className={`block h-0.5 w-5 rounded-full bg-current transition-opacity ${
            open ? 'opacity-0' : ''
          }`}
        />
        <span
          className={`block h-0.5 w-5 rounded-full bg-current transition-transform ${
            open ? '-translate-y-[6.5px] -rotate-45' : ''
          }`}
        />
      </button>

      <nav
        id="mobile-nav-panel"
        aria-label="Primary"
        hidden={!open}
        className="absolute inset-x-0 top-full z-50 border-t border-sand bg-cream px-4 py-4 shadow-lg"
      >
        <ul className="flex flex-col gap-2">
          {items.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-base font-body text-charcoal hover:bg-sand"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
