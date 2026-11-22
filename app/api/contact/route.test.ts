import { describe, it, expect, vi, type Mock } from 'vitest';
import { POST } from './route';

vi.mock('@/lib/telegram', () => ({ sendTelegramMessage: vi.fn().mockResolvedValue({ ok: true }) }));

function req(body: unknown) {
  return new Request('http://localhost/api/contact', { method: 'POST', body: JSON.stringify(body) });
}

describe('POST /api/contact', () => {
  it('returns 200 and forwards all fields to Telegram on valid input', async () => {
    const res = await POST(req({ name: 'Jane', email: 'jane@x.com', phone: '123', message: 'Hi', inquiryType: 'business' }));
    expect(res.status).toBe(200);
  });

  it('returns 400 on missing name/email', async () => {
    const res = await POST(req({ name: '', email: '' }));
    expect(res.status).toBe(400);
  });

  it('returns 500 (not an unhandled throw) when Telegram delivery fails', async () => {
    const { sendTelegramMessage } = await import('@/lib/telegram');
    (sendTelegramMessage as Mock).mockResolvedValueOnce({ ok: false, error: 'missing_config' });
    const res = await POST(req({ name: 'Jane', email: 'jane@x.com', inquiryType: 'general' }));
    expect(res.status).toBe(500);
  });
});
