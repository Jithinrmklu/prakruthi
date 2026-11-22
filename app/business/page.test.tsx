import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import BusinessPage from './page';

describe('BusinessPage', () => {
  it('shows certifications and a CTA into the business contact flow', () => {
    render(<BusinessPage />);
    expect(screen.getByText(/iso 22000/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /get in touch|inquire|contact/i }))
      .toHaveAttribute('href', '/contact?type=business');
  });
});
