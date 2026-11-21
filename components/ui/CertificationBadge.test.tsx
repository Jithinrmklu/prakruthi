import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { CertificationBadge } from './CertificationBadge';

describe('CertificationBadge', () => {
  it('renders the FSSAI license number', () => {
    render(<CertificationBadge id="fssai" />);
    expect(screen.getByText(/11324013000249/)).toBeInTheDocument();
  });
});
