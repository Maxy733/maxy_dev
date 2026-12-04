import type { MetadataRoute } from 'next';
import { articles } from './articles/content';
import { projects, resumePath } from './projects';
import { pageUrls } from './seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    '/',
    resumePath,
    ...projects.map(({ slug }) => `/work/${slug}`),
    ...articles.map(({ slug }) => `/articles/${slug}`),
  ];

  return paths.flatMap((path) => {
    const languages = pageUrls(path);
    if (!languages) return [];
    return [languages.en, languages.th].map((url) => ({ url, alternates: { languages } }));
  });
}
