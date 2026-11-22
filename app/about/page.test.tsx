// app/about/page.test.tsx
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import AboutPage from './page';

describe('AboutPage', () => {
  it('preserves the corrected founding story, vision, and mission copy', () => {
    render(<AboutPage />);
    expect(screen.getByText(/ready-to-use curry spices/i)).toBeInTheDocument(); // typo-fixed from "redy-to-use"
    expect(screen.getByText(/trusted household name across the globe/i)).toBeInTheDocument(); // Vision, verbatim
    expect(screen.getByText(/empower local communities and farmers/i)).toBeInTheDocument(); // Mission, verbatim
  });

  it('surfaces the FSSAI certification', () => {
    render(<AboutPage />);
    expect(screen.getByText(/11324013000249/)).toBeInTheDocument();
  });
});
