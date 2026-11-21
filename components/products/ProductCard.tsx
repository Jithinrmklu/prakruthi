import Image from 'next/image';
import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="flex flex-col items-center gap-3 rounded-lg bg-sand p-4 text-center shadow-sm">
      <Image
        src={product.image}
        alt={product.name}
        width={180}
        height={180}
        className="h-auto w-[180px]"
      />
      <h3 className="font-display text-lg font-semibold text-charcoal">{product.name}</h3>
      <p className="font-body text-sm text-charcoal">{product.description}</p>
      <ul className="flex flex-wrap items-center justify-center gap-2">
        {product.sizes.map((size) => (
          <li
            key={size}
            className="rounded-full bg-cream px-3 py-1 font-body text-xs font-semibold text-leaf"
          >
            {size}
          </li>
        ))}
      </ul>
    </article>
  );
}
