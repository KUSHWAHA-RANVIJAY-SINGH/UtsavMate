// app/(customer)/page.tsx – Customer Homepage (/  route)
// This is the canonical homepage served at http://localhost:3000/
// Wrapped by app/(customer)/layout.tsx which adds Navbar + Footer

import CategoryGrid from './components/CategoryGrid';
import VendorCard, { Vendor } from './components/VendorCard';
import HeroSearch from './components/HeroSearch';
import { siteConfig, hasRealVendorPhoto } from '@/lib/constants';
import Link from 'next/link';
import Image from 'next/image';
import type { Metadata } from 'next';

export async function generateMetadata(): Promise<Metadata> {
         const title = 'Best Wedding Planners, Marriage Halls & Vendors in Ara, Bhojpur | UtsavMate';
         const description =
                  'Find & compare curated Marriage Halls, Decorators, Caterers, Photographers & Wedding Planners in Ara and Bhojpur, Bihar. Check ratings and get free WhatsApp quotes on UtsavMate.';

         return {
                  title: { absolute: title },
                  description,
                  alternates: {
                           canonical: 'https://utsavmate.in/',
                  },
                  openGraph: {
                           type: 'website',
                           locale: 'en_IN',
                           siteName: 'UtsavMate',
                           url: 'https://utsavmate.in',
                           title,
                           description,
                           images: [
                                    {
                                             url: '/images/indian-wedding-hero.jpg',
                                             width: 1200,
                                             height: 630,
                                             alt: 'UtsavMate - Best Wedding Planners & Vendors in Ara, Bhojpur',
                                    },
                           ],
                  },
         };
}

const API_BASE = siteConfig.API_BASE;

async function getHomepageVendorsData(): Promise<{ featured: Vendor[]; activeVendorCount: number }> {
         try {
                  let fetchUrl = API_BASE;
                  if (typeof window === 'undefined' && fetchUrl.includes('localhost')) {
                           fetchUrl = fetchUrl.replace('localhost', '127.0.0.1');
                  }

                  const res = await fetch(`${fetchUrl}/api/vendors?sort=recommended&limit=12`, {
                           next: { revalidate: 60 },
                  });
                  if (!res.ok) return { featured: [], activeVendorCount: 40 };
                  const data = await res.json();
                  const allVendors: Vendor[] = data.vendors ?? [];
                  const activeVendorCount: number = typeof data.total === 'number' && data.total > 0 ? data.total : 40;

                  // Prioritize vendors with real external/Cloudinary photos and high ratings
                  const withRealPhotos = allVendors
                           .filter((v) => hasRealVendorPhoto(v.portfolioImages, v.needsPhotos))
                           .sort((a, b) => {
                                    if (Number(b.isVerified) !== Number(a.isVerified)) return Number(b.isVerified) - Number(a.isVerified);
                                    if (Number(b.isPremium) !== Number(a.isPremium)) return Number(b.isPremium) - Number(a.isPremium);
                                    if ((b.rating || 0) !== (a.rating || 0)) return (b.rating || 0) - (a.rating || 0);
                                    return (b.reviewCount || 0) - (a.reviewCount || 0);
                           });

                  const pool = withRealPhotos.length >= 3 ? withRealPhotos : allVendors;
                  const targetCount = pool.length >= 6 ? 6 : pool.length >= 3 ? 3 : 0;

                  return {
                           featured: targetCount > 0 ? pool.slice(0, targetCount) : [],
                           activeVendorCount,
                  };
         } catch {
                  return { featured: [], activeVendorCount: 40 };
         }
}

export default async function CustomerHomePage() {
         const { featured, activeVendorCount } = await getHomepageVendorsData();

         return (
                  <>
                           {/* ── Hero Section ──────────────────────────────────── */}
                           <section className="relative overflow-hidden min-h-[calc(100vh-76px)] md:min-h-[600px] flex items-center">
                                    {/* Background Image Optimized for LCP */}
                                    <div className="absolute inset-0 z-0 bg-slate-900">
                                             <Image
                                                      src="/images/indian-wedding-hero.jpg"
                                                      alt="Indian Wedding Decoration in Ara Bhojpur"
                                                      fill
                                                      priority
                                                      sizes="100vw"
                                                      className="object-cover object-center opacity-45 mix-blend-overlay"
                                             />
                                             <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-transparent to-slate-900/90" />
                                    </div>

                                    {/* Decorative Elements - Hidden on mobile to improve performance */}
                                    <div className="hidden md:block absolute inset-0 z-0 overflow-hidden pointer-events-none">
                                             <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-amber-500/20 blur-[120px]" />
                                             <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-rose-500/10 blur-[100px]" />
                                    </div>

                                    <div className="relative z-10 max-w-7xl mx-auto px-4 pt-6 pb-7 md:pt-8 md:pb-8 w-full flex flex-col items-center">
                                             {/* Trust Badge Cluster */}
                                             <div className="glass-dark px-3.5 py-1.5 rounded-xl sm:rounded-full flex flex-col sm:flex-row items-center gap-1.5 sm:gap-3.5 mb-4 md:mb-5 text-center border border-white/10">
                                                      <div className="flex items-center gap-2">
                                                               <span className="relative flex h-2.5 w-2.5">
                                                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                                                                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-500"></span>
                                                               </span>
                                                               <span className="text-amber-100/90 text-xs sm:text-sm font-medium tracking-wide">
                                                                        Serving Ara & Bhojpur, Bihar
                                                               </span>
                                                      </div>
                                                      <div className="hidden sm:block w-1 h-1 rounded-full bg-slate-500"></div>
                                                      <div className="flex items-center gap-1.5 text-emerald-400 text-xs sm:text-sm font-semibold tracking-wide">
                                                               <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                                               Curated Local Vendors
                                                      </div>
                                             </div>

                                             {/* Headline */}
                                             <h1 className="text-center font-bold text-white leading-tight mb-1.5 md:mb-2 drop-shadow-2xl px-2">
                                                      <span className="block text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display leading-snug">
                                                               Best Wedding Planners in Ara &amp;
                                                      </span>
                                                      <span className="block text-3xl sm:text-4xl md:text-5xl lg:text-[3.25rem] font-display leading-[1.28] pb-1.5 text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200">
                                                               Bhojpur Wedding Services
                                                      </span>
                                             </h1>

                                             <p className="text-sm sm:text-base md:text-lg text-slate-200/90 max-w-2xl mx-auto text-center mb-4 md:mb-5 font-light leading-relaxed">
                                                      Discover Google-rated Marriage Halls, Caterers, Makeup Artists &amp; Bhojpur wedding services with direct WhatsApp booking. Shaadi ki taiyari, ab hui aasaan!
                                             </p>

                                             {/* Mobile First CTAs */}
                                             <div className="flex flex-col sm:flex-row items-center gap-3 mb-5 md:mb-6 w-full sm:w-auto">
                                                      <Link href="/plan-wedding" className="btn-gold w-full sm:w-auto py-2.5 px-7 text-base min-h-[44px]">Plan Your Wedding &rarr;</Link>
                                                      <a href={`tel:${siteConfig.supportPhone}`} className="btn-outline !text-white w-full sm:w-auto min-h-[44px] px-7 py-2.5 text-base bg-white/5 !border-amber-400/70 !rounded-full hover:bg-amber-400/20 flex items-center justify-center gap-2">
                                                               <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                                               Call Now
                                                      </a>
                                             </div>

                                             {/* Search Bar Container */}
                                             <div className="w-full max-w-4xl mx-auto mb-5 md:mb-6 relative z-20">
                                                      <HeroSearch />
                                             </div>

                                             {/* Quick Stats Grid */}
                                             <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 md:gap-5 w-full max-w-4xl mx-auto">
                                                      {[
                                                               { label: 'Local Vendors', value: `${activeVendorCount}+` },
                                                               { label: 'Serving', value: 'Ara & Bhojpur' },
                                                               { label: 'Free Quotes', value: '100%' },
                                                               { label: 'Direct Booking', value: 'WhatsApp' },
                                                      ].map((stat) => (
                                                               <div key={stat.label} className="glass-dark border border-white/10 rounded-xl md:rounded-2xl py-2.5 px-3 sm:px-4 text-center hover:bg-slate-800/60 transition-colors">
                                                                        <div className="text-base sm:text-lg md:text-xl font-bold text-amber-400 mb-0.5 leading-tight">{stat.value}</div>
                                                                        <div className="text-[10px] md:text-[11px] text-slate-300 uppercase tracking-wider font-medium leading-tight">{stat.label}</div>
                                                               </div>
                                                      ))}
                                             </div>
                                    </div>
                           </section>

                           {/* ── Category Grid ─────────────────────────────────── */}
                           <CategoryGrid />

                           {/* ── Featured Vendors ──────────────────────────────── */}
                           {featured.length > 0 && (
                                    <section className="py-20 bg-gradient-to-b from-white to-slate-50">
                                             <div className="max-w-7xl mx-auto px-4">
                                                      <div className="text-center mb-12">
                                                               <span className="badge-premium mb-4">Top Rated</span>
                                                               <h2 className="section-title">Featured Vendors</h2>
                                                               <p className="section-subtitle">Handpicked professionals known for excellence in Ara & Bhojpur</p>
                                                               <div className="gold-divider" />
                                                      </div>

                                                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                                               {featured.map((v) => <VendorCard key={v._id} vendor={v} />)}
                                                      </div>

                                                      <div className="text-center mt-12">
                                                               <Link href="/vendors" className="btn-outline group relative overflow-hidden">
                                                                        <span className="relative z-10 group-hover:text-amber-600 transition-colors">View All Vendors</span>
                                                               </Link>
                                                      </div>
                                             </div>
                                    </section>
                           )}

                           {/* ── Social Proof / Trust Section ───────────────────── */}
                           <section className="py-16 md:py-24 bg-white relative">
                                    <div className="max-w-7xl mx-auto px-4">
                                             {/* Real Weddings / Trust Display */}
                                             <div className="border border-amber-200/80 bg-gradient-to-br from-amber-50 via-white to-rose-50/50 rounded-3xl p-6 md:p-10 shadow-sm">
                                                      <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                                                               <div className="flex-1">
                                                                        <div className="flex items-center gap-2 mb-4">
                                                                                 <svg className="w-6 h-6 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                                                                 <span className="text-emerald-700 font-bold uppercase tracking-wider text-sm">Local Quality Standard</span>
                                                                        </div>
                                                                        <h3 className="text-2xl md:text-4xl font-bold text-slate-800 mb-4 font-display">Curated Local Vendors</h3>
                                                                        <p className="text-slate-600 leading-relaxed max-w-lg text-sm md:text-base">
                                                                                 Every listing on UtsavMate is local-checked across Ara and Bhojpur using public Google ratings, active phone numbers, and real venue photos. Profiles marked with a blue Verified badge have been directly verified by our team.
                                                                        </p>
                                                                        <div className="mt-6 flex flex-wrap gap-3">
                                                                                 <span className="bg-white border border-slate-200 px-4 py-2 rounded-full text-xs font-semibold text-slate-700 flex items-center gap-2">
                                                                                          <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Google-Rated &amp; Local-Checked
                                                                                 </span>
                                                                                 <span className="bg-white border border-slate-200 px-4 py-2 rounded-full text-xs font-semibold text-slate-700 flex items-center gap-2">
                                                                                          <span className="w-2 h-2 rounded-full bg-blue-500"></span> Direct WhatsApp Booking
                                                                                 </span>
                                                                                 <span className="bg-white border border-slate-200 px-4 py-2 rounded-full text-xs font-semibold text-slate-700 flex items-center gap-2">
                                                                                          <span className="w-2 h-2 rounded-full bg-amber-500"></span> Zero Hidden Commission
                                                                                 </span>
                                                                        </div>
                                                               </div>
                                                               <div className="flex-1 w-full grid grid-cols-2 gap-3 sm:gap-4">
                                                                        <div className="relative h-48 sm:h-60 md:h-64 rounded-2xl overflow-hidden shadow-md border border-amber-200/70 bg-slate-900">
                                                                                 <Image
                                                                                          src="/images/indian-wedding-hero.jpg"
                                                                                          alt="Real Indian Wedding Celebration in Bhojpur"
                                                                                          fill
                                                                                          sizes="(max-width: 768px) 45vw, 280px"
                                                                                          className="object-cover"
                                                                                 />
                                                                                 <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 sm:p-4">
                                                                                          <p className="text-white font-semibold text-xs sm:text-sm drop-shadow">Local Weddings in Bhojpur</p>
                                                                                 </div>
                                                                        </div>
                                                                        <div className="relative h-48 sm:h-60 md:h-64 rounded-2xl overflow-hidden shadow-md border border-amber-200/70 bg-slate-900 sm:translate-y-4">
                                                                                 <Image
                                                                                          src="/images/indian-wedding-2.jpg"
                                                                                          alt="Grand Indian Wedding Mandap Stage"
                                                                                          fill
                                                                                          sizes="(max-width: 768px) 45vw, 280px"
                                                                                          className="object-cover"
                                                                                 />
                                                                                 <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-3 sm:p-4">
                                                                                          <p className="text-amber-100 font-semibold text-xs sm:text-sm drop-shadow">Curated Venue Partners</p>
                                                                                 </div>
                                                                        </div>
                                                               </div>
                                                      </div>
                                             </div>
                                    </div>
                           </section>

                           {/* ── Why UtsavMate (Improved) ───────────────────── */}
                           <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
                                    {/* Background Pattern */}
                                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

                                    <div className="max-w-7xl mx-auto px-4 relative z-10">
                                             <div className="text-center mb-14">
                                                      <span className="inline-block px-3.5 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-widest mb-4">
                                                               The UtsavMate Promise
                                                      </span>
                                                      <h2 className="font-display text-3xl md:text-5xl font-bold !text-white tracking-tight">
                                                               Why Choose <span className="text-amber-400">UtsavMate?</span>
                                                      </h2>
                                                      <p className="text-slate-300 max-w-2xl mx-auto mt-3 text-sm md:text-base">
                                                               Built specifically for families across Ara &amp; Bhojpur to compare and book trustworthy local teams.
                                                      </p>
                                                      <div className="w-20 h-1 bg-amber-500 mx-auto mt-6 rounded-full"></div>
                                             </div>

                                             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 text-center">
                                                      {[
                                                               {
                                                                        icon: '🤝',
                                                                        title: 'Local & Curated',
                                                                        desc: 'Google-rated and locally checked wedding vendors based across Ara & Bhojpur for dependable service.'
                                                               },
                                                               {
                                                                        icon: '💎',
                                                                        title: 'Transparent Pricing',
                                                                        desc: 'No hidden costs. Compare starting prices upfront and chat directly with vendors to get the best deal.'
                                                               },
                                                               {
                                                                        icon: '🚀',
                                                                        title: 'Seamless Booking',
                                                                        desc: 'Find, compare, and connect with your dream team in minutes. Your perfect wedding is just a click away.'
                                                               },
                                                      ].map((item) => (
                                                               <div key={item.title} className="glass-dark p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300 border border-slate-700/60">
                                                                        <div className="text-5xl mb-6 filter drop-shadow-lg">{item.icon}</div>
                                                                        <h3 className="text-xl font-bold text-amber-200 mb-4 font-display">{item.title}</h3>
                                                                        <p className="text-slate-300 leading-relaxed font-light">{item.desc}</p>
                                                               </div>
                                                      ))}
                                             </div>
                                    </div>
                           </section>
                  </>
         );
}
