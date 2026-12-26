// app/vendors/page.tsx
import VendorCard, { Vendor } from '../components/VendorCard';
import HeroSearch from '../components/HeroSearch';
import Link from 'next/link';
import { siteConfig } from '@/lib/constants';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? siteConfig.API_BASE;

interface SearchParams {
         category?: string;
         location?: string;
         search?: string;
         sort?: string;
         page?: string;
}

interface ExtendedSearchParams extends SearchParams {
         serviceCategory?: string;
         block?: string;
}

const SORT_OPTIONS = [
         { value: 'recommended', label: 'Recommended' },
         { value: 'rating', label: 'Top Rated' },
         { value: 'price_asc', label: 'Price: Low to High' },
         { value: 'price_desc', label: 'Price: High to Low' },
];

async function getVendors(
         params: ExtendedSearchParams
): Promise<{ vendors: Vendor[]; total: number; page: number; pages: number }> {
         try {
                  const query = new URLSearchParams();
                  const finalCategory = params.category || params.serviceCategory;
                  const finalLocation = params.location || params.block;

                  if (finalCategory) query.set('category', finalCategory);
                  if (finalLocation) query.set('location', finalLocation);
                  if (params.search) query.set('search', params.search);
                  if (params.sort) query.set('sort', params.sort);
                  if (params.page) query.set('page', params.page);
                  query.set('qualityOnly', 'true');
                  query.set('limit', '12');

                  const res = await fetch(`${API_BASE}/api/vendors?${query.toString()}`, {
                           next: { revalidate: 30 },
                  });

                  if (!res.ok) throw new Error('Failed to fetch vendors');
                  return await res.json();
         } catch (error) {
                  console.error('Error fetching vendors:', error);
                  return { vendors: [], total: 0, page: 1, pages: 1 };
         }
}

export async function generateMetadata({
         searchParams,
}: {
         searchParams: Promise<ExtendedSearchParams>;
}): Promise<import('next').Metadata> {
         const resolvedParams = await searchParams;
         const category = resolvedParams.category || resolvedParams.serviceCategory || '';
         const location = resolvedParams.location || resolvedParams.block || '';
         const search = resolvedParams.search || '';

         let title = 'Wedding Vendors in Ara & Bhojpur';
         let description =
                  'Browse the best verified wedding professionals, from marriage halls to caterers and photographers in Ara and Bhojpur, Bihar.';

         if (category && location) {
                  title = `Best ${category} in ${location}, Bihar`;
                  description = `Find trusted ${category} services in ${location}, Ara and Bhojpur. Read reviews, compare prices, and book the top ${category} for your wedding right now.`;
         } else if (category) {
                  title = `Top ${category} Vendors in Ara & Bhojpur`;
                  description = `Looking for the best ${category}? Browse top-rated, manually verified local professionals and book your ${category} wedding service effortlessly.`;
         } else if (location) {
                  title = `Wedding Services & Vendors in ${location}`;
                  description = `Planning a wedding in ${location}? Find marriage halls, caterers, makeup artists, and the finest wedding teams servicing ${location} today.`;
         } else if (search) {
                  title = `Search Results for "${search}"`;
         }

         return {
                  title,
                  description,
                  alternates: {
                           canonical: `/vendors${category ? `?category=${encodeURIComponent(category)}` : ''}`,
                  },
         };
}

export default async function VendorsPage({
         searchParams,
}: {
         searchParams: Promise<ExtendedSearchParams>;
}) {
         const resolvedParams = await searchParams;
         const { vendors, total, page, pages } = await getVendors(resolvedParams);

         const activeCategory = resolvedParams.category || resolvedParams.serviceCategory || '';
         const activeLocation = resolvedParams.location || resolvedParams.block || '';
         const activeSearch = resolvedParams.search || '';
         const activeSort = resolvedParams.sort || 'recommended';

         const buildQuery = (overrides: Record<string, string | undefined>) => {
                  const nextQuery: Record<string, string> = {};
                  if (activeCategory) nextQuery.category = activeCategory;
                  if (activeLocation) nextQuery.location = activeLocation;
                  if (activeSearch) nextQuery.search = activeSearch;
                  if (activeSort && activeSort !== 'recommended') nextQuery.sort = activeSort;
                  Object.entries(overrides).forEach(([k, v]) => {
                           if (v) nextQuery[k] = v;
                           else delete nextQuery[k];
                  });
                  return nextQuery;
         };

         return (
                  <div className="min-h-screen bg-slate-50">
                           {/* Header / Search Section */}
                           <section className="bg-slate-900 pt-16 pb-12 px-4">
                                    <div className="max-w-7xl mx-auto text-center">
                                             <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
                                                      {activeCategory
                                                               ? `Best ${activeCategory} in ${activeLocation || 'Ara & Bhojpur'}`
                                                               : 'Verified Wedding Vendors in Ara & Bhojpur'}
                                             </h1>
                                             <HeroSearch
                                                      key={`${activeSearch}|${activeCategory}|${activeLocation}`}
                                                      initialCategory={activeCategory}
                                                      initialLocation={activeLocation}
                                                      initialSearch={activeSearch}
                                             />
                                    </div>
                           </section>

                           {/* Results Section */}
                           <section className="max-w-7xl mx-auto px-4 py-10">
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
                                             <div className="flex flex-wrap items-center gap-3">
                                                      <p className="text-slate-600 text-sm md:text-base">
                                                               Showing <span className="font-bold text-slate-900">{vendors.length}</span> of{' '}
                                                               <span className="font-bold text-slate-900">{total}</span> verified vendors
                                                      </p>
                                                      {(activeCategory || activeLocation || activeSearch) && (
                                                               <Link
                                                                        href="/vendors"
                                                                        className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full hover:bg-rose-100 transition-colors"
                                                               >
                                                                        Clear Filters ✕
                                                               </Link>
                                                      )}
                                             </div>

                                             {/* Sort Pills */}
                                             <div className="flex flex-wrap items-center gap-2">
                                                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mr-1">
                                                               Sort:
                                                      </span>
                                                      {SORT_OPTIONS.map((opt) => (
                                                               <Link
                                                                        key={opt.value}
                                                                        href={{
                                                                                 pathname: '/vendors',
                                                                                 query: buildQuery({
                                                                                          sort: opt.value === 'recommended' ? undefined : opt.value,
                                                                                          page: '1',
                                                                                 }),
                                                                        }}
                                                                        className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                                                                                 activeSort === opt.value
                                                                                          ? 'bg-slate-900 text-white'
                                                                                          : 'bg-white border border-slate-200 text-slate-600 hover:border-amber-400'
                                                                        }`}
                                                               >
                                                                        {opt.label}
                                                               </Link>
                                                      ))}
                                             </div>
                                    </div>

                                    {vendors.length > 0 ? (
                                             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                                      {vendors.map((vendor) => (
                                                               <VendorCard key={vendor._id} vendor={vendor} />
                                                      ))}
                                             </div>
                                    ) : (
                                             <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300 px-4">
                                                      <div className="text-6xl mb-4">🔍</div>
                                                      <h3 className="text-xl font-bold text-slate-800 mb-2">No vendors found</h3>
                                                      <p className="text-slate-500 mb-6">
                                                               Try adjusting your filters or request free quotes and our team will find a match for you.
                                                      </p>
                                                      <div className="flex flex-wrap justify-center gap-3">
                                                               <Link href="/vendors" className="btn-outline">
                                                                        View All Vendors
                                                               </Link>
                                                               <Link href="/plan-wedding" className="btn-gold">
                                                                        Get Free Quotes
                                                               </Link>
                                                      </div>
                                             </div>
                                    )}

                                    {/* Pagination */}
                                    {pages > 1 && (
                                             <div className="flex justify-center gap-2 mt-12">
                                                      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                                                               <Link
                                                                        key={p}
                                                                        href={{
                                                                                 pathname: '/vendors',
                                                                                 query: buildQuery({ page: p.toString() }),
                                                                        }}
                                                                        className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${
                                                                                 p === page
                                                                                          ? 'bg-amber-500 text-white font-bold'
                                                                                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                                                                        }`}
                                                               >
                                                                        {p}
                                                               </Link>
                                                      ))}
                                             </div>
                                    )}
                           </section>
                  </div>
         );
}
