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
