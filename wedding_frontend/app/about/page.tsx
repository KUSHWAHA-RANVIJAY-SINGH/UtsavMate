import { Users, Award, Heart } from 'lucide-react';
import { Helmet } from 'react-helmet-async';

export default function AboutPage() {
         return (
                  <div className="min-h-screen bg-slate-50 pt-[72px] md:pt-[80px]">
                           <Helmet>
                                    <title>About Us | UtsavMate - Wedding Services in Ara</title>
                                    <meta name="description" content="Learn about UtsavMate's mission to organize the wedding vendor market in Ara and Bhojpur. Meet our founder and see our impact." />
                           </Helmet>
                           {/* Hero Section */}
                           <section className="bg-white border-b border-slate-200">
                                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center">
                                             <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-6 drop-shadow-sm font-display">
                                                      About UtsavMate
                                             </h1>
                                             <p className="text-xl md:text-2xl text-orange-500 font-semibold tracking-wide flex items-center justify-center gap-2">
                                                      Har Utsav Ka Perfect Saathi ✨
                                             </p>
                                    </div>
                           </section>

                           {/* Our Story Section */}
                           <section className="py-16 md:py-24 bg-white">
                                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                                             <div className="flex flex-col md:flex-row gap-12 lg:gap-16 items-center">
                                                      {/* Image Placeholder */}
                                                      <div className="w-full md:w-1/2 order-2 md:order-1 relative rounded-2xl overflow-hidden shadow-xl aspect-video md:aspect-square bg-slate-100 border border-slate-200">
                                                               <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 bg-gradient-to-br from-orange-50/50 to-slate-100">
                                                                        <Heart className="mb-3 text-orange-200" size={48} />
                                                                        <span className="font-semibold px-6 text-center tracking-wider uppercase text-sm">
                                                                                 Wedding Celebration<br />Image Placeholder
                                                                        </span>
                                                               </div>
                                                      </div>

                                                      {/* Mission Text */}
                                                      <div className="w-full md:w-1/2 order-1 md:order-2 space-y-6">
                                                               <div className="inline-block relative">
                                                                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2 relative z-10">
                                                                                 Our Mission
                                                                        </h2>
                                                                        <div className="absolute bottom-1 left-0 right-0 h-3 bg-orange-100 -z-0 rounded-full" />
                                                               </div>

                                                               <div className="space-y-4 text-lg text-slate-600 leading-relaxed font-medium">
                                                                        <p>
                                                                                 To organize the unorganized wedding vendor market in Tier-2 and Tier-3 cities, starting with Ara & Bhojpur.
                                                                        </p>
                                                                        <p>
                                                                                 We make booking tents, banquets, and DJs <span className="text-orange-600 font-bold">transparent, easy, and reliable</span>.
                                                                        </p>
                                                               </div>
                                                      </div>
                                             </div>
                                    </div>
                           </section>

                           {/* Stats Section */}
                           <section className="bg-gradient-to-br from-orange-50 to-orange-100/50 py-20 border-y border-orange-100">
                                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                                             <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center px-4 md:px-0">
                                                      <div className="bg-white p-8 rounded-2xl shadow-sm border border-orange-100 hover:shadow-md transition-shadow">
                                                               <div className="mx-auto w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                                                                        <Users className="text-orange-500" size={28} />
                                                               </div>
                                                               <h3 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">200+</h3>
                                                               <p className="text-slate-600 font-bold uppercase tracking-wider text-sm">Verified Vendors</p>
                                                      </div>

                                                      <div className="bg-white p-8 rounded-2xl shadow-sm border border-orange-100 hover:shadow-md transition-shadow">
                                                               <div className="mx-auto w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                                                                        <Heart className="text-orange-500 fill-orange-500" size={28} />
                                                               </div>
                                                               <h3 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">500+</h3>
                                                               <p className="text-slate-600 font-bold uppercase tracking-wider text-sm">Happy Couples</p>
                                                      </div>

                                                      <div className="bg-white p-8 rounded-2xl shadow-sm border border-orange-100 hover:shadow-md transition-shadow">
                                                               <div className="mx-auto w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mb-6">
                                                                        <Award className="text-orange-500" size={28} />
                                                               </div>
                                                               <h3 className="text-4xl font-extrabold text-slate-900 mb-2 tracking-tight">5+</h3>
                                                               <p className="text-slate-600 font-bold uppercase tracking-wider text-sm">Years of Trust</p>
                                                      </div>
                                             </div>
                                    </div>
                           </section>

                           {/* Founder Note */}
                           <section className="py-24 bg-white">
                                    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                                             <h2 className="text-sm font-bold tracking-widest uppercase text-slate-400 mb-12">Meet the Founder</h2>

                                             <div className="flex flex-col items-center">
                                                      {/* Photo Placeholder */}
                                                      <div className="w-36 h-36 md:w-44 md:h-44 rounded-full bg-slate-100 mb-6 overflow-hidden border-4 border-orange-100 relative shadow-sm">
                                                               <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-300">
                                                                        <Users size={40} className="mb-2 opacity-50" />
                                                                        <span className="font-bold text-xs uppercase tracking-widest">Photo</span>
                                                               </div>
                                                      </div>

                                                      <h3 className="text-3xl font-extrabold text-slate-900 mb-1">Ranvijay Singh</h3>
                                                      <p className="text-orange-500 font-bold uppercase tracking-wider text-sm mb-10">Founder, UtsavMate</p>

                                                      <div className="relative inline-block max-w-2xl">
                                                               <span className="absolute -top-10 -left-8 md:-left-12 text-7xl text-orange-200 font-serif leading-none select-none">&ldquo;</span>
                                                               <blockquote className="text-xl md:text-3xl text-slate-700 font-semibold leading-snug relative z-10 px-4 md:px-0">
                                                                        We built UtsavMate so families can enjoy the celebrations while we handle the connections.
                                                               </blockquote>
                                                               <span className="absolute -bottom-16 -right-8 md:-right-12 text-7xl text-orange-200 font-serif leading-none select-none">&rdquo;</span>
                                                      </div>
                                             </div>
                                    </div>
                           </section>
                  </div>
         );
}
