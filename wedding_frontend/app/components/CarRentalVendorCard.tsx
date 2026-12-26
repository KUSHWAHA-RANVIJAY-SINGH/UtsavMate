'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, Users, Wind, UserCheck, ArrowRight, BadgeCheck } from 'lucide-react';
import { Vendor } from './VendorCard';
import WishlistButton from './WishlistButton';
import SafeImage from './SafeImage';

interface CarRentalVendorCardProps {
         vendor: Vendor;
}

export default function CarRentalVendorCard({ vendor }: CarRentalVendorCardProps) {
         const locationStr = vendor.location.district || 'Bhojpur';

         // Format price and package info
         const price = vendor.vehiclePricing?.localPackage?.price || vendor.pricingStartingAt || 0;
         const hours = vendor.vehiclePricing?.localPackage?.hoursIncluded || 12;
         const kms = vendor.vehiclePricing?.localPackage?.kmIncluded || 50;

         return (
                  <div className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-slate-100 hover:-translate-y-2 flex flex-col h-full">
                           {/* Image Section */}
                           <div className="relative h-64 overflow-hidden bg-emerald-50">
                                    {vendor.portfolioImages?.[0] ? (
                                             <SafeImage
                                                      src={vendor.portfolioImages[0]}
                                                      alt={vendor.businessName}
                                                      fill
                                                      sizes="(max-width: 768px) 100vw, 33vw"
                                                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                                             />
                                    ) : (
                                             <div className="w-full h-full flex items-center justify-center text-6xl opacity-20 filter grayscale group-hover:grayscale-0 transition-all duration-500">
                                                      🚗
                                             </div>
                                    )}

                                    {/* Badges */}
                                    <div className="absolute top-4 left-4 flex flex-col gap-2">
                                             {vendor.isPremium && (
                                                      <span className="bg-amber-400 text-slate-900 text-[10px] font-bold px-3 py-1 rounded-full shadow-lg uppercase tracking-wider border border-amber-300">
                                                               Premium
                                                      </span>
                                             )}
                                             <span className="bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg uppercase tracking-wider border border-white/10">
                                                      {vendor.serviceCategory}
                                             </span>
                                    </div>

                                    <WishlistButton
                                             vendorId={vendor._id}
                                             className="absolute top-4 right-4 shadow-lg bg-white/20 backdrop-blur-md border border-white/30"
                                             size={18}
                                    />

                                    {/* Hover Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                                             <Link href={`/vendor/${vendor._id}`} className="w-full bg-white text-emerald-900 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                                      Check Availability <ArrowRight size={18} />
                                             </Link>
                                    </div>
                           </div>

                           {/* Content Section */}
                           <div className="p-6 flex-1 flex flex-col">
                                    <div className="mb-4">
                                             <div className="flex items-center gap-1.5 mb-1">
                                                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
                                                               {vendor.businessName}
                                                      </h3>
                                                      {vendor.isVerified && (
                                                               <BadgeCheck className="text-blue-500 flex-shrink-0" size={18} />
                                                      )}
                                             </div>
                                             <div className="flex items-center text-slate-500 text-sm">
                                                      <MapPin size={14} className="mr-1 text-emerald-500" />
                                                      {locationStr}
                                             </div>
                                    </div>

                                    {/* Features Icons */}
                                    <div className="grid grid-cols-3 gap-2 mb-6">
                                             <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 border border-slate-100 group-hover:border-emerald-100 group-hover:bg-emerald-50/50 transition-colors">
                                                      <Users size={16} className="text-emerald-600 mb-1" />
                                                      <span className="text-[10px] font-bold text-slate-600 uppercase tabular-nums">
                                                               {vendor.vehicleDetails?.seater || '4-5'}
                                                      </span>
                                             </div>
                                             <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 border border-slate-100 group-hover:border-emerald-100 group-hover:bg-emerald-50/50 transition-colors">
                                                      <Wind size={16} className="text-emerald-600 mb-1" />
                                                      <span className="text-[10px] font-bold text-slate-600 uppercase">
                                                               {vendor.vehicleDetails?.isAc === 'Non-AC' ? 'No AC' : 'AC'}
                                                      </span>
                                             </div>
                                             <div className="flex flex-col items-center justify-center p-2 rounded-xl bg-slate-50 border border-slate-100 group-hover:border-emerald-100 group-hover:bg-emerald-50/50 transition-colors">
                                                      <UserCheck size={16} className="text-emerald-600 mb-1" />
                                                      <span className="text-[10px] font-bold text-slate-600 uppercase">
                                                               {vendor.vehicleDetails?.driverIncluded === 'No' ? 'Self' : 'Driver'}
                                                      </span>
                                             </div>
                                    </div>

                                    {/* Pricing */}
                                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                                             <div>
                                                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-0.5">Starting At</p>
                                                      <div className="flex items-baseline gap-1">
                                                               <span className="text-2xl font-bold text-slate-900">₹{price.toLocaleString('en-IN')}</span>
                                                               <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                                                                        {hours}hr/{kms}km
                                                               </span>
                                                      </div>
                                             </div>
                                             <Link href={`/vendor/${vendor._id}`} className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 shadow-sm">
                                                      <ArrowRight size={20} />
                                             </Link>
                                    </div>
                           </div>
                  </div>
         );
}
