'use client';

import React from 'react';
import Link from 'next/link';
import { Vendor } from './VendorCard';
import SafeImage from './SafeImage';
import { MapPin, LayoutGrid, Palette, Box, ArrowRight } from 'lucide-react';

type WeddingCardVendorItem = Vendor & {
         pricePer100Cards?: number;
         cardTypesOffered?: string[];
         printedCardsDetails?: {
                  minimumOrderQuantity?: number;
                  printingTimeDays?: number;
         };
};

interface WeddingCardsCategoryViewProps {
         vendors: WeddingCardVendorItem[];
}

export default function WeddingCardsCategoryView({ vendors }: WeddingCardsCategoryViewProps) {
         return (
                  <div className="min-h-screen bg-slate-50">
                           {/* Hero Section */}
                           <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-slate-900 text-white">
                                    <div className="absolute inset-0 z-0">
                                             <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-slate-50 z-10"></div>
                                             <img
                                                      src="https://images.unsplash.com/photo-1607344645866-009c320b63e0?q=80&w=2070&auto=format&fit=crop"
                                                      alt="Wedding Cards Background"
                                                      className="w-full h-full object-cover opacity-60 scale-105 animate-slow-zoom"
                                             />
                                    </div>

                                    <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
                                             <span className="inline-block px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-sm font-bold tracking-widest uppercase mb-6 animate-fade-in-up">
                                                      Premium Stationery
                                             </span>
                                             <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 drop-shadow-xl animate-fade-in-up [animation-delay:200ms]">
                                                      Design Your Perfect <span className="text-amber-400">Wedding Card</span>
                                             </h1>
                                             <p className="text-xl md:text-2xl text-slate-200 mb-10 font-light max-w-2xl mx-auto leading-relaxed animate-fade-in-up [animation-delay:400ms]">
                                                      Printed Cards • Digital Video Invites • Custom Boxes
                                             </p>
                                             <div className="flex flex-wrap justify-center gap-4 animate-fade-in-up [animation-delay:600ms]">
                                                      <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/10">
                                                               <Palette size={18} className="text-amber-400" />
                                                               <span className="text-sm font-medium">Custom Designs</span>
                                                      </div>
                                                      <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/10">
                                                               <LayoutGrid size={18} className="text-amber-400" />
                                                               <span className="text-sm font-medium">Digital Invites</span>
                                                      </div>
                                                      <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/10">
                                                               <Box size={18} className="text-amber-400" />
                                                               <span className="text-sm font-medium">Luxury Box Sets</span>
                                                      </div>
                                             </div>
                                    </div>
                           </section>

                           {/* Vendor Grid Section */}
                           <section className="max-w-7xl mx-auto px-4 py-20 -mt-20 relative z-30">
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                             {vendors.map((vendor, index) => (
                                                      <WeddingCardVendor key={vendor._id} vendor={vendor} index={index} />
                                             ))}
                                    </div>

                                    {vendors.length === 0 && (
                                             <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-slate-100">
                                                      <div className="text-6xl mb-4">💌</div>
                                                      <h3 className="text-2xl font-bold text-slate-800 mb-2">Finding the best card designers...</h3>
                                                      <p className="text-slate-500 mb-8 max-w-md mx-auto">We are currently verifying new vendors in this category. Check back soon for Ara&apos;s top stationery artists!</p>
                                                      <Link href="/vendors" className="btn-gold px-8">Explores All Vendors</Link>
                                             </div>
                                    )}
                           </section>

                           {/* Styled Mobile CTA - This will be part of the layout but we can add a placeholder or simple version here */}
                           <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 md:hidden w-[90%]">
                                    <button
                                             onClick={() => {
                                                      const modal = document.getElementById('lead-form-modal');
                                                      if (modal instanceof HTMLDialogElement) modal.showModal();
                                             }}
                                             className="w-full bg-slate-900 text-amber-400 font-bold py-4 rounded-2xl shadow-2xl border border-slate-700 flex items-center justify-center gap-3 active:scale-95 transition-transform"
                                    >
                                             <Palette size={20} />
                                             Get Custom Design Quote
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

function WeddingCardVendor({ vendor, index }: { vendor: WeddingCardVendorItem; index: number }) {
         // Use pricePer100Cards from schema if available, else fallback
         const price = vendor.pricePer100Cards || vendor.pricingStartingAt || 0;

         return (
                  <div
                           className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 hover:-translate-y-2 animate-fade-in-up"
                           style={{ animationDelay: `${index * 100}ms` }}
                  >
                           <div className="relative h-72 overflow-hidden">
                                    {vendor.portfolioImages?.[0] ? (
                                             <SafeImage
                                                      src={vendor.portfolioImages[0]}
                                                      alt={vendor.businessName}
                                                      fill
                                                      sizes="(max-width: 768px) 100vw, 33vw"
                                                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                                             />
                                    ) : (
                                             <div className="w-full h-full bg-slate-100 flex items-center justify-center text-6xl opacity-50">
                                                      💌
                                             </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                    <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                                             <Link href={`/vendor/${vendor._id}`} className="w-full bg-white text-slate-900 font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-amber-400 transition-colors">
                                                      View Designs <ArrowRight size={18} />
                                             </Link>
                                    </div>
                           </div>

                           <div className="p-8">
                                    <div className="flex justify-between items-start mb-4">
                                             <div>
                                                      <h3 className="text-2xl font-bold text-slate-900 mb-1 group-hover:text-amber-600 transition-colors">
                                                               {vendor.businessName}
                                                      </h3>
                                                      <div className="flex items-center text-slate-500 text-sm">
                                                               <MapPin size={14} className="mr-1 text-amber-500" />
                                                               {vendor.location?.district || 'Ara, Bihar'}
                                                      </div>
                                             </div>
                                             {vendor.isPremium && (
                                                      <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2.5 py-1 rounded-full border border-amber-200 uppercase tracking-wider">
                                                               Premium
                                                      </span>
                                             )}
                                    </div>

                                    <div className="flex items-baseline gap-1 pt-4 border-t border-slate-50">
                                             <span className="text-slate-400 text-sm font-medium">Starting at</span>
                                             <span className="text-2xl font-bold text-slate-900">₹{price.toLocaleString('en-IN')}</span>
                                             <span className="text-slate-400 text-sm">/ 100 cards</span>
                                    </div>
                           </div>
                  </div>
         );
}
