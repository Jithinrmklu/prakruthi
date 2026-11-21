import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { getProductsByCategory } from '@/data/products';
import type { ProductCategory } from '@/types/product';
import { ProductGrid } from './ProductGrid';

interface CategoryPageTemplateProps {
  category: ProductCategory;
  title: string;
  subtitle: string;
}

export function CategoryPageTemplate({ category, title, subtitle }: CategoryPageTemplateProps) {
  const categoryProducts = getProductsByCategory(category);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs trail={[{ label: 'Home', href: '/' }, { label: title }]} />
      <div className="mt-6">
        <SectionHeading title={title} subtitle={subtitle} />
      </div>
      <div className="mt-8">
        <ProductGrid products={categoryProducts} />
      </div>
    </div>
  );
}
