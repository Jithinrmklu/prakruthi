import { describe, it, expect } from 'vitest';
import { validateContactPayload } from './validation';

describe('validateContactPayload', () => {
  it('requires name and a valid email', () => {
    expect(validateContactPayload({ name: '', email: 'bad', inquiryType: 'general' }).valid).toBe(false);
    expect(validateContactPayload({ name: 'A', email: 'a@b.com', inquiryType: 'general' }).valid).toBe(true);
  });

  it('defaults inquiryType to general if omitted and rejects unknown values', () => {
    const r = validateContactPayload({ name: 'A', email: 'a@b.com' });
    expect(r.valid && r.data.inquiryType).toBe('general');
    expect(validateContactPayload({ name: 'A', email: 'a@b.com', inquiryType: 'bogus' }).valid).toBe(false);
  });
});
