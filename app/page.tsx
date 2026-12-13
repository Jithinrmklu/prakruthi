import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { BrandStory } from '@/components/home/BrandStory';
import { WhyPrakrithi } from '@/components/home/WhyPrakrithi';
import { FeaturedProducts } from '@/components/home/FeaturedProducts';
import { CertificationStrip } from '@/components/home/CertificationStrip';
import { BusinessCta } from '@/components/home/BusinessCta';

export const metadata: Metadata = {
  title: 'Prakrithi Foods | Authentic Kerala Pickles & Masalas',
  description:
    'Prakrithi Foods crafts authentic, ready-to-use pickles and masalas in small batches from whole spices and pure ingredients — heirloom recipes, hand-made with modern quality checks.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <BrandStory />
      <WhyPrakrithi />
      <FeaturedProducts />
      <CertificationStrip />
      <BusinessCta />
    </div>
  );
}
