/**
 * Telegram notification helper for the contact form.
 *
 * Replaces email entirely (deliberate client choice). Sends plain text
 * only — no `parse_mode` is set, so user-submitted messages containing
 * Markdown/HTML special characters can never break Telegram's message
 * parsing.
 */

type SendTelegramResult = { ok: true } | { ok: false; error: string };

export async function sendTelegramMessage(
  text: string
): Promise<SendTelegramResult> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return { ok: false, error: 'missing_config' };
  }

  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: chatId, text }),
      }
    );

    if (!response.ok) {
      const data = await response.json().catch(() => undefined);
      const description =
        data && typeof data === 'object' && 'description' in data
          ? String((data as { description: unknown }).description)
          : `telegram_api_error_${response.status}`;
      return { ok: false, error: description };
    }

    return { ok: true };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : 'unknown_error',
    };
  }
}
