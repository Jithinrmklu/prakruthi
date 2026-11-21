import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Breadcrumbs } from './Breadcrumbs';

describe('Breadcrumbs', () => {
  it('renders a trail with the last item not a link', () => {
    render(<Breadcrumbs trail={[{ label: 'Home', href: '/' }, { label: 'Pickles' }]} />);
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Pickles' })).not.toBeInTheDocument();
    expect(screen.getByText('Pickles')).toBeInTheDocument();
  });
});
