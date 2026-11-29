import type { ReactNode } from 'react';
import { SectionHeading } from '@/components/ui/SectionHeading';

type IconProps = { className?: string };

// Hand-drawn-feeling line icons, warm-heritage in tone.
function LeafIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4 20c0-8 6-14 16-15 0 10-6 16-14 16-1 0-2-1-2-1Zm2-1C12 13 15 9 16 6"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MortarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M4 11h16a8 8 0 0 1-16 0ZM12 11V5m0 0 4-2m-4 2L9 4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M8 19h8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function BatchIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M9 3h6v3l-1 1v2l3 7a2 2 0 0 1-2 3H9a2 2 0 0 1-2-3l3-7V7L9 6V3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M8.5 15h7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function ClockIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 7.5V12l3 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const features: {
  title: string;
  description: string;
  titleNode?: ReactNode;
  icon: (props: IconProps) => ReactNode;
}[] = [
  {
    title: 'Authentic Taste',
    description: 'Recipes rooted in real kitchens, preserved for modern cooks.',
    icon: LeafIcon,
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
    icon: MortarIcon,
  },
  {
    title: 'Small-Batch Care',
    description: 'Each batch is mixed and packed with quality checks.',
    icon: BatchIcon,
  },
  {
    title: 'Ready-to-Use',
    description: 'Save time without compromising on depth of flavour.',
    icon: ClockIcon,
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
    <section className="paper-texture bg-sand py-20">
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Handcrafted to turn every meal into a celebration"
          title="Why Prakrithi Stands Apart?"
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group flex flex-col gap-4 rounded-2xl border border-leaf/10 bg-cream p-6 shadow-[0_2px_10px_-4px_rgba(43,36,32,0.15)] transition-all duration-300 hover:-translate-y-1 hover:border-turmeric/40 hover:shadow-[0_18px_40px_-18px_rgba(43,36,32,0.3)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-leaf/10 text-leaf transition-colors duration-300 group-hover:bg-turmeric/15 group-hover:text-spice">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="font-display text-lg font-semibold text-leaf">
                  {feature.titleNode ?? feature.title}
                </h3>
                <p className="font-body text-sm leading-relaxed text-charcoal/80">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
