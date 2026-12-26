import { MetadataRoute } from 'next';
import { CATEGORIES } from '@/lib/constants';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'https://functionwale.onrender.com';

async function getVendorPaths(): Promise<{ id: string; updatedAt?: string }[]> {
         try {
                  const res = await fetch(`${API_BASE}/api/vendors?qualityOnly=true&limit=100`, {
                           next: { revalidate: 3600 },
                  });
                  if (!res.ok) return [];
                  const data = await res.json();
                  return (data.vendors || []).map((v: { _id: string; slug?: string; updatedAt?: string }) => ({
                           id: v.slug || v._id,
                           updatedAt: v.updatedAt,
                  }));
         } catch {
                  return [];
         }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
         const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://utsavmate.in';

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
                           url: `${baseUrl}/categories`,
                           lastModified: new Date(),
                           changeFrequency: 'weekly',
                           priority: 0.85,
                  },
                  {
                           url: `${baseUrl}/plan-wedding`,
                           lastModified: new Date(),
                           changeFrequency: 'monthly',
                           priority: 0.8,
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
                  },
         ];

         const categoryRoutes: MetadataRoute.Sitemap = CATEGORIES.map((cat) => ({
                  url: `${baseUrl}/categories/${cat.slug}`,
                  lastModified: new Date(),
                  changeFrequency: 'weekly',
                  priority: 0.8,
         }));

         const vendors = await getVendorPaths();
         const vendorRoutes: MetadataRoute.Sitemap = vendors.map((v) => ({
                  url: `${baseUrl}/vendor/${v.id}`,
                  lastModified: v.updatedAt ? new Date(v.updatedAt) : new Date(),
                  changeFrequency: 'weekly',
                  priority: 0.75,
         }));

         return [...routes, ...categoryRoutes, ...vendorRoutes];
}
