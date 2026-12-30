// app/components/VendorCard.tsx
import Link from 'next/link';
import { MapPin, Star, ArrowRight, BadgeCheck } from 'lucide-react';
import WishlistButton from './WishlistButton';
import { VendorCardImage } from './VendorFallbackCard';
import { formatLocation } from '@/lib/constants';

export interface Vendor {
         _id: string;
         slug?: string;
         businessName: string;
         ownerName: string;
         phone: string;
         serviceCategory: string;
         location: { district: string; block?: string; village?: string };
         pricingStartingAt: number;
         pricingType?: 'Fixed' | 'Venue Rent Only' | 'Per Plate' | 'Complete Package';
         vegPlatePrice?: number;
         nonVegPlatePrice?: number;
         portfolioImages: string[];
         needsPhotos?: boolean;
         description?: string;
         isPremium: boolean;
         isVerified: boolean;
         isClaimed?: boolean;
         rating: number;
         reviewCount: number;
         reviews?: {
                  authorName: string;
                  rating: number;
                  comment: string;
                  createdAt: string;
         }[];
         servicesProvided?: string[];
         vehicleDetails?: {
                  seater?: string;
                  isAc?: string;
                  driverIncluded?: string;
                  decorationIncluded?: string;
         };
         hallDetails?: {
                  capacity?: string;
                  rooms?: string;
                  hasParking?: string;
                  foodPolicy?: string;
         };
         vehiclePricing?: {
                  localPackage: {
                           price: number;
                           hoursIncluded: number;
                           kmIncluded: number;
                           extraKmRate?: number;
                           extraHourRate?: number;
                  };
                  outstation: {
                           perKmRate: number;
                           minKmPerDay: number;
                  };
                  extras: {
                           tollAndParkingExtra: boolean;
                           driverNightChargeExtra: boolean;
                  };
         };
         vehicleType?: string;
         primaryVehicleName?: string;
}

export default function VendorCard({ vendor }: { vendor: Vendor }) {
         const locationStr = formatLocation(
                  vendor.location?.village,
                  vendor.location?.block,
                  vendor.location?.district
         );
         const profileHref = `/vendor/${vendor.slug || vendor._id}`;

         return (
                  <Link href={profileHref} className="card block group h-full flex flex-col hover:border-amber-200/50">
                           {/* Image / Unified Dark-Navy & Gold Fallback */}
                           <div className="relative h-56 bg-[#0F172A] flex items-center justify-center overflow-hidden">
                                    <VendorCardImage
                                             portfolioImages={vendor.portfolioImages}
                                             needsPhotos={vendor.needsPhotos}
                                             alt={vendor.businessName}
                                             category={vendor.serviceCategory}
                                    />

                                    {/* Overlay Gradient */}
                                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent opacity-70"></div>

                                    {vendor.isPremium && (
                                             <span className="badge-premium absolute top-3 left-3 shadow-lg backdrop-blur-md bg-white/20 border border-white/30 text-white px-2 py-0.5 rounded-full text-xs font-bold leading-none">
                                                      ⭐ Premium
                                             </span>
                                    )}

                                    <WishlistButton
                                             vendorId={vendor._id}
                                             className="absolute top-3 right-3 shadow-md"
                                             size={18}
                                    />

                                    <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end text-white">
                                             <span className="text-xs font-bold px-2 py-1 rounded-md bg-white/20 backdrop-blur-md border border-white/20">
                                                      {vendor.serviceCategory}
                                             </span>
                                    </div>
                           </div>

                           {/* Body */}
                           <div className="p-5 flex-1 flex flex-col bg-white">
                                    <div className="mb-1 flex items-center gap-1">
                                             <h3 className="text-lg font-bold text-slate-900 leading-tight group-hover:text-amber-600 transition-colors line-clamp-1 font-display">
                                                      {vendor.businessName}
                                             </h3>
                                             {vendor.isVerified && (
                                                      <BadgeCheck className="text-blue-500 fill-blue-50 flex-shrink-0" size={18} />
                                             )}
                                    </div>

                                    <div className="flex items-center text-slate-500 text-sm mb-4">
                                             <MapPin size={14} className="mr-1 text-amber-500 shrink-0" />
                                             <span className="line-clamp-1">{locationStr || 'Bhojpur'}</span>
                                    </div>

                                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
                                             <div>
                                                      <p className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-0.5">Starting At</p>
                                                      {vendor.serviceCategory === 'Marriage Hall / Lawn' &&
                                                      vendor.pricingType === 'Per Plate' &&
                                                      ((vendor.vegPlatePrice || 0) > 0 || (vendor.nonVegPlatePrice || 0) > 0) ? (
                                                               <div className="flex items-center gap-3">
                                                                        {(vendor.vegPlatePrice || 0) > 0 && (
                                                                                 <div className="flex items-center gap-1">
                                                                                          <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                                                                          <span className="text-sm font-bold text-slate-800">₹{vendor.vegPlatePrice}</span>
                                                                                 </div>
                                                                        )}
                                                                        {(vendor.nonVegPlatePrice || 0) > 0 && (
                                                                                 <div className="flex items-center gap-1">
                                                                                          <span className="w-2 h-2 rounded-full bg-red-600"></span>
                                                                                          <span className="text-sm font-bold text-slate-800">₹{vendor.nonVegPlatePrice}</span>
                                                                                 </div>
                                                                        )}
                                                               </div>
                                                      ) : vendor.pricingStartingAt > 0 ? (
                                                               <p className="text-lg font-bold text-slate-800">
                                                                        ₹{vendor.pricingStartingAt.toLocaleString('en-IN')}
                                                                        {vendor.serviceCategory === 'Marriage Hall / Lawn' && vendor.pricingType && vendor.pricingType !== 'Fixed' && (
                                                                                 <span className="text-[10px] ml-1 font-medium text-amber-600 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-100">
                                                                                          {vendor.pricingType === 'Venue Rent Only' && 'Rent'}
                                                                                          {vendor.pricingType === 'Per Plate' && 'Per Plate'}
                                                                                          {vendor.pricingType === 'Complete Package' && 'Package'}
                                                                                 </span>
                                                                        )}
                                                               </p>
                                                      ) : (
                                                               <p className="text-sm text-slate-400 italic">Ask for Quote</p>
                                                      )}
                                             </div>

                                             <div className="flex flex-col items-end gap-1">
                                                      {vendor.reviewCount > 0 && (
                                                               <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-100">
                                                                        <Star size={12} className="fill-amber-400 text-amber-400 shrink-0" />
                                                                        <span className="text-xs font-bold text-amber-900">
                                                                                 {vendor.rating.toFixed(1)}
                                                                                 <span className="font-normal text-amber-800/80 ml-0.5">({vendor.reviewCount})</span>
                                                                        </span>
                                                               </div>
                                                      )}
                                                      <span className="p-2 rounded-full bg-slate-50 text-slate-400 group-hover:bg-amber-500 group-hover:text-white transition-colors duration-300">
                                                               <ArrowRight size={16} />
                                                      </span>
                                             </div>
                                    </div>
                           </div>
                  </Link>
         );
}
