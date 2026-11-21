import Link from 'next/link';
import { siteConfig } from '@/data/site-config';

export function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-sand bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-12">
        {/* Footer Navigation */}
        <nav aria-label="Footer" className="mb-8">
          <ul className="flex flex-wrap gap-6">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="font-body text-sm text-charcoal transition-colors hover:text-spice"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Social Icons - only render if social links exist */}
        {siteConfig.social.length > 0 && (
          <div className="mb-8">
            <ul className="flex gap-4">
              {siteConfig.social.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-label={item.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-charcoal transition-colors hover:text-spice"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Copyright and Tagline */}
        <div className="border-t border-sand pt-8 text-center">
          <p className="font-body text-sm text-charcoal mb-2">
            © {currentYear} prakrithifoods.in, all rights reserved
          </p>
          <p className="font-body text-sm italic text-charcoal">
            a taste of real food
          </p>
        </div>
      </div>
    </footer>
  );
}
