import { Button } from '@/components/ui/Button';

export function BusinessCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-md bg-leaf px-6 py-10 text-center">
        <h2 className="font-display text-2xl font-semibold text-cream sm:text-3xl">
          Looking to Stock Prakrithi Foods?
        </h2>
        <p className="mt-2 font-body text-base text-cream/90">
          We partner with distributors and retailers who value quality-assured Indian spices and
          pickles.
        </p>
        <div className="mt-6">
          <Button href="/business" variant="secondary">
            For Business
          </Button>
        </div>
      </div>
    </section>
  );
}
