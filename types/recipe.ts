export interface NutritionFact {
  label: string;
  value: string;
}

export interface Recipe {
  slug: string;
  title: string;
  usedWithProductSlug: string;
  ingredients: string[];
  nutrition: NutritionFact[];
  steps: string[];
  sourcePdf: string;
}
