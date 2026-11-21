export type ProductCategory = 'pickles' | 'masalas' | 'products';

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  image: string;
  sizes: string[];
  description: string;
}
