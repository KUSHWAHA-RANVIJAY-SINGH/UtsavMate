'use client';

import React from 'react';
import Link from 'next/link';
import { Vendor } from './VendorCard';
import SafeImage from './SafeImage';
import { MapPin, ArrowRight, Camera, Award, Zap, Video, Users } from 'lucide-react';

type PhotographyVendor = Vendor & {
         yearsOfExperience?: number;
         servicesOffered?: string[];
         photographyStyle?: string[];
         pricingPackages?: {
                  startingPrice?: number;
         };
};

interface PhotographyCategoryViewProps {
         vendors: PhotographyVendor[];
}

export default function PhotographyCategoryView({ vendors }: PhotographyCategoryViewProps) {
         return (
                  <div className="min-h-screen bg-slate-50">
                           {/* Hero Section */}
                           <section className="relative h-[70vh] flex items-center justify-center overflow-hidden bg-slate-900 text-white">
                                    <div className="absolute inset-0 z-0 overflow-hidden">
                                             <div className="absolute inset-0 bg-gradient-to-b from-slate-900/60 via-slate-900/40 to-slate-50 z-10"></div>
                                             {/* Simulated blurred photography background */}
                                             <div className="w-full h-full bg-[url('/images/indian-wedding-hero.jpg')] bg-cover bg-center animate-slow-zoom scale-110 blur-[2px]"></div>
                                    </div>

                                    <div className="relative z-20 text-center px-4 max-w-5xl mx-auto">
                                             <span className="inline-block px-6 py-2 rounded-full bg-rose-500 text-white text-[10px] font-black tracking-[0.3em] uppercase mb-8 animate-fade-in-up shadow-xl shadow-rose-500/20">
                                                      Top Rated Artists
                                             </span>
                                             <h1 className="text-5xl md:text-8xl font-black mb-6 drop-shadow-2xl animate-fade-in-up [animation-delay:200ms] tracking-tighter leading-none">
                                                      Capture Every <span className="text-rose-500 italic">Emotion</span>
                                             </h1>
                                             <p className="text-xl md:text-3xl text-slate-200 mb-12 font-bold max-w-3xl mx-auto leading-tight animate-fade-in-up [animation-delay:400ms] drop-shadow-lg">
                                                      Premium Wedding Photography & Cinematography Experts in Ara
                                             </p>
                                             <div className="flex flex-wrap justify-center gap-6 animate-fade-in-up [animation-delay:600ms]">
                                                      <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/20 shadow-2xl">
                                                               <Camera size={24} className="text-rose-400" />
                                                               <span className="text-sm font-black uppercase tracking-widest">Candid Experts</span>
                                                      </div>
                                                      <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xl px-6 py-3 rounded-2xl border border-white/20 shadow-2xl">
                                                               <Video size={24} className="text-rose-400" />
                                                               <span className="text-sm font-black uppercase tracking-widest">Cinematography</span>
                                                      </div>
                                             </div>
                                    </div>
                           </section>

                           {/* Vendor Grid Section */}
                           <section className="max-w-7xl mx-auto px-4 py-24 -mt-24 relative z-30">
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                                             {vendors.map((vendor, index) => (
                                                      <PhotographyVendorCard key={vendor._id} vendor={vendor} index={index} />
                                             ))}
                                    </div>

                                    {vendors.length === 0 && (
                                             <div className="text-center py-32 bg-white rounded-[3rem] shadow-2xl border border-slate-100 text-slate-800 relative overflow-hidden group">
                                                      <div className="absolute inset-0 bg-gradient-to-br from-rose-50 to-white opacity-50"></div>
                                                      <div className="relative z-10">
                                                               <div className="w-24 h-24 bg-rose-100 rounded-3xl flex items-center justify-center mx-auto mb-8 text-rose-500 group-hover:rotate-12 transition-transform">
                                                                        <Camera size={48} />
                                                               </div>
                                                               <h3 className="text-4xl font-black mb-4 tracking-tight">Capturing Excellence...</h3>
                                                               <p className="text-slate-500 mb-10 max-w-lg mx-auto font-bold text-lg leading-relaxed">
                                                                        We are currently selecting the finest photographers in Ara. Stay tuned for premium visual storytelling!
                                                               </p>
                                                               <Link href="/vendors" className="bg-slate-900 text-white font-black py-5 px-12 rounded-2xl hover:bg-rose-500 transition-all shadow-xl hover:shadow-rose-500/20 active:scale-95 inline-block uppercase tracking-widest text-sm">
                                                                        Browse Available Categories
                                                               </Link>
                                                      </div>
                                             </div>
                                    )}
                           </section>

                           <style jsx global>{`
                @keyframes slow-zoom {
                    from { transform: scale(1.1); }
                    to { transform: scale(1.2); }
                }
                .animate-slow-zoom {
                    animation: slow-zoom 30s infinite alternate linear;
                }
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
                    opacity: 0;
                }
            `}</style>
                  </div>
         );
}

function PhotographyVendorCard({ vendor, index }: { vendor: PhotographyVendor; index: number }) {
         const startingPrice = vendor.pricingPackages?.startingPrice || vendor.pricingStartingAt || 15000;

         return (
                  <div
                           className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-700 border border-slate-100 hover:-translate-y-3 animate-fade-in-up relative"
                           style={{ animationDelay: `${index * 150}ms` }}
                  >
                           <div className="relative h-72 overflow-hidden bg-slate-100">
                                    {vendor.portfolioImages?.[0] ? (
                                             <SafeImage
                                                      src={vendor.portfolioImages[0]}
                                                      alt={vendor.businessName}
                                                      fill
                                                      sizes="(max-width: 768px) 100vw, 33vw"
                                                      className="object-cover transition-transform duration-1000 group-hover:scale-110"
                                             />
                                    ) : (
                                             <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-200 to-slate-100">
                                                      <Camera size={48} className="text-slate-400 mb-2" />
                                                      <span className="text-xs font-black uppercase tracking-widest text-slate-400">View Portfolio</span>
                                             </div>
                                    )}

                                    {/* Premium Badge */}
                                    <div className="absolute top-6 left-6 z-20">
                                             <span className="bg-slate-900/80 backdrop-blur-md text-white text-[9px] font-black px-4 py-2 rounded-full border border-white/20 shadow-xl uppercase tracking-widest">
                                                      {vendor.isPremium ? 'Platinum Artist' : 'Verified Partner'}
                                             </span>
                                    </div>

                                    {/* Overlay with Gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500"></div>

                                    {/* Bottom Content on Image */}
                                    <div className="absolute bottom-6 left-6 right-6">
                                             <h3 className="text-3xl font-black text-white mb-2 group-hover:text-rose-400 transition-colors tracking-tighter drop-shadow-2xl">
                                                      {vendor.businessName}
                                             </h3>
                                             <div className="flex items-center text-slate-300 text-xs font-black uppercase tracking-widest">
                                                      <MapPin size={14} className="mr-2 text-rose-500" />
                                                      {vendor.location?.district || 'Ara, Bihar'}
                                             </div>
                                    </div>
                           </div>

                           <div className="p-8">
                                    <div className="grid grid-cols-2 gap-6 mb-8 pb-8 border-b border-slate-100">
                                             <div>
                                                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 flex items-center gap-1.5">
                                                               <Award size={14} className="text-rose-500" /> Exp.
                                                      </p>
                                                      <p className="text-slate-900 font-extrabold text-lg">{vendor.yearsOfExperience || 5}+ Years</p>
                                             </div>
                                             <div>
                                                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2">Starts At</p>
                                                      <p className="text-rose-600 font-black text-lg">₹{startingPrice.toLocaleString('en-IN')}</p>
                                             </div>
                                    </div>

                                    <div className="mb-10">
                                             <div className="flex flex-wrap gap-2">
                                                      {(vendor.servicesOffered?.length ? vendor.servicesOffered.slice(0, 3) : ['Wedding', 'Pre-Wedding', 'Cinematography']).map((service: string) => (
                                                               <span key={service} className="px-3 py-1.5 bg-slate-50 text-slate-700 text-[10px] font-black rounded-lg border border-slate-100 uppercase tracking-wider">
                                                                        {service}
                                                               </span>
                                                      ))}
                                             </div>
                                    </div>

                                    <Link
                                             href={`/vendor/${vendor._id}`}
                                             className="w-full bg-slate-900 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3 hover:bg-rose-500 transition-all shadow-xl hover:shadow-rose-500/20 group/btn uppercase tracking-[0.2em] text-xs active:scale-95"
                                    >
                                             View Magic <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-2" />
                                    </Link>
                           </div>
                  </div>
         );
}
