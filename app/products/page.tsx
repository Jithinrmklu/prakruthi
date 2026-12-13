import type { Metadata } from 'next';
import { CategoryPageTemplate } from '@/components/products/CategoryPageTemplate';

export const metadata: Metadata = {
  title: 'Other Products | Prakrithi Foods',
  description:
    'Discover our specialty range of salted and dried fruits, traditional Kerala favorites with natural flavors and long shelf life.',
  alternates: { canonical: '/products' },
};

export default function ProductsPage() {
  return (
    <CategoryPageTemplate
      category="products"
      title="Other Products"
      subtitle="Specialty range of salted and dried fruits, traditional Kerala favorites"
    />
  );
}
