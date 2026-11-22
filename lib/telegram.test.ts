import { describe, it, expect, vi, beforeEach, afterEach, type Mock } from 'vitest';
import { sendTelegramMessage } from './telegram';

describe('sendTelegramMessage', () => {
  beforeEach(() => {
    vi.stubEnv('TELEGRAM_BOT_TOKEN', 'test-token');
    vi.stubEnv('TELEGRAM_CHAT_ID', '12345');
    vi.stubGlobal('fetch', vi.fn());
  });
  afterEach(() => vi.unstubAllEnvs());

  it('posts plain text (no parse_mode) to the Telegram API with special characters intact', async () => {
    (fetch as Mock).mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });
    const text = 'Name: O\'Brien *Test* _underscore_ 😀';
    const result = await sendTelegramMessage(text);
    expect(fetch).toHaveBeenCalledWith(
      'https://api.telegram.org/bottest-token/sendMessage',
      expect.objectContaining({ method: 'POST' })
    );
    const body = JSON.parse((fetch as Mock).mock.calls[0][1].body);
    expect(body.parse_mode).toBeUndefined();
    expect(body.text).toBe(text);
    expect(result).toEqual({ ok: true });
  });

  it('returns ok:false instead of throwing when env vars are missing', async () => {
    vi.unstubAllEnvs();
    const result = await sendTelegramMessage('hello');
    expect(result.ok).toBe(false);
  });

  it('returns ok:false when the Telegram API responds with an error', async () => {
    (fetch as Mock).mockResolvedValue({ ok: false, json: async () => ({ description: 'bad request' }) });
    const result = await sendTelegramMessage('hello');
    expect(result.ok).toBe(false);
  });
});
