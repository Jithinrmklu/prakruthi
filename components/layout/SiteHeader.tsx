import Image from 'next/image';
import Link from 'next/link';
import { siteConfig } from '@/data/site-config';
import { MobileNav } from './MobileNav';

export function SiteHeader() {
  const { nav, social } = siteConfig;

  return (
    <header className="absolute inset-x-0 top-0 z-50 border-b border-cream/10 bg-charcoal/35 shadow-[0_4px_24px_-8px_rgba(0,0,0,0.35)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-2 drop-shadow-sm">
          <Image
            src="/images/logo/main-logo.png"
            alt="Prakrithi Foods"
            width={160}
            height={64}
            className="h-12 w-auto"
            priority
          />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="group relative py-1 font-body text-sm font-medium tracking-wide text-cream transition-colors hover:text-turmeric"
                >
                  {item.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-turmeric transition-transform duration-200 group-hover:scale-x-100" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          {social.length > 0 && (
            <ul className="flex items-center gap-4">
              {social.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-label={item.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-body font-medium text-cream/80 transition-colors hover:text-turmeric"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
          <Link
            href="/contact"
            className="rounded-full bg-spice px-5 py-2.5 font-body text-sm font-semibold text-cream shadow-sm transition-all hover:-translate-y-0.5 hover:bg-spice-dark hover:shadow-md"
          >
            Contact
          </Link>
        </div>

        <MobileNav items={[...nav, siteConfig.contactLink]} />
      </div>
    </header>
  );
}
