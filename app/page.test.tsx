import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import HomePage from './page';

describe('HomePage', () => {
  it('renders the brand story, 4 "why Prakrithi" features, a featured product set, and a business CTA', () => {
    render(<HomePage />);
    expect(screen.getByText(/rooted in a decade-plus of kitchen craft/i)).toBeInTheDocument();
    expect(screen.getByText(/authentic/i)).toBeInTheDocument();
    expect(screen.getByText(/premium/i)).toBeInTheDocument();
    expect(screen.getByText(/small-batch/i)).toBeInTheDocument();
    expect(screen.getByText(/ready-to/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /for business|partner with us/i })).toHaveAttribute('href', '/business');
  });
});
