import { describe, it, expect } from 'vitest';
import { siteConfig } from './site-config';
import { certifications } from './certifications';

describe('site-config', () => {
  it('has exactly 7 nav items in the correct order', () => {
    expect(siteConfig.nav.map((n) => n.label)).toEqual([
      'Home', 'Pickles', 'Masalas', 'Other Products', 'Recipes', 'About', 'For Business',
    ]);
  });

  it('contact links are well-formed, not placeholders', () => {
    expect(siteConfig.contact.phoneHref).toMatch(/^tel:\+?\d+$/);
    expect(siteConfig.contact.emailHref).toBe('mailto:customercare@prakrithifoods.in');
  });

  it('has no social links configured yet (none exist in real life)', () => {
    expect(siteConfig.social).toEqual([]);
  });
});

describe('certifications', () => {
  it('includes the FSSAI license number found in the source PDFs', () => {
    const fssai = certifications.find((c) => c.id === 'fssai');
    expect(fssai?.detail).toContain('11324013000249');
  });
});
