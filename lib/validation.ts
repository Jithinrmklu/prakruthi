/**
 * Validation for the public contact form payload.
 *
 * Input is untrusted (`unknown`) — it arrives as parsed JSON from a public
 * API route. This performs structural + format checks only; it does not
 * sanitize for any downstream rendering context (Telegram delivery is
 * plain-text, so no HTML/Markdown escaping is needed here).
 */

export type InquiryType = 'general' | 'business';

export type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  message?: string;
  inquiryType: InquiryType;
};

export type ValidationResult =
  | { valid: true; data: ContactPayload }
  | { valid: false; errors: string[] };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function validateContactPayload(data: unknown): ValidationResult {
  const errors: string[] = [];

  if (typeof data !== 'object' || data === null) {
    return { valid: false, errors: ['Invalid payload'] };
  }

  const input = data as Record<string, unknown>;

  if (!isNonEmptyString(input.name)) {
    errors.push('Name is required');
  }

  if (!isNonEmptyString(input.email) || !EMAIL_REGEX.test(input.email)) {
    errors.push('A valid email is required');
  }

  let inquiryType: InquiryType = 'general';
  if (input.inquiryType !== undefined) {
    if (input.inquiryType === 'general' || input.inquiryType === 'business') {
      inquiryType = input.inquiryType;
    } else {
      errors.push('Inquiry type must be "general" or "business"');
    }
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  const phone = isNonEmptyString(input.phone) ? input.phone : undefined;
  const message = isNonEmptyString(input.message) ? input.message : undefined;

  return {
    valid: true,
    data: {
      name: (input.name as string).trim(),
      email: (input.email as string).trim(),
      ...(phone !== undefined ? { phone: phone.trim() } : {}),
      ...(message !== undefined ? { message: message.trim() } : {}),
      inquiryType,
    },
  };
}
