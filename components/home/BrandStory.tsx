import { SectionHeading } from '@/components/ui/SectionHeading';

export function BrandStory() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Crafted Flavour. Real Ingredients"
        title="We are Authentic, Pure, and Ready to Cook"
      />
      <div className="mt-8 grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-start">
        <div className="max-w-2xl space-y-5">
          <p className="dropcap font-body text-base leading-relaxed text-charcoal/90">
            At Prakrithi Foods, every spoonful is made to sing — rich, layered masalas and
            slow-cured pickles crafted to lift ordinary meals into memorable ones.
          </p>
          <p className="font-body text-base leading-relaxed text-charcoal/80">
            Our blends are roasted, ground and packed in small batches from whole spices and pure
            ingredients, so the aroma hits first and the flavour follows through with depth and
            balance.
          </p>
          <p className="font-body text-base leading-relaxed text-charcoal/80">
            Whether it&apos;s a quick curry, a festive biryani or a simple rice-and-pickle plate,
            these ready-to-use mixes are designed to give restaurant-style results with
            home-kitchen ease.
          </p>
        </div>

        {/* Heritage highlight — breaks the text wall with a crafted accent block
            and gives the "decade of craft" story visual weight. */}
        <aside className="relative overflow-hidden rounded-2xl bg-leaf p-8 text-cream shadow-[0_18px_40px_-20px_rgba(34,53,38,0.7)]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -top-8 font-display text-[9rem] leading-none text-cream/5"
          >
            &rdquo;
          </span>
          <div className="relative">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-5xl font-semibold text-turmeric">10+</span>
              <span className="font-body text-sm font-semibold uppercase tracking-wide text-cream/70">
                years of craft
              </span>
            </div>
            <p className="mt-5 font-body text-sm leading-relaxed text-cream/90">
              Rooted in a decade-plus of kitchen craft and careful sourcing, Prakrithi is both
              heirloom and hand-made: traditional recipes refined with modern quality checks to
              keep every jar consistent and honest.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
