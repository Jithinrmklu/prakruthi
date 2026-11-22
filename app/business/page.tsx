import type { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { certifications } from '@/data/certifications';

export const metadata: Metadata = {
  title: 'Business & Partners | Prakrithi Foods',
  description:
    'Partner with Prakrithi Foods: 15+ years of time-tested recipes, certified food safety standards, and a 26-product range across pickles, masalas, and specialty foods.',
};

const productCategories = [
  {
    name: 'Pickles',
    href: '/pickles',
    count: 18,
    description: 'Authentic Kerala pickles made with traditional recipes and premium ingredients.',
  },
  {
    name: 'Masalas',
    href: '/masalas',
    count: 4,
    description: 'Ready-to-use curry spices and masalas built on time-tested recipes.',
  },
  {
    name: 'Other Products',
    href: '/products',
    count: 4,
    description: 'Specialty salted and dried fruits, traditional Kerala favorites.',
  },
];

export default function BusinessPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs trail={[{ label: 'Home', href: '/' }, { label: 'Business & Partners' }]} />

      <div className="mt-6">
        <SectionHeading
          eyebrow="Partner With Us"
          title="Business & Partners"
          subtitle="A trusted supplier for distributors and retailers looking for authentic, quality-assured Indian spices and pickles."
        />
      </div>

      <div className="mt-8 max-w-3xl space-y-4">
        <p className="font-body text-base text-charcoal">
          Prakrithi Foods is built on more than 15 years of culinary experience, founded by a
          restaurateur who brought time-tested family recipes into a dedicated range of
          ready-to-use curry spices, masalas, and pickles. Manufactured at Prakrithi Food
          Product, Payyannur, our processes are backed by recognized food safety and quality
          certifications, making our catalogue a dependable choice for retail shelves and
          distribution partners alike.
        </p>
      </div>

      <div className="mt-12">
        <SectionHeading eyebrow="Certifications" title="Trusted & Certified" />
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {certifications.map((certification) => (
            <div
              key={certification.id}
              className="flex flex-col items-center gap-1 rounded-md bg-sand px-4 py-3 text-center"
            >
              <span className="font-display text-sm font-semibold text-leaf">
                {certification.name}
              </span>
              <span className="font-body text-xs text-charcoal">
                {certification.detail.replace(`${certification.name} `, '')}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12">
        <SectionHeading
          eyebrow="Our Range"
          title="26 Products Across 3 Categories"
          subtitle="Explore our full catalogue of pickles, masalas, and specialty products."
        />
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {productCategories.map((category) => (
            <Link
              key={category.href}
              href={category.href}
              className="flex flex-col gap-2 rounded-md border border-sand bg-cream p-5 transition-colors hover:border-spice"
            >
              <span className="font-display text-lg font-semibold text-leaf">
                {category.name} ({category.count})
              </span>
              <span className="font-body text-sm text-charcoal">{category.description}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-12 rounded-md bg-sand px-6 py-8 text-center">
        <h2 className="font-display text-2xl font-semibold text-charcoal">
          Interested in stocking Prakrithi Foods?
        </h2>
        <p className="mt-2 font-body text-base text-charcoal">
          Get in touch with our team to discuss distribution and retail partnerships.
        </p>
        <div className="mt-6">
          <Button href="/contact?type=business">Get in Touch</Button>
        </div>
      </div>
    </div>
  );
}
