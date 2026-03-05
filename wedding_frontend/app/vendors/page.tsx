// app/vendors/page.tsx
import VendorCard, { Vendor } from '../components/VendorCard';
import HeroSearch from '../components/HeroSearch';
import Link from 'next/link';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'https://functionwale.onrender.com';

interface SearchParams {
         category?: string;
         location?: string;
         search?: string;
         page?: string;
}

// Support older URLs with serviceCategory and block just in case
interface ExtendedSearchParams extends SearchParams {
         serviceCategory?: string;
         block?: string;
}

async function getVendors(params: ExtendedSearchParams): Promise<{ vendors: Vendor[], total: number, page: number, pages: number }> {
         try {
                  const query = new URLSearchParams();
                  const finalCategory = params.category || params.serviceCategory;
                  const finalLocation = params.location || params.block;

                  if (finalCategory) query.set('category', finalCategory);
                  if (finalLocation) query.set('location', finalLocation);
                  if (params.search) query.set('search', params.search);
                  if (params.page) query.set('page', params.page);
                  query.set('limit', '12'); // 12 vendors per page

                  const res = await fetch(`${API_BASE}/api/vendors?${query.toString()}`, {
                           cache: 'no-store', // Always fresh data for search results
                  });

                  if (!res.ok) throw new Error('Failed to fetch vendors');
                  return await res.json();
         } catch (error) {
                  console.error('Error fetching vendors:', error);
                  return { vendors: [], total: 0, page: 1, pages: 1 };
         }
}

export async function generateMetadata({ searchParams }: { searchParams: Promise<ExtendedSearchParams> }): Promise<import('next').Metadata> {
         const resolvedParams = await searchParams;
         const category = resolvedParams.category || resolvedParams.serviceCategory || '';
         const location = resolvedParams.location || resolvedParams.block || '';
         const search = resolvedParams.search || '';

         let title = 'Wedding Vendors in Ara & Bhojpur';
         let description = 'Browse the best verified wedding professionals, from marriage halls to caterers and photographers in Ara and Bhojpur, Bihar.';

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
                  title = `Search Results for "${search}" - UtsavMate`;
         }

         return {
                  title: `${title} | UtsavMate`,
                  description,
                  alternates: {
                           canonical: `/vendors${category ? `?serviceCategory=${encodeURIComponent(category)}` : ''}`,
                  }
         };
}

export default async function VendorsPage({ searchParams }: { searchParams: Promise<ExtendedSearchParams> }) {
         const resolvedParams = await searchParams;
         const { vendors: allVendors, page, pages } = await getVendors(resolvedParams);
         const vendors = allVendors.filter(v => v.description && v.description.length > 20 && (v.portfolioImages?.length || 0) >= 2);
         const total = vendors.length;

         const activeCategory = resolvedParams.category || resolvedParams.serviceCategory;
         const activeLocation = resolvedParams.location || resolvedParams.block;

         return (
                  <div className="min-h-screen bg-slate-50">
                           {/* Header / Search Section */}
                           <section className="bg-slate-900 pt-24 pb-12 px-4">
                                    <div className="max-w-7xl mx-auto text-center">
                                             <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-6">
                                                      Find the Best {activeCategory ? `${activeCategory}s` : 'Wedding Vendors'}
                                                      {activeLocation && <span className="text-amber-400"> in {activeLocation}</span>}
                                             </h1>
                                             <HeroSearch />
                                    </div>
                           </section>

                           {/* Results Section */}
                           <section className="max-w-7xl mx-auto px-4 py-12">
                                    <div className="flex justify-between items-center mb-8">
                                             <p className="text-slate-600">
                                                      Showing <span className="font-bold text-slate-900">{vendors.length}</span> of <span className="font-bold text-slate-900">{total}</span> vendors
                                             </p>
                                             {/* Clear Filters Button */}
                                             {(activeCategory || activeLocation || resolvedParams.search) && (
                                                      <Link href="/vendors" className="text-sm text-red-500 hover:underline">
                                                               Clear Filters ✕
                                                      </Link>
                                             )}
                                    </div>

                                    {vendors.length > 0 ? (
                                             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                                      {vendors.map((vendor) => (
                                                               <VendorCard key={vendor._id} vendor={vendor} />
                                                      ))}
                                             </div>
                                    ) : (
                                             <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-slate-300">
                                                      <div className="text-6xl mb-4">🔍</div>
                                                      <h3 className="text-xl font-bold text-slate-800 mb-2">No vendors found</h3>
                                                      <p className="text-slate-500 mb-6">Try adjusting your filters or search for something else.</p>
                                                      <Link href="/vendors" className="btn-outline">
                                                               View All Vendors
                                                      </Link>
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
                                                                                 query: { ...resolvedParams, page: p.toString() },
                                                                        }}
                                                                        className={`w-10 h-10 flex items-center justify-center rounded-full transition-colors ${p === page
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
