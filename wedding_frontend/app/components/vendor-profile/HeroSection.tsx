import { MapPin, Star, BadgeCheck, Shield } from 'lucide-react';
import { Vendor } from '../VendorCard';
import WishlistButton from '../WishlistButton';

interface HeroSectionProps {
         vendor: Vendor;
         emoji: string;
         gradient: string;
}

export default function HeroSection({ vendor, emoji, gradient }: HeroSectionProps) {
         const locationStr = [vendor.location.village, vendor.location.block, vendor.location.district]
                  .filter(Boolean)
                  .join(', ');

         return (
                  <div className="relative w-full bg-slate-900 md:rounded-3xl overflow-hidden shadow-sm">
                           {/* Background Image/Gradient */}
                           <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`}>
                                    {vendor.portfolioImages && vendor.portfolioImages.length > 0 ? (
                                             // eslint-disable-next-line @next/next/no-img-element
                                             <img
                                                      src={vendor.portfolioImages[0]}
                                                      alt={vendor.businessName}
                                                      className="w-full h-full object-cover object-center opacity-50 mix-blend-overlay"
                                             />
                                    ) : (
                                             <div className="w-full h-full flex items-center justify-center opacity-20">
                                                      <span className="text-9xl">{emoji}</span>
                                             </div>
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent"></div>
                           </div>

                           {/* Content */}
                           <div className="relative z-10 px-5 py-8 md:p-10 flex flex-col justify-end min-h-[55vh] md:min-h-[450px]">
                                    {/* Top Badges */}
                                    <div className="absolute top-5 left-5 flex gap-2">
                                             {vendor.isPremium && (
                                                      <span className="shadow-lg backdrop-blur-md bg-white/20 border border-white/30 text-white px-3 py-1 rounded-full text-xs md:text-sm font-bold flex items-center">
                                                               <Shield size={14} className="mr-1 text-amber-300" /> Premium
                                                      </span>
                                             )}
                                    </div>

                                    <div className="absolute top-5 right-5">
                                             <WishlistButton vendorId={vendor._id} size={24} className="shadow-lg backdrop-blur-md hover:scale-105" />
                                    </div>

                                    {/* Main Details */}
                                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pt-12">
                                             <div className="text-white space-y-3 max-w-2xl">
                                                      <span className="inline-block px-3 py-1 rounded-md bg-white/20 backdrop-blur-md border border-white/20 text-xs md:text-sm font-bold text-white shadow-sm">
                                                               {vendor.serviceCategory}
                                                      </span>

                                                      <h1 className="text-3xl md:text-5xl font-display font-bold shadow-sm flex items-center flex-wrap gap-2">
                                                               {vendor.businessName}
                                                               {vendor.isVerified && (
                                                                        <BadgeCheck className="text-blue-400 fill-white drop-shadow-sm flex-shrink-0" size={28} />
                                                               )}
                                                      </h1>

                                                      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-white/90 text-sm md:text-base">
                                                               <span className="flex items-center">
                                                                        <MapPin size={16} className="mr-1 text-amber-400" /> {locationStr || 'Bhojpur, Bihar'}
                                                               </span>
                                                               {vendor.reviewCount > 0 && (
                                                                        <span className="flex items-center">
                                                                                 <Star size={16} className="mr-1 text-amber-400 fill-amber-400" />
                                                                                 {vendor.rating.toFixed(1)} <span className="text-white/70 ml-1">({vendor.reviewCount} reviews)</span>
                                                                        </span>
                                                               )}
                                                      </div>
                                             </div>

                                             {/* Pricing Highlight for Desktop/Hero */}
                                             {vendor.pricingStartingAt > 0 && (
                                                      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 md:p-5 md:min-w-[200px]">
                                                               <p className="text-white/80 text-xs md:text-sm uppercase tracking-wider mb-1 font-semibold">Starting Price</p>
                                                               <div className="text-2xl md:text-3xl font-bold text-white">
                                                                        ₹{vendor.pricingStartingAt.toLocaleString('en-IN')}
                                                               </div>
                                                               <p className="text-white/60 text-xs mt-1">Contact for exact quote</p>
                                                      </div>
                                             )}
                                    </div>
                           </div>
                  </div>
         );
}
