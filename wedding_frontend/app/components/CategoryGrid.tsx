// app/components/CategoryGrid.tsx
import Link from 'next/link';
import { CATEGORIES, siteConfig } from '@/lib/constants';

const API_BASE = siteConfig.API_BASE;

async function getCategoryCounts(): Promise<Record<string, number>> {
         try {
                  let fetchUrl = API_BASE;
                  if (typeof window === 'undefined' && fetchUrl.includes('localhost')) {
                           fetchUrl = fetchUrl.replace('localhost', '127.0.0.1');
                  }

                  const res = await fetch(`${fetchUrl}/api/vendors/category-counts`, {
                           next: { revalidate: 60 },
                  });
                  if (!res.ok) return {};
                  return await res.json();
         } catch (error) {
                  console.error('Category counts fetch error:', error);
                  return {};
         }
}

export default async function CategoryGrid() {
         const counts = await getCategoryCounts();
         const hasCounts = Object.values(counts).some((count) => count > 0);
         const activeCategories = hasCounts
                  ? CATEGORIES.filter((cat) => (counts[cat.name] || 0) > 0)
                  : CATEGORIES;
         const comingSoonCategories = hasCounts
                  ? CATEGORIES.filter((cat) => !(counts[cat.name] > 0))
                  : [];

         return (
                  <section className="max-w-7xl mx-auto px-4 py-10 md:py-24 relative">
                           <div className="text-center mb-8 md:mb-12">
                                    <span className="text-amber-600 font-semibold tracking-wider text-[10px] md:text-sm uppercase">Our Services</span>
                                    <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mt-1 md:mt-2">Explore by Category</h2>
                                    <div className="w-16 md:w-24 h-1 bg-gradient-to-r from-amber-300 to-amber-500 mx-auto mt-4 md:mt-6 rounded-full"></div>
                           </div>

                           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-5">
                                    {activeCategories.map((cat) => (
                                             <Link
                                                      key={cat.name}
                                                      href={`/categories/${cat.slug}`}
                                                      className={`group relative overflow-hidden p-4 md:p-7 rounded-xl md:rounded-3xl border ${cat.border} bg-gradient-to-br ${cat.color} transition-all duration-300 hover:shadow-xl hover:-translate-y-1`}
                                             >
                                                      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>

                                                      <div className="relative z-10 flex flex-col items-center gap-1.5 md:gap-3">
                                                               <span className="text-2xl md:text-5xl filter drop-shadow-md transition-transform duration-300 group-hover:scale-110">
                                                                        {cat.emoji}
                                                               </span>
                                                               <span className={`text-xs md:text-base font-bold text-center leading-tight ${cat.iconColor} group-hover:text-amber-900 transition-colors`}>
                                                                        {cat.name}
                                                               </span>
                                                               <span className="text-[10px] md:text-xs font-semibold text-slate-700 bg-white/80 px-2.5 py-0.5 md:px-3 md:py-1 rounded-full whitespace-nowrap shadow-sm group-hover:bg-white transition-colors">
                                                                        {counts[cat.name]} {counts[cat.name] === 1 ? 'Vendor' : 'Vendors'} Available
                                                               </span>
                                                      </div>
                                             </Link>
                                    ))}
                           </div>

                           {/* Compact Coming Soon Strip */}
                           {comingSoonCategories.length > 0 && (
                                    <div className="mt-6 md:mt-8 rounded-2xl bg-slate-100/80 border border-slate-200/80 px-4 py-3.5 md:px-6 md:py-4 flex flex-col sm:flex-row sm:items-center justify-center gap-2.5 sm:gap-3">
                                             <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 shrink-0 text-center">
                                                      Coming Soon:
                                             </span>
                                             <div className="flex flex-wrap items-center justify-center gap-2">
                                                      {comingSoonCategories.map((cat) => (
                                                               <Link
                                                                        key={cat.name}
                                                                        href={`/plan-wedding?service=${encodeURIComponent(cat.name)}`}
                                                                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium text-slate-600 bg-white border border-slate-200 hover:border-amber-300 hover:text-slate-900 transition-colors"
                                                               >
                                                                        <span>{cat.emoji}</span>
                                                                        <span>{cat.name}</span>
                                                               </Link>
                                                      ))}
                                             </div>
                                    </div>
                           )}

                           {/* Mobile Assistance Banner */}
                           <div className="mt-12 md:mt-16 bg-gradient-to-r from-amber-100 to-amber-50 rounded-2xl p-6 md:p-8 border border-amber-200 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm">
                                    <div>
                                             <h3 className="text-xl md:text-2xl font-bold text-slate-800 mb-2">Need Help Choosing?</h3>
                                             <p className="text-slate-600 text-sm md:text-base">Our experts are available in Ara &amp; Bhojpur to help you plan everything.</p>
                                    </div>
                                    <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                                             <a href={siteConfig.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-outline w-full sm:w-auto flex items-center justify-center gap-2 bg-white !border-emerald-500 !text-emerald-700 hover:!bg-emerald-50 min-h-[44px]">
                                                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" /></svg>
                                                      WhatsApp Us
                                             </a>
                                             <a href={`tel:${siteConfig.supportPhone}`} className="btn-gold w-full sm:w-auto flex items-center justify-center gap-2 min-h-[44px]">
                                                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                                      Call Now
                                             </a>
                                    </div>
                           </div>
                  </section>
         );
}
