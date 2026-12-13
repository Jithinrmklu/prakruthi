import { describe, it, expect, vi } from 'vitest';

vi.mock('next/font/google', () => ({
  Fraunces: vi.fn(() => ({ variable: '--font-fraunces' })),
  Inter: vi.fn(() => ({ variable: '--font-inter' })),
}));

describe('metadata', () => {
  it('replaces the legacy generic "agency, ecommerce" description', async () => {
    // Import metadata exports
    const { metadata: rootMetadata } = await import('./layout');
    const { metadata: aboutMetadata } = await import('./about/page');

    expect(rootMetadata.description).not.toMatch(/agency, ecommerce/i);
    expect(aboutMetadata.description).not.toMatch(/agency, ecommerce/i);
    expect(aboutMetadata.title).toMatch(/about/i);
  });
});

describe('SEO metadata', () => {
  it('sets the production domain as metadataBase and a large share card', async () => {
    const { metadata } = await import('./layout');
    expect(String(metadata.metadataBase)).toBe('https://www.prakrithifoods.in/');
    expect(metadata.twitter).toMatchObject({ card: 'summary_large_image' });
  });

  it('gives the home page its own canonical URL', async () => {
    const { metadata } = await import('./page');
    expect(metadata.alternates?.canonical).toBe('/');
  });

  it('serves robots.txt pointing at the sitemap', async () => {
    const { default: robots } = await import('./robots');
    expect(robots().sitemap).toBe('https://www.prakrithifoods.in/sitemap.xml');
  });

  it('lists every page and recipe in the sitemap', async () => {
    const { default: sitemap } = await import('./sitemap');
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toContain('https://www.prakrithifoods.in');
    expect(urls).toContain('https://www.prakrithifoods.in/contact');
    expect(urls).toContain('https://www.prakrithifoods.in/recipes/sambar-masala');
  });
});
