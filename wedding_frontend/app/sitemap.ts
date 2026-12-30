import { MetadataRoute } from 'next';
import { CATEGORIES, siteConfig } from '@/lib/constants';

export const dynamic = 'force-dynamic';

function resolveApiBase(): string {
         let base = process.env.NEXT_PUBLIC_API_URL || siteConfig.API_BASE;
         if (base.includes('localhost')) {
                  base = base.replace('localhost', '127.0.0.1');
         }
         return base;
}

interface SitemapVendor {
         _id: string;
         slug?: string;
         updatedAt?: string;
}

async function fetchJsonWithRetry(url: string, attempts = 2): Promise<{ vendors?: SitemapVendor[]; pages?: number } | null> {
         for (let i = 0; i < attempts; i++) {
                  try {
                           const res = await fetch(url, { cache: 'no-store' });
                           if (res.ok) return await res.json();
                  } catch {
                           // retry once on transient cold-start/network failure
                  }
                  if (i < attempts - 1) {
                           await new Promise((r) => setTimeout(r, 800));
                  }
         }
         return null;
}

async function getVendorPaths(): Promise<{ id: string; updatedAt?: string }[]> {
         const apiBase = resolveApiBase();
         const results: { id: string; updatedAt?: string }[] = [];

         let page = 1;
         let totalPages = 1;

         while (page <= totalPages && page <= 10) {
                  const data = await fetchJsonWithRetry(`${apiBase}/api/vendors?page=${page}&limit=100`);
                  if (!data) break;
                  const vendors: SitemapVendor[] = data.vendors || [];
                  totalPages = Number(data.pages) || 1;

                  for (const v of vendors) {
                           results.push({
                                    id: v.slug || v._id,
                                    updatedAt: v.updatedAt,
                           });
                  }
                  page++;
         }

         return results;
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
                           priority: 0.85,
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
                  {
                           url: `${baseUrl}/privacy-policy`,
                           lastModified: new Date(),
                           changeFrequency: 'yearly',
                           priority: 0.3,
                  },
                  {
                           url: `${baseUrl}/terms`,
                           lastModified: new Date(),
                           changeFrequency: 'yearly',
                           priority: 0.3,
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
