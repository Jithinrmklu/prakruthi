import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import PicklesPage from './page';

describe('PicklesPage', () => {
  it('renders all 18 pickle products', () => {
    render(<PicklesPage />);
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(18);
  });
});
