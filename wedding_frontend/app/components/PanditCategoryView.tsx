'use client';

import React from 'react';
import Link from 'next/link';
import { Vendor } from './VendorCard';
import SafeImage from './SafeImage';
import { MapPin, ArrowRight, HeartHandshake, Award, BookOpen } from 'lucide-react';

type PanditVendor = Vendor & {
         experience?: number;
         rituals?: string[];
         languages?: string[];
         feeStructure?: {
                  startingPrice?: number;
         };
};

interface PanditCategoryViewProps {
         vendors: PanditVendor[];
}

export default function PanditCategoryView({ vendors }: PanditCategoryViewProps) {
         return (
                  <div className="min-h-screen bg-slate-50">
                           {/* Hero Section */}
                           <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-[#FFF5ED] text-slate-900">
                                    <div className="absolute inset-0 z-0 opacity-40">
                                             <div className="absolute inset-0 bg-gradient-to-b from-[#FFF5ED]/50 via-transparent to-slate-50 z-10"></div>
                                             {/* A subtle mandala or warm background image would be nice, using a generic warm gradient for now */}
                                             <div className="w-full h-full bg-orange-100/50 backdrop-blur-3xl animate-slow-zoom"></div>
                                    </div>

                                    <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
                                             <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 border border-orange-200 text-orange-700 text-sm font-bold tracking-widest uppercase mb-6 animate-fade-in-up">
                                                      Verified Purohits
                                             </span>
                                             <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 drop-shadow-sm animate-fade-in-up [animation-delay:200ms] text-slate-900">
                                                      Find the Right <span className="text-orange-600">Pandit Ji</span>
                                             </h1>
                                             <p className="text-xl md:text-2xl text-slate-600 mb-10 font-light max-w-2xl mx-auto leading-relaxed animate-fade-in-up [animation-delay:400ms]">
                                                      Authentic Vedic Pujas • Griha Pravesh • Vivah Sanskar
                                             </p>
                                             <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up [animation-delay:600ms]">
                                                      <div className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-full border border-orange-100 shadow-sm text-slate-700">
                                                               <BookOpen size={18} className="text-orange-500" />
                                                               <span className="text-sm font-bold">Vedic Experts</span>
                                                      </div>
                                                      <div className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-full border border-orange-100 shadow-sm text-slate-700">
                                                               <HeartHandshake size={18} className="text-orange-500" />
                                                               <span className="text-sm font-bold">Trusted Rituals</span>
                                                      </div>
                                             </div>
                                    </div>
                           </section>

                           {/* Vendor Grid Section */}
                           <section className="max-w-7xl mx-auto px-4 py-20 -mt-20 relative z-30">
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                             {vendors.map((vendor: PanditVendor, index: number) => (
                                                      <PanditVendorCard key={vendor._id} vendor={vendor} index={index} />
                                             ))}
                                    </div>

                                    {vendors.length === 0 && (
                                             <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-slate-100 text-slate-800">
                                                      <div className="text-6xl mb-4">🕉️</div>
                                                      <h3 className="text-2xl font-bold mb-2">Connecting with Pandits...</h3>
                                                      <p className="text-slate-500 mb-8 max-w-md mx-auto">We are currently verifying new purohits in this category. Check back soon for the most respected pandits in Ara!</p>
                                                      <Link href="/vendors" className="bg-orange-600 text-white font-bold py-3 px-8 rounded-xl hover:bg-orange-700 transition-colors">
                                                               Explore All Services
                                                      </Link>
                                             </div>
                                    )}
                           </section>

                           {/* Mobile CTA */}
                           <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden w-[90%]">
                                    <button
                                             onClick={() => {
                                                      const modal = document.getElementById('lead-form-modal');
                                                      if (modal instanceof HTMLDialogElement) modal.showModal();
                                             }}
                                             className="w-full bg-slate-900 text-orange-400 font-bold py-4 rounded-2xl shadow-2xl border border-slate-700 flex items-center justify-center gap-3 active:scale-95 transition-transform"
                                    >
                                             <BookOpen size={20} />
                                             Get Puja Recommendations
                                    </button>
                           </div>

                           <style jsx global>{`
                @keyframes slow-zoom {
                    from { transform: scale(1); }
                    to { transform: scale(1.1); }
                }
                .animate-slow-zoom {
                    animation: slow-zoom 20s infinite alternate linear;
                }
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(20px); }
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

function PanditVendorCard({ vendor, index }: { vendor: PanditVendor; index: number }) {
         const dakshina = vendor.feeStructure?.startingPrice || vendor.pricingStartingAt || 501;

         return (
                  <div
                           className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 hover:-translate-y-2 animate-fade-in-up"
                           style={{ animationDelay: `${index * 100}ms` }}
                  >
                           <div className="relative h-60 overflow-hidden bg-orange-50/50">
                                    {vendor.portfolioImages?.[0] ? (
                                             <SafeImage
                                                      src={vendor.portfolioImages[0]}
                                                      alt={vendor.businessName}
                                                      fill
                                                      sizes="(max-width: 768px) 100vw, 33vw"
                                                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                                             />
                                    ) : (
                                             <div className="w-full h-full flex flex-col items-center justify-center relative">
                                                      <div className="absolute inset-0 bg-gradient-to-br from-orange-100 to-amber-50 opacity-50"></div>
                                                      <div className="text-6xl mb-2 relative z-10 opacity-80">📿</div>
                                                      <span className="text-orange-800 font-bold tracking-widest uppercase text-xs">Purohit Profile</span>
                                             </div>
                                    )}

                                    <div className="absolute top-4 right-4 z-10">
                                             {vendor.isPremium && (
                                                      <span className="bg-white/90 backdrop-blur-md text-amber-700 text-[10px] font-bold px-3 py-1.5 rounded-full border border-white shadow-sm uppercase tracking-wider">
                                                               Verified Expert
                                                      </span>
                                             )}
                                    </div>

                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-100 transition-opacity duration-500"></div>

                                    <div className="absolute bottom-4 left-4 right-4 transition-all duration-500">
                                             <div className="flex justify-between items-end">
                                                      <div>
                                                               <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-orange-300 transition-colors drop-shadow-md">
                                                                        {vendor.businessName}
                                                               </h3>
                                                               <div className="flex items-center text-slate-200 text-sm font-medium">
                                                                        <MapPin size={14} className="mr-1 text-orange-400" />
                                                                        {vendor.location?.village ? `${vendor.location.village}, ` : ''}{vendor.location?.district || 'Ara'}
                                                               </div>
                                                      </div>
                                             </div>
                                    </div>
                           </div>

                           <div className="p-6">
                                    <div className="flex gap-4 mb-5 pb-5 border-b border-slate-50">
                                             {vendor.experience && (
                                                      <div className="flex-1">
                                                               <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1">
                                                                        <Award size={12} className="text-orange-500" /> Experience
                                                               </p>
                                                               <p className="text-slate-900 font-bold">{vendor.experience}+ Years</p>
                                                      </div>
                                             )}
                                             <div className="flex-1">
                                                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">
                                                               Dakshina Starts
                                                      </p>
                                                      <p className="text-slate-900 font-bold text-lg">₹{dakshina.toLocaleString('en-IN')}</p>
                                             </div>
                                    </div>

                                    <div className="mb-6 space-y-2">
                                             <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Expertise</p>
                                             <div className="flex flex-wrap gap-2">
                                                      {(vendor.rituals && vendor.rituals.length > 0 ? vendor.rituals.slice(0, 3) : ['Puja', 'Vivah', 'Katha']).map((ritual: string, idx: number) => (
                                                               <span key={idx} className="bg-orange-50 text-orange-700 px-2.5 py-1 rounded-lg text-xs font-bold border border-orange-100">
                                                                        {ritual}
                                                               </span>
                                                      ))}
                                                      {vendor.rituals && vendor.rituals.length > 3 && (
                                                               <span className="text-slate-400 text-xs font-medium py-1">+{vendor.rituals.length - 3} more</span>
                                                      )}
                                             </div>
                                    </div>

                                    <Link href={`/vendor/${vendor._id}`} className="w-full bg-slate-50 text-slate-900 font-bold py-3.5 rounded-xl border border-slate-100 flex items-center justify-center gap-2 hover:bg-orange-50 hover:text-orange-700 hover:border-orange-200 transition-colors group/btn">
                                             View Full Profile <ArrowRight size={18} className="transition-transform group-hover/btn:translate-x-1" />
                                    </Link>
                           </div>
                  </div>
         );
}
