'use client';

import { useState, type FormEvent } from 'react';
import type { InquiryType } from '@/lib/validation';

export interface ContactFormProps {
  defaultInquiryType: InquiryType;
}

type SubmitStatus = 'idle' | 'pending' | 'success' | 'error';

export function ContactForm({ defaultInquiryType }: ContactFormProps) {
  const [status, setStatus] = useState<SubmitStatus>('idle');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const values = {
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      phone: String(formData.get('phone') ?? ''),
      message: String(formData.get('message') ?? ''),
      inquiryType: String(formData.get('inquiryType') ?? defaultInquiryType),
    };

    setStatus('pending');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      if (response.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  const isPending = status === 'pending';

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-name" className="font-body text-sm font-semibold text-charcoal">
          Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          className="rounded-md border border-sand bg-cream px-3 py-2 font-body text-base text-charcoal focus:border-spice focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-email" className="font-body text-sm font-semibold text-charcoal">
          Email
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          required
          className="rounded-md border border-sand bg-cream px-3 py-2 font-body text-base text-charcoal focus:border-spice focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-phone" className="font-body text-sm font-semibold text-charcoal">
          Phone
        </label>
        <input
          id="contact-phone"
          name="phone"
          type="tel"
          className="rounded-md border border-sand bg-cream px-3 py-2 font-body text-base text-charcoal focus:border-spice focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-inquiry-type" className="font-body text-sm font-semibold text-charcoal">
          Inquiry type
        </label>
        <select
          id="contact-inquiry-type"
          name="inquiryType"
          defaultValue={defaultInquiryType}
          className="rounded-md border border-sand bg-cream px-3 py-2 font-body text-base text-charcoal focus:border-spice focus:outline-none"
        >
          <option value="general">General</option>
          <option value="business">Business</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-message" className="font-body text-sm font-semibold text-charcoal">
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          className="rounded-md border border-sand bg-cream px-3 py-2 font-body text-base text-charcoal focus:border-spice focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="mt-2 inline-flex items-center justify-center rounded-md bg-spice px-5 py-2.5 font-body text-sm font-semibold text-cream transition-colors hover:bg-spice-dark disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? 'Sending...' : 'Send message'}
      </button>

      {status === 'success' && (
        <p role="status" className="font-body text-sm font-semibold text-leaf">
          Thank you! Your message has been sent. We will get back to you soon.
        </p>
      )}

      {status === 'error' && (
        <p role="alert" className="font-body text-sm font-semibold text-spice">
          Something went wrong while sending your message. Please try again, or reach us directly.
        </p>
      )}
    </form>
  );
}
