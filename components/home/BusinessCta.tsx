import Link from 'next/link';

export function BusinessCta() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="paper-texture relative overflow-hidden rounded-3xl bg-gradient-to-br from-leaf to-leaf-dark px-6 py-14 text-center shadow-[0_24px_50px_-24px_rgba(34,53,38,0.8)] sm:px-10">
        <div className="relative z-10">
          <p className="mb-3 font-body text-sm font-semibold uppercase tracking-wide text-turmeric">
            For Business
          </p>
          <h2 className="mx-auto max-w-2xl font-display text-2xl font-semibold text-cream sm:text-3xl">
            Looking to Stock Prakrithi Foods?
          </h2>
          <p className="mx-auto mt-3 max-w-xl font-body text-base text-cream/85">
            We partner with distributors and retailers who value quality-assured Indian spices and
            pickles.
          </p>
          <div className="mt-8">
            <Link
              href="/business"
              className="inline-flex items-center gap-2 rounded-full bg-turmeric px-6 py-3 font-body text-sm font-semibold text-charcoal shadow-sm transition-all hover:-translate-y-0.5 hover:bg-cream hover:shadow-md"
            >
              Partner with us
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
