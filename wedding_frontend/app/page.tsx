// app/(customer)/page.tsx – Customer Homepage (/  route)
// This is the canonical homepage served at http://localhost:3000/
// Wrapped by app/(customer)/layout.tsx which adds Navbar + Footer

import CategoryGrid from './components/CategoryGrid';
import VendorCard, { Vendor } from './components/VendorCard';
import HeroSearch from './components/HeroSearch';
import Link from 'next/link';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'https://functionwale.onrender.com';

async function getFeaturedVendors(): Promise<Vendor[]> {
         try {
                  const res = await fetch(`${API_BASE}/api/vendors?isPremium=true&limit=6`, {
                           next: { revalidate: 60 },
                  });
                  if (!res.ok) return [];
                  const data = await res.json();
                  return data.vendors ?? [];
         } catch {
                  return [];
         }
}

export default async function CustomerHomePage() {
         const featured = await getFeaturedVendors();

         return (
                  <>
                           {/* ── Hero Section ──────────────────────────────────── */}
                           <section className="relative overflow-hidden min-h-[92vh] flex items-center">
                                    {/* Background Video/Image Placeholders */}
                                    <div className="absolute inset-0 z-0">
                                             <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/90 z-10" />
                                             {/* Abstract Wedding-themed Background */}
                                             <div
                                                      className="w-full h-full bg-cover bg-center animate-pulse-slow"
                                                      style={{
                                                               backgroundImage: `url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=2070&auto=format&fit=crop')`, // Placeholder
                                                               backgroundPosition: 'center 30%'
                                                      }}
                                             />
                                    </div>

                                    {/* Decorative Elements */}
                                    <div className="absolute inset-0 z-0 overflow-hidden">
                                             <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-amber-500/20 blur-[120px]" />
                                             <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-rose-500/10 blur-[100px]" />
                                    </div>

                                    <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 w-full flex flex-col items-center">
                                             {/* Location Badge */}
                                             <div className="glass-dark px-5 py-2 rounded-full flex items-center gap-2 mb-8 animate-float">
                                                      <span className="relative flex h-3 w-3">
                                                               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                                                               <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                                                      </span>
                                                      <span className="text-amber-100/90 text-sm font-medium tracking-wide">
                                                               Serving Ara & Bhojpur, Bihar
                                                      </span>
                                             </div>

                                             {/* Headline */}
                                             <h1 className="text-center font-bold text-white leading-tight mb-6 drop-shadow-2xl">
                                                      <span className="block text-4xl md:text-6xl lg:text-7xl mb-2 font-display">
                                                               Your Dream Wedding
                                                      </span>
                                                      <span className="block text-3xl md:text-5xl lg:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200">
                                                               Starts With Functionwale
                                                      </span>
                                             </h1>

                                             <p className="text-lg md:text-xl text-slate-200/80 max-w-2xl mx-auto text-center mb-12 font-light leading-relaxed">
                                                      Discover & book the finest wedding vendors in Ara & Bhojpur. From grand halls to candid photographers, find everything you need for your special day.
                                             </p>

                                             {/* Search Bar Container */}
                                             <div className="w-full max-w-4xl mx-auto mb-16 relative z-20">
                                                      <HeroSearch />
                                             </div>

                                             {/* Quick Stats Grid */}
                                             <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 w-full max-w-4xl mx-auto">
                                                      {[
                                                               { label: 'Verified Vendors', value: '200+' },
                                                               { label: 'Happy Couples', value: '500+' },
                                                               { label: 'Event Categories', value: '9+' },
                                                               { label: 'Years of Trust', value: '5+' },
                                                      ].map((stat) => (
                                                               <div key={stat.label} className="glass-dark rounded-2xl p-4 text-center hover:bg-slate-800/50 transition-colors">
                                                                        <div className="text-2xl md:text-3xl font-bold text-amber-400 mb-1">{stat.value}</div>
                                                                        <div className="text-xs md:text-sm text-slate-400 uppercase tracking-wider font-medium">{stat.label}</div>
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

                           {/* ── Why Functionwale (Improved) ───────────────────── */}
                           <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
                                    {/* Background Pattern */}
                                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

                                    <div className="max-w-7xl mx-auto px-4 relative z-10">
                                             <div className="text-center mb-16">
                                                      <h2 className="section-title text-white">Why Choose Functionwale?</h2>
                                                      <div className="w-20 h-1 bg-amber-500 mx-auto mt-6 rounded-full"></div>
                                             </div>

                                             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                                                      {[
                                                               {
                                                                        icon: '🤝',
                                                                        title: 'Local & Trusted',
                                                                        desc: 'We verify every vendor personally. All partners are based locally in Ara & Bhojpur for reliable service.'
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
                                                               <div key={item.title} className="glass-dark p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300 border border-slate-700/50">
                                                                        <div className="text-5xl mb-6 filter drop-shadow-lg">{item.icon}</div>
                                                                        <h3 className="text-xl font-bold text-amber-100 mb-4 font-display">{item.title}</h3>
                                                                        <p className="text-slate-400 leading-relaxed font-light">{item.desc}</p>
                                                               </div>
                                                      ))}
                                             </div>
                                    </div>
                           </section>
                  </>
         );
}
