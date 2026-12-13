import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';

// Mocks data/site-config with a non-empty `social` array to verify the
// icon-mapping logic (item.icon -> lucide-react component). This does NOT
// touch the real data/site-config.ts, which must stay `social: []` per the
// product requirement that no real social links exist yet.
vi.mock('@/data/site-config', () => ({
  siteConfig: {
    nav: [{ label: 'Masalas', href: '/masalas' }],
    contactLink: { label: 'Contact', href: '/contact' },
    contact: {
      address: '',
      phone: '',
      phoneHref: '',
      email: '',
      emailHref: '',
      mapEmbedUrl: '',
    },
    social: [
      { label: 'Instagram', href: 'https://instagram.com/x', icon: 'instagram' },
      { label: 'Facebook', href: 'https://facebook.com/x', icon: 'facebook' },
      { label: 'WhatsApp', href: 'https://wa.me/x', icon: 'whatsapp' },
    ],
  },
}));

describe('SiteFooter with social links configured (mocked siteConfig)', () => {
  it('renders a lucide icon for each social entry, keyed by its icon field', async () => {
    const { SiteFooter } = await import('./SiteFooter');
    render(<SiteFooter />);

    const instagramLink = screen.getByLabelText('Instagram');
    const facebookLink = screen.getByLabelText('Facebook');
    const whatsappLink = screen.getByLabelText('WhatsApp');

    expect(instagramLink.querySelector('svg')).toBeInTheDocument();
    expect(facebookLink.querySelector('svg')).toBeInTheDocument();
    expect(whatsappLink.querySelector('svg')).toBeInTheDocument();
  });
});
