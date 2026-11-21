import { describe, it, expect } from 'vitest';
import { recipes, getRecipeBySlug } from './recipes';

const PLACEHOLDER_MARKERS = /lorem|todo|tbd|placeholder/i;

describe('recipes data', () => {
  it('has exactly 5 recipes, each with real, non-empty content', () => {
    expect(recipes).toHaveLength(5);
    recipes.forEach((r) => {
      expect(r.ingredients.length).toBeGreaterThan(0);
      expect(r.steps.length).toBeGreaterThan(0);
      expect(r.nutrition.length).toBeGreaterThan(0);
      expect(r.ingredients.join(' ')).not.toMatch(PLACEHOLDER_MARKERS);
      expect(r.steps.join(' ')).not.toMatch(PLACEHOLDER_MARKERS);
    });
  });

  it('getRecipeBySlug finds a known recipe and returns undefined for an unknown one', () => {
    expect(getRecipeBySlug('sambar-masala')?.title).toMatch(/sambar/i);
    expect(getRecipeBySlug('not-a-real-recipe')).toBeUndefined();
  });
});
