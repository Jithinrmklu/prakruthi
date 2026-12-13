import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CertificationBadge } from '@/components/ui/CertificationBadge';
import { certifications } from '@/data/certifications';

export const metadata: Metadata = {
  title: 'About Us | Prakrithi Foods',
  description:
    'Discover the story behind Prakrithi Foods — our founding, our vision, and our mission to bring authentic Indian spices and pickles to kitchens everywhere.',
  alternates: { canonical: '/about' },
};

const missionStatements = [
  'To Craft and deliver authentic Indian spices and pickles made with premium, natural ingredients.',
  'To preserve traditional recipes while embracing innovation for modern lifestyles.',
  'To empower local communities and farmers through ethical sourcing and sustainable practices.',
  'To inspire a love for cooking by providing products that makes homemade meals easier and tastier.',
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs trail={[{ label: 'Home', href: '/' }, { label: 'About' }]} />

      <div className="mt-6">
        <SectionHeading eyebrow="Our Story" title="About Prakrithi Foods" />
      </div>

      <div className="mt-8 max-w-3xl space-y-4">
        <p className="font-body text-base text-charcoal">
          At Prakrithi Foods, we believe in the power of tradition, authenticity, and the
          unmistakable taste of home-cooked flavours. Our story began 15 years ago, born from a
          deep-rooted passion for cooking and a vision to bring handcrafted taste to every
          kitchen. After serving as a Technical Supervisor in Jordan, our founder returned home
          with a new mission — transforming his culinary passion into something meaningful.
        </p>
        <p className="font-body text-base text-charcoal">
          Together with close friends, he opened a restaurant that quickly became a local
          favourite. Inspired by the overwhelming love for the flavours we served, Prakrithi
          Foods was founded to carry forward the same taste and quality into ready-to-use curry
          spices, masalas, and pickles. Today, our range of products is made with premium
          ingredients, following time-tested recipes that celebrate Indian culinary heritage. At
          Prakrithi Foods, we don&apos;t just sell spices — we share stories, culture, and love in
          every packet.
        </p>
      </div>

      <div className="mt-12">
        <SectionHeading eyebrow="Our Vision" title="Vision" />
        <p className="mt-4 max-w-3xl font-body text-base text-charcoal">
          To become a trusted household name across the globe for authentic, high-quality Indian
          spices and pickles that bring the joy of traditional cooking to modern kitchens.
        </p>
      </div>

      <div className="mt-12">
        <SectionHeading eyebrow="Our Mission" title="Mission" />
        <ul className="mt-4 max-w-3xl space-y-3">
          {missionStatements.map((statement) => (
            <li key={statement} className="font-body text-base text-charcoal">
              {statement}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12">
        <SectionHeading eyebrow="Certifications" title="Trusted & Certified" />
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {certifications.map((certification) => (
            <CertificationBadge key={certification.id} id={certification.id} />
          ))}
        </div>
      </div>
    </div>
  );
}
