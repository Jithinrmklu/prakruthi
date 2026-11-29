import type { ReactNode } from 'react';
import Link from 'next/link';

type ButtonVariant = 'primary' | 'secondary';

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-spice text-cream hover:bg-spice-dark',
  // Legible over photographic backgrounds (the hero): cream outline + text on a
  // subtle blurred scrim, filling cream on hover.
  secondary:
    'border border-cream/70 bg-charcoal/20 text-cream backdrop-blur-sm hover:bg-cream hover:text-charcoal hover:border-cream',
};

const baseClasses =
  'inline-flex items-center justify-center rounded-md px-5 py-2.5 font-body text-sm font-semibold transition-colors';

export function Button({ href, onClick, variant = 'primary', children }: ButtonProps) {
  const className = `${baseClasses} ${variantClasses[variant]}`;

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={className}>
      {children}
    </button>
  );
}
