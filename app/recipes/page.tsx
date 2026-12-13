import type { Metadata } from 'next';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { RecipeCard } from '@/components/recipes/RecipeCard';
import { recipes } from '@/data/recipes';

export const metadata: Metadata = {
  title: 'Recipes | Prakrithi Foods',
  description:
    'Delicious traditional recipes using Prakrithi Foods spice blends and seasonings. Explore authentic Kerala cooking with our carefully curated collection.',
  alternates: { canonical: '/recipes' },
};

export default function RecipesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs trail={[{ label: 'Home', href: '/' }, { label: 'Recipes' }]} />
      <div className="mt-6">
        <SectionHeading
          title="Recipes"
          subtitle="Delicious traditional recipes using Prakrithi Foods spice blends and seasonings"
        />
      </div>
      <div className="mt-8">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.slug} recipe={recipe} />
          ))}
        </div>
      </div>
    </div>
  );
}
