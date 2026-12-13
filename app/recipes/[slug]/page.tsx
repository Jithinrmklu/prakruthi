import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { RecipeDetail } from '@/components/recipes/RecipeDetail';
import { recipes, getRecipeBySlug } from '@/data/recipes';

interface RecipePageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return recipes.map((recipe) => ({ slug: recipe.slug }));
}

export async function generateMetadata({ params }: RecipePageProps): Promise<Metadata> {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);

  if (!recipe) {
    return { title: 'Recipe Not Found | Prakrithi Foods' };
  }

  return {
    title: `${recipe.title} | Prakrithi Foods`,
    description: `Learn how to make ${recipe.title} with Prakrithi Foods spice blends. Ingredients, nutrition facts, and step-by-step instructions.`,
    alternates: { canonical: `/recipes/${recipe.slug}` },
  };
}

export default async function RecipePage({ params }: RecipePageProps) {
  const { slug } = await params;
  const recipe = getRecipeBySlug(slug);

  if (!recipe) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        trail={[
          { label: 'Home', href: '/' },
          { label: 'Recipes', href: '/recipes' },
          { label: recipe.title },
        ]}
      />
      <div className="mt-6">
        <RecipeDetail recipe={recipe} />
      </div>
    </div>
  );
}
