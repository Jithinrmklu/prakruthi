import Link from 'next/link';
import type { Recipe } from '@/types/recipe';

interface RecipeCardProps {
  recipe: Recipe;
}

export function RecipeCard({ recipe }: RecipeCardProps) {
  const teaser = recipe.ingredients[0] || `${recipe.steps.length} steps`;

  return (
    <article className="flex flex-col gap-3 rounded-lg bg-sand p-4 shadow-sm">
      <h3 className="font-display text-lg font-semibold text-charcoal">{recipe.title}</h3>
      <p className="font-body text-sm text-charcoal">{teaser}</p>
      <Link
        href={`/recipes/${recipe.slug}`}
        className="inline-block font-body text-sm font-semibold text-spice transition-colors hover:text-spice-dark"
      >
        View Recipe
      </Link>
    </article>
  );
}
