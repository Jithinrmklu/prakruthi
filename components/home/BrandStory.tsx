import { SectionHeading } from '@/components/ui/SectionHeading';

export function BrandStory() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Crafted Flavour. Real Ingredients"
        title="We are Authentic, Pure, and Ready to Cook"
      />
      <div className="mt-6 max-w-3xl space-y-4">
        <p className="font-body text-base text-charcoal">
          At Prakrithi Foods, every spoonful is made to sing — rich, layered masalas and
          slow-cured pickles crafted to lift ordinary meals into memorable ones. Our blends are
          roasted, ground and packed in small batches from whole spices and pure ingredients, so
          the aroma hits first and the flavour follows through with depth and balance. Whether
          it&apos;s a quick curry, a festive biryani or a simple rice-and-pickle plate, these
          ready-to-use mixes are designed to give restaurant-style results with home-kitchen ease.
          Rooted in a decade-plus of kitchen craft and careful sourcing, Prakrithi is both
          heirloom and hand-made: traditional recipes refined with modern quality checks to keep
          every jar consistent and honest.
        </p>
      </div>
    </section>
  );
}
