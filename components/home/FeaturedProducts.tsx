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
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Our Range"
        title="A Taste of What We Make"
        subtitle="A small selection from our pickles, masalas, and specialty products."
      />
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div className="mt-8">
        <Link href="/products" className="font-body text-sm font-semibold text-spice hover:text-spice-dark">
          View all products &rarr;
        </Link>
      </div>
    </section>
  );
}
