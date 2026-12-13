import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/site-config';
import { recipes } from '@/data/recipes';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    ...siteConfig.nav.map((item) => item.href),
    siteConfig.contactLink.href,
  ];

  return [
    ...staticPaths.map((path) => ({
      url: `${siteConfig.url}${path === '/' ? '' : path}`,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : 0.8,
    })),
    ...recipes.map((recipe) => ({
      url: `${siteConfig.url}/recipes/${recipe.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ];
}
