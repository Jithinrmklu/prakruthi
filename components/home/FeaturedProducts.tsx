import Link from 'next/link';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ProductCard } from '@/components/products/ProductCard';
import { products } from '@/data/products';

const featuredSlugs = ['mango-pickle', 'biriyani-special-pickle', 'chicken-masala', 'dried-mango'];

const featuredProducts = featuredSlugs
  .map((slug) => products.find((product) => product.slug === slug))
  .filter((product): product is NonNullable<typeof product> => Boolean(product));

export function FeaturedProducts() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Our Range"
        title="A Taste of What We Make"
        subtitle="A small selection from our pickles, masalas, and specialty products."
      />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="mt-10">
        <Link
          href="/products"
          className="group inline-flex items-center gap-2 rounded-full border border-spice/30 px-5 py-2.5 font-body text-sm font-semibold text-spice transition-all hover:border-spice hover:bg-spice hover:text-cream"
        >
          View all products
          <span className="transition-transform duration-200 group-hover:translate-x-1">&rarr;</span>
        </Link>
      </div>
    </section>
  );
}
