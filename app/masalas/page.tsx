import type { Metadata } from 'next';
import { CategoryPageTemplate } from '@/components/products/CategoryPageTemplate';

export const metadata: Metadata = {
  title: 'Masalas | Prakrithi Foods',
  description:
    'Premium Indian spice blends and masalas with authentic Kerala flavors, perfect for traditional cooking.',
  alternates: { canonical: '/masalas' },
};

export default function MasalasPage() {
  return (
    <CategoryPageTemplate
      category="masalas"
      title="Masalas"
      subtitle="Premium Indian spice blends with authentic Kerala flavors for traditional cooking"
    />
  );
}
