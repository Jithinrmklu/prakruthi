import Link from 'next/link';
import { Camera, Share2, MessageCircle, type LucideIcon } from 'lucide-react';
import { siteConfig, type SocialLink } from '@/data/site-config';
import { CurrentYear } from './CurrentYear';

// lucide-react (currently pinned at ^1.77.0) ships only generic/outline
// glyphs — it removed all brand/logo icons (Instagram, Facebook, Twitter,
// etc.) in a prior major version for trademark reasons, and there is no
// dedicated WhatsApp icon either. Until a brand-icon set is introduced,
// these are reasonable generic stand-ins keyed by each entry's `icon` field:
//   instagram -> Camera (photo-sharing metaphor)
//   facebook  -> Share2 (social-sharing metaphor)
//   whatsapp  -> MessageCircle (chat-bubble metaphor)
const socialIcons: Record<SocialLink['icon'], LucideIcon> = {
  instagram: Camera,
  facebook: Share2,
  whatsapp: MessageCircle,
};

export function SiteFooter() {
  return (
    <footer className="border-t border-sand bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-12">
        {/* Footer Navigation */}
        <nav aria-label="Footer" className="mb-8">
          <ul className="flex flex-wrap gap-6">
            {[...siteConfig.nav, siteConfig.contactLink].map((item) => (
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
              {siteConfig.social.map((item) => {
                const Icon = socialIcons[item.icon];
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-label={item.label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-charcoal transition-colors hover:text-spice"
                    >
                      <Icon aria-hidden="true" size={20} />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        {/* Copyright and Tagline */}
        <div className="border-t border-sand pt-8 text-center">
          <p className="font-body text-sm text-charcoal mb-2">
            © <CurrentYear /> prakrithifoods.in, all rights reserved
          </p>
          <p className="font-body text-sm italic text-charcoal">
            a taste of real food
          </p>
        </div>
      </div>
    </footer>
  );
}
