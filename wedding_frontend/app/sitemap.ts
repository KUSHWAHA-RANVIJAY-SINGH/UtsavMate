import { MetadataRoute } from 'next';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://functionwale.onrender.com';

// Fetch dynamic categories to inject into sitemap
async function getCategories() {
         try {
                  const res = await fetch(`${API_BASE}/api/vendors/category-counts`, {
                           next: { revalidate: 3600 }, // revalidate every hour
                  });
                  if (!res.ok) return [];
                  const counts = await res.json();
                  return Object.keys(counts); // returns array of category names
         } catch {
                  return [];
         }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
         const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://utsavmate.in';

         // Base routes
         const routes: MetadataRoute.Sitemap = [
                  {
                           url: baseUrl,
                           lastModified: new Date(),
                           changeFrequency: 'daily',
                           priority: 1,
                  },
                  {
                           url: `${baseUrl}/vendors`,
                           lastModified: new Date(),
                           changeFrequency: 'daily',
                           priority: 0.9,
                  },
                  {
                           url: `${baseUrl}/about`,
                           lastModified: new Date(),
                           changeFrequency: 'monthly',
                           priority: 0.6,
                  },
                  {
                           url: `${baseUrl}/contact`,
                           lastModified: new Date(),
                           changeFrequency: 'monthly',
                           priority: 0.6,
                  }
         ];

         // Dynamic Category Routes
         const categories = await getCategories();

         const categoryRoutes = categories.map((category) => ({
                  url: `${baseUrl}/vendors?serviceCategory=${encodeURIComponent(category)}`,
                  lastModified: new Date(),
                  changeFrequency: 'weekly' as const,
                  priority: 0.8,
         }));

         return [...routes, ...categoryRoutes];
}
