import Image from 'next/image';
import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand bg-cream shadow-[0_2px_10px_-4px_rgba(43,36,32,0.15)] transition-all duration-300 hover:-translate-y-1 hover:border-turmeric/40 hover:shadow-[0_18px_40px_-18px_rgba(43,36,32,0.35)]">
      {/* Unified image stage — a consistent warm panel so every product photo,
          whatever its own background, sits in the same frame. */}
      <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-gradient-to-b from-sand to-cream p-6">
        <Image
          src={product.image}
          alt={product.name}
          width={220}
          height={220}
          className="h-full w-auto max-w-full object-contain drop-shadow-[0_8px_16px_rgba(43,36,32,0.18)] transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-5 text-center">
        <h3 className="font-display text-lg font-semibold text-charcoal">{product.name}</h3>
        <p className="flex-1 font-body text-sm leading-relaxed text-charcoal/80">
          {product.description}
        </p>
        <ul className="mt-1 flex flex-wrap items-center justify-center gap-2">
          {product.sizes.map((size) => (
            <li
              key={size}
              className="rounded-full border border-leaf/15 bg-sand/70 px-3 py-1 font-body text-xs font-semibold tracking-wide text-leaf"
            >
              {size}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
