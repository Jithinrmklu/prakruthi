import { describe, it, expect } from 'vitest';
import { products, getProductsByCategory } from './products';

describe('products data', () => {
  it('has 26 total products split 18/4/4 across categories', () => {
    expect(products).toHaveLength(26);
    expect(getProductsByCategory('pickles')).toHaveLength(18);
    expect(getProductsByCategory('masalas')).toHaveLength(4);
    expect(getProductsByCategory('products')).toHaveLength(4);
  });

  it('has unique slugs and no empty descriptions', () => {
    const slugs = products.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    products.forEach((p) => expect(p.description.trim().length).toBeGreaterThan(0));
  });

  it('fixes the Dried Mango copy-paste bug from the legacy site', () => {
    const driedMango = products.find((p) => p.slug === 'dried-mango');
    expect(driedMango?.description).not.toMatch(/tangy-sour favorite/i); // the old Mango Pickle text
  });

  it('carries no Best Seller flag (removed per spec)', () => {
    products.forEach((p) => expect(p).not.toHaveProperty('bestSeller'));
  });
});
