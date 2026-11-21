import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import RecipePage from './page';

vi.mock('next/navigation', () => ({ notFound: vi.fn(() => { throw new Error('NEXT_NOT_FOUND'); }) }));

describe('RecipePage', () => {
  it('renders ingredients, nutrition, and steps for a known recipe', async () => {
    render(await RecipePage({ params: Promise.resolve({ slug: 'sambar-masala' }) }));
    expect(screen.getByRole('heading', { name: /sambar/i })).toBeInTheDocument();
    expect(screen.getByText(/nutrition facts/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /download pdf/i })).toHaveAttribute(
      'href',
      expect.stringMatching(/\.pdf$/)
    );
  });

  it('calls notFound() for an unknown slug', async () => {
    await expect(RecipePage({ params: Promise.resolve({ slug: 'nope' }) })).rejects.toThrow(
      'NEXT_NOT_FOUND'
    );
  });

  it('falls back to a category link when the related product slug has no match', async () => {
    render(await RecipePage({ params: Promise.resolve({ slug: 'fish-masala' }) }));
    const fallbackLink = screen.getByRole('link', { name: /view more masalas products/i });
    expect(fallbackLink).toHaveAttribute('href', '/masalas');
  });
});
