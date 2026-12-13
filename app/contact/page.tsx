import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ContactForm } from '@/components/contact/ContactForm';
import { siteConfig } from '@/data/site-config';
import type { InquiryType } from '@/lib/validation';

export const metadata: Metadata = {
  title: 'Contact Us | Prakrithi Foods',
  description:
    'Get in touch with Prakrithi Foods for general enquiries or business and distribution partnerships. Find our address, phone, email, and location.',
  alternates: { canonical: '/contact' },
};

interface ContactPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

interface ContactFormSectionProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

async function ContactFormSection({ searchParams }: ContactFormSectionProps) {
  const params = await searchParams;
  const type = Array.isArray(params.type) ? params.type[0] : params.type;
  const defaultInquiryType: InquiryType = type === 'business' ? 'business' : 'general';

  return <ContactForm defaultInquiryType={defaultInquiryType} />;
}

export default function ContactPage({ searchParams }: ContactPageProps) {
  const { address, phone, phoneHref, email, emailHref, mapEmbedUrl } = siteConfig.contact;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs trail={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />

      <div className="mt-6">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Contact Us"
          subtitle="Have a question about our products, or interested in a business partnership? We'd love to hear from you."
        />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-4 font-body text-base text-charcoal">
            <div>
              <h2 className="font-display text-lg font-semibold text-leaf">Address</h2>
              <p className="mt-1">{address}</p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-leaf">Phone</h2>
              <p className="mt-1">
                <a href={phoneHref} className="text-spice transition-colors hover:text-spice-dark">
                  {phone}
                </a>
              </p>
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-leaf">Email</h2>
              <p className="mt-1">
                <a href={emailHref} className="text-spice transition-colors hover:text-spice-dark">
                  {email}
                </a>
              </p>
            </div>
          </div>

          <div className="aspect-video w-full overflow-hidden rounded-md border border-sand">
            <iframe
              src={mapEmbedUrl}
              title="Prakrithi Foods location map"
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div className="rounded-md border border-sand bg-cream p-6">
          <h2 className="font-display text-lg font-semibold text-charcoal">Send us a message</h2>
          <div className="mt-6">
            <Suspense fallback={<ContactForm defaultInquiryType="general" />}>
              <ContactFormSection searchParams={searchParams} />
            </Suspense>
          </div>
        </div>
      </div>
    </div>
  );
}
