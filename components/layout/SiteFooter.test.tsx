import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { SiteFooter } from './SiteFooter';

describe('SiteFooter', () => {
  it('renders the nav links and copyright, but no social icons when none are configured', () => {
    render(<SiteFooter />);
    expect(screen.getByRole('link', { name: 'Masalas' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/contact');
    expect(screen.getByText(/prakrithifoods\.in/i)).toBeInTheDocument();
    expect(screen.queryByLabelText(/instagram|facebook|whatsapp/i)).not.toBeInTheDocument();
  });
});
