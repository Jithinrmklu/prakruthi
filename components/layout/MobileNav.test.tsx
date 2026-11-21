import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import { MobileNav } from './MobileNav';

const items = [{ label: 'Home', href: '/' }, { label: 'Pickles', href: '/pickles' }];

describe('MobileNav', () => {
  it('opens on burger click and closes on Escape', async () => {
    const user = userEvent.setup();
    render(<MobileNav items={items} />);
    const burger = screen.getByRole('button', { name: /toggle menu/i });
    expect(burger).toHaveAttribute('aria-expanded', 'false');

    await user.click(burger);
    expect(burger).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: 'Pickles' })).toBeVisible();

    await user.keyboard('{Escape}');
    expect(burger).toHaveAttribute('aria-expanded', 'false');
  });
});
