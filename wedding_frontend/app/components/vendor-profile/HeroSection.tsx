import { MapPin, Star, BadgeCheck, Shield } from 'lucide-react';
import SafeImage from '../SafeImage';
import { Vendor } from '../VendorCard';
import WishlistButton from '../WishlistButton';
import ShareProfileButton from './ShareProfileButton';
import { formatLocation } from '@/lib/constants';

interface HeroSectionProps {
         vendor: Vendor;
         emoji: string;
         gradient: string;
}

export default function HeroSection({ vendor, emoji, gradient }: HeroSectionProps) {
         const locationStr = formatLocation(
                  vendor.location?.village,
                  vendor.location?.block,
                  vendor.location?.district
         );

         return (
                  <div className="relative w-full bg-slate-900 md:rounded-3xl overflow-hidden shadow-sm">
                           {/* Background Image/Gradient */}
                           <div className={`absolute inset-0 bg-gradient-to-br ${gradient}`}>
                                    {vendor.portfolioImages && vendor.portfolioImages.length > 0 ? (
                                             <SafeImage
                                                      src={vendor.portfolioImages[0]}
                                                      alt={vendor.businessName}
                                                      fill
                                                      priority
                                                      sizes="(max-width: 768px) 100vw, 1152px"
                                                      className="object-cover object-center opacity-60 mix-blend-overlay"
                                             />
                                    ) : (
                                             <div className="w-full h-full flex flex-col items-center justify-center bg-[#EAC96A]/10 relative overflow-hidden">
                                                      {/* Decorative SVG Pattern */}
                                                      <div className="absolute inset-0 opacity-10 pointer-events-none">
                                                               <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                                                                        <defs>
                                                                                 <pattern id="weddingPattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                                                                                          <path d="M50 10 L60 40 L90 40 L65 60 L75 90 L50 70 L25 90 L35 60 L10 40 L40 40 Z" fill="currentColor" />
                                                                                 </pattern>
                                                                        </defs>
                                                                        <rect width="100%" height="100%" fill="url(#weddingPattern)" />
                                                               </svg>
                                                      </div>
                                                      <div className="relative z-10 flex flex-col items-center animate-fade-in">
                                                               <span className="text-8xl md:text-9xl mb-4 drop-shadow-xl">{emoji}</span>
                                                               <div className="px-6 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 text-sm font-medium">
                                                                        Premium {vendor.serviceCategory} Service
                                                               </div>
                                                      </div>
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

                                    <div className="absolute top-5 right-5 flex items-center gap-3">
                                             <ShareProfileButton
                                                      vendorName={vendor.businessName}
                                                      vendorDistrict={vendor.location?.district || 'Bhojpur'}
                                                      vendorPrice={vendor.pricingStartingAt}
                                                      slug={vendor.slug}
                                                      vendorId={vendor._id}
                                                      showText={false}
                                                      className="!px-0 !py-0 bg-white/20 backdrop-blur-md border border-white/30 text-white hover:bg-white/30 !rounded-full h-10 w-10 !gap-0"
                                             />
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
                                                               <p className="text-white/80 text-xs md:text-sm uppercase tracking-wider mb-1 font-semibold">
                                                                        {vendor.serviceCategory === 'Marriage Hall / Lawn' && vendor.pricingType === 'Per Plate' ? 'Starts Per Person' : 'Starting Price'}
                                                               </p>
                                                               <div className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
                                                                        ₹{vendor.pricingStartingAt.toLocaleString('en-IN')}
                                                                        {vendor.serviceCategory === 'Marriage Hall / Lawn' && vendor.pricingType && vendor.pricingType !== 'Fixed' && (
                                                                                 <span className="text-[10px] font-bold bg-white text-slate-900 rounded px-1.5 py-0.5 uppercase">
                                                                                          {vendor.pricingType === 'Venue Rent Only' && 'Rent'}
                                                                                          {vendor.pricingType === 'Per Plate' && 'Per Plate'}
                                                                                          {vendor.pricingType === 'Complete Package' && 'Package'}
                                                                                 </span>
                                                                        )}
                                                               </div>
                                                               <p className="text-white/60 text-xs mt-1">Contact for exact quote</p>
                                                      </div>
                                             )}
                                    </div>
                           </div>
                  </div>
         );
}
