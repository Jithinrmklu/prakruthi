import { NextResponse } from 'next/server';
import { sendTelegramMessage } from '@/lib/telegram';
import { validateContactPayload } from '@/lib/validation';

/**
 * Public contact form endpoint. Accepts untrusted JSON input, validates it,
 * and forwards a plain-text summary to Telegram.
 *
 * Security notes:
 * - Request body parsing is wrapped so malformed JSON produces a clean 400
 *   instead of an unhandled exception / 500.
 * - The message sent to Telegram is plain text built from user-controlled
 *   fields. `sendTelegramMessage` deliberately omits `parse_mode`, so this
 *   handler must never set it either — doing so would let arbitrary user
 *   input be interpreted as Markdown/HTML by Telegram.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, errors: ['Invalid JSON body'] },
      { status: 400 }
    );
  }

  const result = validateContactPayload(body);
  if (!result.valid) {
    return NextResponse.json(
      { success: false, errors: result.errors },
      { status: 400 }
    );
  }

  const { name, email, phone, inquiryType, message } = result.data;

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone ?? 'N/A'}`,
    `Inquiry type: ${inquiryType}`,
    `Message: ${message ?? 'N/A'}`,
  ].join('\n');

  const sendResult = await sendTelegramMessage(text);

  if (!sendResult.ok) {
    return NextResponse.json(
      { success: false, error: sendResult.error },
      { status: 500 }
    );
  }

  return NextResponse.json({ success: true });
}
