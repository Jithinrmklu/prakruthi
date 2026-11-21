import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { ProductGrid } from './ProductGrid';
import { getProductsByCategory } from '@/data/products';

describe('ProductGrid', () => {
  it('renders one card per product in the category', () => {
    render(<ProductGrid products={getProductsByCategory('masalas')} />);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(4);
  });
});
