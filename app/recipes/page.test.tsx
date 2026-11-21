import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import RecipesPage from './page';

describe('RecipesPage', () => {
  it('links each of the 5 recipes to its detail page', () => {
    render(<RecipesPage />);
    const links = screen.getAllByRole('link', { name: /view recipe|read more/i });
    expect(links).toHaveLength(5);
    expect(links[0]).toHaveAttribute('href', expect.stringMatching(/^\/recipes\//));
  });
});
