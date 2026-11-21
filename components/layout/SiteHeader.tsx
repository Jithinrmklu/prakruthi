import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/data/site-config';
import { MobileNav } from './MobileNav';

export function SiteHeader() {
  const { nav, social } = siteConfig;

  return (
    <header className="relative z-50 border-b border-sand bg-cream">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/images/logo/main-logo.png"
            alt="Prakrithi Foods"
            width={160}
            height={64}
            className="h-12 w-auto"
            priority
          />
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-body text-sm font-medium text-charcoal transition-colors hover:text-spice"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          {social.length > 0 && (
            <ul className="flex items-center gap-3">
              {social.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-label={item.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-body text-charcoal transition-colors hover:text-spice"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <Link
            href="/for-business"
            className="rounded-md bg-spice px-4 py-2 font-body text-sm font-semibold text-cream transition-colors hover:bg-spice-dark"
          >
            Contact
          </Link>
        </div>

        <MobileNav items={nav} />
      </div>
    </header>
  );
}
