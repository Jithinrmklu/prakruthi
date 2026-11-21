import Link from 'next/link';
import type { Recipe } from '@/types/recipe';
import { products } from '@/data/products';

interface RecipeDetailProps {
  recipe: Recipe;
}

export function RecipeDetail({ recipe }: RecipeDetailProps) {
  const relatedProduct = products.find((product) => product.slug === recipe.usedWithProductSlug);

  return (
    <article>
      <h1 className="font-display text-3xl font-semibold text-charcoal">{recipe.title}</h1>

      <section className="mt-8">
        <h2 className="font-display text-xl font-semibold text-charcoal">Ingredients</h2>
        <ul className="mt-3 list-disc space-y-1 pl-5 font-body text-sm text-charcoal">
          {recipe.ingredients.map((ingredient) => (
            <li key={ingredient}>{ingredient}</li>
          ))}
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-xl font-semibold text-charcoal">Nutrition Facts</h2>
        <table className="mt-3 w-full text-left font-body text-sm text-charcoal">
          <tbody>
            {recipe.nutrition.map((fact) => (
              <tr key={fact.label} className="border-b border-sand">
                <th scope="row" className="py-1 pr-4 font-semibold">
                  {fact.label}
                </th>
                <td className="py-1">{fact.value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-xl font-semibold text-charcoal">Steps</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 font-body text-sm text-charcoal">
          {recipe.steps.map((step, index) => (
            <li key={`${recipe.slug}-step-${index}`}>{step}</li>
          ))}
        </ol>
      </section>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href={recipe.sourcePdf}
          className="inline-block rounded-md bg-spice px-4 py-2 font-body text-sm font-semibold text-white transition-colors hover:bg-spice-dark"
        >
          Download PDF
        </a>

        {relatedProduct ? (
          <Link
            href={`/${relatedProduct.category}`}
            className="font-body text-sm font-semibold text-spice transition-colors hover:text-spice-dark"
          >
            View {relatedProduct.name}
          </Link>
        ) : (
          <Link
            href="/masalas"
            className="font-body text-sm font-semibold text-spice transition-colors hover:text-spice-dark"
          >
            View more masalas products
          </Link>
        )}
      </div>
    </article>
  );
}
