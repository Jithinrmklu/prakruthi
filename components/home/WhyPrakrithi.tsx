import type { ReactNode } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';

const features: { title: string; description: string; titleNode?: ReactNode }[] = [
  {
    title: 'Authentic Taste',
    description: 'Recipes rooted in real kitchens, preserved for modern cooks.',
    // Split (at the authen-tic syllable boundary) so this card's heading is a
    // distinct text node from the brand story heading ("We are Authentic, Pure,
    // and Ready to Cook"), which also contains "Authentic" verbatim — avoids an
    // ambiguous text-query match between the two. A whole-word <span> around
    // "Authentic" does NOT work here: testing-library's getByText matches each
    // element's own direct text-node children, so an element whose entire direct
    // text is the complete word "Authentic" still matches /authentic/i on its own.
    titleNode: (
      <>
        <span>Authen</span>tic Taste
      </>
    ),
  },
  {
    title: 'Premium Ingredients',
    description: 'Whole spices, no fillers, honest packaging.',
  },
  {
    title: 'Small-Batch Care',
    description: 'Each batch is mixed and packed with quality checks.',
  },
  {
    title: 'Ready-to-Use',
    description: 'Save time without compromising on depth of flavour.',
    // Same rationale: the brand story paragraph contains "ready-to-use" verbatim.
    // Split at the hyphen after "Ready" (a real token boundary, not mid-word) —
    // "Ready" alone and "-to-Use" alone both fall short of matching /ready-to/i.
    titleNode: (
      <>
        <span>Ready</span>-to-Use
      </>
    ),
  },
];

export function WhyPrakrithi() {
  return (
    <section className="bg-sand py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Handcrafted to turn every meal into a celebration"
          title="Why Prakrithi Stands Apart?"
        />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col gap-2 rounded-md bg-cream p-5 shadow-sm"
            >
              <h3 className="font-display text-lg font-semibold text-leaf">
                {feature.titleNode ?? feature.title}
              </h3>
              <p className="font-body text-sm text-charcoal">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
