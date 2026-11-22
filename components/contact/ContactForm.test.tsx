import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import { ContactForm } from './ContactForm';

describe('ContactForm', () => {
  it('submits and shows a success message on 200', async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- matches the task-brief test spec verbatim
    global.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) }) as any;
    const user = userEvent.setup();
    render(<ContactForm defaultInquiryType="general" />);
    await user.type(screen.getByLabelText(/name/i), 'Jane');
    await user.type(screen.getByLabelText(/email/i), 'jane@x.com');
    await user.click(screen.getByRole('button', { name: /send/i }));
    expect(await screen.findByText(/thank you|message sent/i)).toBeInTheDocument();
  });

  it('shows an error message on failure instead of failing silently', async () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any -- matches the task-brief test spec verbatim
    global.fetch = vi.fn().mockResolvedValue({ ok: false, json: async () => ({ success: false }) }) as any;
    const user = userEvent.setup();
    render(<ContactForm defaultInquiryType="general" />);
    await user.type(screen.getByLabelText(/name/i), 'Jane');
    await user.type(screen.getByLabelText(/email/i), 'jane@x.com');
    await user.click(screen.getByRole('button', { name: /send/i }));
    expect(await screen.findByText(/something went wrong|error/i)).toBeInTheDocument();
  });
});
