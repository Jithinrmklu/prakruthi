import type { Metadata } from 'next';
import { CategoryPageTemplate } from '@/components/products/CategoryPageTemplate';

export const metadata: Metadata = {
  title: 'Pickles | Prakrithi Foods',
  description:
    'Explore our collection of authentic Kerala pickles, crafted with traditional recipes and premium ingredients for generations.',
  alternates: { canonical: '/pickles' },
};

export default function PicklesPage() {
  return (
    <CategoryPageTemplate
      category="pickles"
      title="Pickles"
      subtitle="Authentic Kerala pickles crafted with traditional recipes and premium ingredients"
    />
  );
}
