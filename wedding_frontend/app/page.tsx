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
                                             {/* Trust Badge Cluster */}
                                             <div className="glass-dark px-5 py-3 sm:py-2 rounded-2xl sm:rounded-full flex flex-col sm:flex-row items-center gap-3 sm:gap-4 mb-8 animate-float text-center">
                                                      <div className="flex items-center gap-2">
                                                               <span className="relative flex h-3 w-3">
                                                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                                                                        <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                                                               </span>
                                                               <span className="text-amber-100/90 text-sm font-medium tracking-wide">
                                                                        Serving Ara & Bhojpur, Bihar
                                                               </span>
                                                      </div>
                                                      <div className="hidden sm:block w-1 h-1 rounded-full bg-slate-500"></div>
                                                      <div className="flex items-center gap-1.5 text-emerald-400 text-sm font-semibold tracking-wide">
                                                               <svg fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                                               Manually Verified Local Vendors
                                                      </div>
                                             </div>

                                             {/* Headline */}
                                             <h1 className="text-center font-bold text-white leading-tight mb-6 drop-shadow-2xl">
                                                      <span className="block text-4xl md:text-6xl lg:text-7xl mb-2 font-display">
                                                               Your Dream Wedding
                                                      </span>
                                                      <span className="block text-3xl md:text-5xl lg:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200">
                                                               Starts With UtsavMate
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

                           {/* ── Social Proof / Testimonials ───────────────────── */}
                           <section className="py-20 bg-white">
                                    <div className="max-w-7xl mx-auto px-4">
                                             <div className="text-center mb-16">
                                                      <div className="flex justify-center mb-4">
                                                               {[...Array(5)].map((_, i) => (
                                                                        <svg key={i} className="w-6 h-6 text-amber-500 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                                               ))}
                                                      </div>
                                                      <h2 className="section-title">500+ Happy Families</h2>
                                                      <p className="section-subtitle">Real experiences from our community in Ara & Bhojpur.</p>
                                                      <div className="w-24 h-1 bg-gradient-to-r from-amber-300 to-amber-500 mx-auto mt-6 rounded-full"></div>
                                             </div>
                                             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                                      {[
                                                               { name: "Rahul S.", location: "Ara", feedback: "Found the perfect marriage hall and catering within a day. Saved us so much hassle!" },
                                                               { name: "Priya P.", location: "Bhojpur", feedback: "The makeup artist was highly professional. Being able to compare prices upfront is a lifesaver." },
                                                               { name: "Amit K.", location: "Ara", feedback: "Booked our wedding photographer through UtsavMate. Trustworthy vendors and great support!" }
                                                      ].map(review => (
                                                               <div key={review.name} className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:shadow-lg transition-shadow">
                                                                        <div className="flex items-center gap-1 text-amber-500 mb-4">
                                                                                 {"★★★★★"}
                                                                        </div>
                                                                        <p className="text-slate-600 italic mb-6 leading-relaxed">"{review.feedback}"</p>
                                                                        <div className="flex items-center gap-3">
                                                                                 <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-600 font-bold">{review.name[0]}</div>
                                                                                 <div>
                                                                                          <p className="font-bold text-slate-800">{review.name}</p>
                                                                                          <p className="text-xs text-slate-500">{review.location}</p>
                                                                                 </div>
                                                                        </div>
                                                               </div>
                                                      ))}
                                             </div>
                                    </div>
                           </section>

                           {/* ── Why UtsavMate (Improved) ───────────────────── */}
                           <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
                                    {/* Background Pattern */}
                                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

                                    <div className="max-w-7xl mx-auto px-4 relative z-10">
                                             <div className="text-center mb-16">
                                                      <h2 className="section-title text-white">Why Choose UtsavMate?</h2>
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
