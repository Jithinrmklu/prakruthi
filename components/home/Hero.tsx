import Image from 'next/image';
import { Button } from '@/components/ui/Button';

export function Hero() {
  return (
    <section className="relative -mt-[72px] flex min-h-screen items-center overflow-hidden bg-leaf-dark">
      <Image
        src="/images/hero/slide-new.jpg"
        alt="A lineup of Prakrithi Foods pickles and masalas styled with fresh ingredients"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center opacity-90"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/80 via-charcoal/40 to-transparent" />
      <div className="relative mx-auto max-w-6xl px-4 pt-28 pb-24 sm:px-6 lg:px-8">
        <div className="max-w-xl">
          <p className="font-body text-sm font-semibold uppercase tracking-wide text-turmeric">
            Pure. Fresh. Flavorful.
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-cream sm:text-5xl">
            Taste. Aroma. Tradition.
          </h1>
          <p className="mt-4 font-body text-base text-cream/90 sm:text-lg">
            Handcrafted pickles and masalas, rooted in Kerala kitchens and made for yours.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/products">Explore Products</Button>
            <Button href="/recipes" variant="secondary">
              See Recipes
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
