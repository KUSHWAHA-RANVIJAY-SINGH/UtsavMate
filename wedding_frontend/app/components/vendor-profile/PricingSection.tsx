import { Info, CheckCircle, AlertCircle } from 'lucide-react';
import React from 'react';

interface PricingSectionProps {
         pricingStartingAt: number;
         pricingType?: string;
         category?: string;
         vegPlatePrice?: number;
         nonVegPlatePrice?: number;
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
}

export default function PricingSection({
         pricingStartingAt,
         pricingType,
         category,
         vegPlatePrice = 0,
         nonVegPlatePrice = 0,
         vehiclePricing
}: PricingSectionProps) {
         const isVehicleCategory = category === 'Car & Vehicle Rent';

         return (
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                           <div className="p-6 md:p-8">
                                    <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
                                             <span className="bg-rose-100 text-rose-600 p-1.5 rounded-lg mr-3">₹</span>
                                             Pricing & Packages
                                    </h2>

                                    {isVehicleCategory ? (
                                             <div className="space-y-6">
                                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                               {/* Card 1: Local Wedding Package */}
                                                               <div className="bg-gradient-to-br from-emerald-50/50 to-emerald-100/30 border border-emerald-200 rounded-2xl p-6 relative overflow-hidden group hover:border-emerald-400 transition-all shadow-sm">
                                                                        <div className="absolute top-0 inset-x-0 h-1 bg-emerald-500"></div>
                                                                        <h3 className="text-emerald-800 font-bold text-lg mb-4 flex items-center gap-2">
                                                                                 <div className="w-2.5 h-2.5 rounded-full bg-emerald-500"></div>
                                                                                 Local Wedding Package
                                                                        </h3>

                                                                        <div className="mb-6">
                                                                                 {vehiclePricing?.localPackage?.price ? (
                                                                                          <div className="flex items-baseline gap-1">
                                                                                                   <span className="text-3xl font-black text-slate-900">₹{vehiclePricing.localPackage.price.toLocaleString('en-IN')}</span>
                                                                                                   <span className="text-slate-500 font-medium text-sm">/ Package</span>
                                                                                          </div>
                                                                                 ) : (
                                                                                          <div className="text-2xl font-bold text-slate-700 italic">Contact for Price</div>
                                                                                 )}
                                                                        </div>

                                                                        <ul className="space-y-3 mb-6">
                                                                                 <li className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                                                                                          <CheckCircle size={18} className="text-emerald-500" />
                                                                                          {vehiclePricing?.localPackage?.hoursIncluded || 12} Hours Duty
                                                                                 </li>
                                                                                 <li className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                                                                                          <CheckCircle size={18} className="text-emerald-500" />
                                                                                          {vehiclePricing?.localPackage?.kmIncluded || 50} KM Limit
                                                                                 </li>
                                                                                 <li className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                                                                                          <CheckCircle size={18} className="text-emerald-500" />
                                                                                          Driver Included
                                                                                 </li>
                                                                        </ul>

                                                                        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-emerald-200/50">
                                                                                 <div>
                                                                                          <p className="text-[10px] uppercase font-bold text-emerald-600 mb-0.5">Extra KM</p>
                                                                                          <p className="text-sm font-black text-slate-800">₹{vehiclePricing?.localPackage?.extraKmRate || 18} <span className="text-[10px] text-slate-400 font-medium">/ KM</span></p>
                                                                                 </div>
                                                                                 <div>
                                                                                          <p className="text-[10px] uppercase font-bold text-emerald-600 mb-0.5">Extra Hour</p>
                                                                                          <p className="text-sm font-black text-slate-800">₹{vehiclePricing?.localPackage?.extraHourRate || 300} <span className="text-[10px] text-slate-400 font-medium">/ hr</span></p>
                                                                                 </div>
                                                                        </div>
                                                               </div>

                                                               {/* Card 2: Outstation Duty */}
                                                               <div className="bg-gradient-to-br from-blue-50/50 to-blue-100/30 border border-blue-200 rounded-2xl p-6 relative overflow-hidden group hover:border-blue-400 transition-all shadow-sm">
                                                                        <div className="absolute top-0 inset-x-0 h-1 bg-blue-500"></div>
                                                                        <h3 className="text-blue-800 font-bold text-lg mb-4 flex items-center gap-2">
                                                                                 <div className="w-2.5 h-2.5 rounded-full bg-blue-500"></div>
                                                                                 Outstation Duty
                                                                        </h3>

                                                                        <div className="mb-6">
                                                                                 {vehiclePricing?.outstation?.perKmRate ? (
                                                                                          <div className="flex items-baseline gap-1">
                                                                                                   <span className="text-3xl font-black text-slate-900">₹{vehiclePricing.outstation.perKmRate}</span>
                                                                                                   <span className="text-slate-500 font-medium text-sm">/ KM</span>
                                                                                          </div>
                                                                                 ) : (
                                                                                          <div className="text-2xl font-bold text-slate-700 italic">Contact for Price</div>
                                                                                 )}
                                                                        </div>

                                                                        <ul className="space-y-3 mb-6">
                                                                                 <li className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                                                                                          <CheckCircle size={18} className="text-blue-500" />
                                                                                          Min {vehiclePricing?.outstation?.minKmPerDay || 250} KM billed per day
                                                                                 </li>
                                                                                 <li className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                                                                                          <CheckCircle size={18} className="text-blue-500" />
                                                                                          Driver Included
                                                                                 </li>
                                                                        </ul>

                                                                        <div className="bg-white/60 rounded-xl p-3 border border-blue-100">
                                                                                 <p className="text-[10px] font-bold text-blue-600 uppercase mb-1 flex items-center gap-1">
                                                                                          <Info size={12} /> Example Calculation:
                                                                                 </p>
                                                                                 <p className="text-[11px] text-slate-600 leading-tight font-medium">
                                                                                          Ara → Patna → Ara (120 KM)<br />
                                                                                          <span className="text-slate-900 font-bold">Charged distance = 250 KM</span>
                                                                                 </p>
                                                                        </div>
                                                               </div>
                                                      </div>

                                                      {/* Professional Note Banner */}
                                                      <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-lg relative overflow-hidden">
                                                               <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
                                                               <div className="flex items-start gap-4 relative z-10">
                                                                        <div className="bg-rose-500 p-2 rounded-xl text-white shadow-lg shadow-rose-500/30">
                                                                                 <Info size={20} />
                                                                        </div>
                                                                        <div>
                                                                                 <p className="text-slate-100 text-[13px] font-bold leading-relaxed italic">
                                                                                          {vehiclePricing?.extras?.tollAndParkingExtra !== false && vehiclePricing?.extras?.driverNightChargeExtra !== false
                                                                                                   ? "Fuel (Diesel), Toll Tax, Parking and Driver Night Allowance are extra and payable directly to the driver."
                                                                                                   : vehiclePricing?.extras?.tollAndParkingExtra !== false
                                                                                                            ? "Fuel (Diesel), Toll Tax and Parking charges are extra and payable by the customer."
                                                                                                            : vehiclePricing?.extras?.driverNightChargeExtra !== false
                                                                                                                     ? "Fuel (Diesel) and Driver Night Allowance are extra and payable by the customer."
                                                                                                                     : "Fuel (Diesel) cost will be borne by the customer. No additional charges for toll, parking or driver night halt."
                                                                                          }
                                                                                 </p>
                                                                                 <p className="text-slate-400 text-[10px] mt-2 font-medium flex items-center gap-1">
                                                                                          <AlertCircle size={12} /> Final price may vary depending on route, waiting time and travel hours.
                                                                                 </p>
                                                                        </div>
                                                               </div>
                                                      </div>
                                             </div>
                                    ) : (
                                             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 transform transition-all">
                                                      {/* Starting Price Card */}
                                                      <div className="md:col-span-1 bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200 rounded-2xl p-6 text-center flex flex-col justify-center relative overflow-hidden group hover:border-amber-300 transition-colors">
                                                               <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-400 to-amber-500"></div>
                                                               <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-2">
                                                                        {category === 'Marriage Hall / Lawn' && pricingType === 'Per Plate' ? 'Starts Per person' : 'Basic Starting Price'}
                                                               </p>

                                                               {category === 'Marriage Hall / Lawn' && pricingType === 'Per Plate' ? (
                                                                        <div className="space-y-3">
                                                                                 {vegPlatePrice > 0 && (
                                                                                          <div className="flex items-center justify-center gap-2">
                                                                                                   <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                                                                                                   <span className="text-sm font-bold text-slate-600">Veg Plate:</span>
                                                                                                   <span className="text-xl font-extrabold text-slate-900">₹{vegPlatePrice.toLocaleString('en-IN')}</span>
                                                                                          </div>
                                                                                 )}
                                                                                 {nonVegPlatePrice > 0 && (
                                                                                          <div className="flex items-center justify-center gap-2">
                                                                                                   <span className="w-2.5 h-2.5 rounded-full bg-red-600"></span>
                                                                                                   <span className="text-sm font-bold text-slate-600">Non-Veg:</span>
                                                                                                   <span className="text-xl font-extrabold text-slate-900">₹{nonVegPlatePrice.toLocaleString('en-IN')}</span>
                                                                                          </div>
                                                                                 )}
                                                                        </div>
                                                               ) : pricingStartingAt > 0 ? (
                                                                        <div className="flex flex-col items-center">
                                                                                 <div className="text-4xl font-extrabold text-slate-900">
                                                                                          ₹{pricingStartingAt.toLocaleString('en-IN')}
                                                                                 </div>
                                                                                 {category === 'Marriage Hall / Lawn' && pricingType && pricingType !== 'Fixed' && (
                                                                                          <span className="mt-2 text-xs font-bold bg-rose-50 text-rose-600 border border-rose-200 rounded-full px-3 py-1">
                                                                                                   {pricingType}
                                                                                          </span>
                                                                                 )}
                                                                        </div>
                                                               ) : (
                                                                        <div className="text-2xl font-bold text-slate-700 mb-2 italic">
                                                                                 Quote on Request
                                                                        </div>
                                                               )}
                                                               <p className="text-xs text-slate-400 mt-2">
                                                                        {category === 'Marriage Hall / Lawn' && pricingType === 'Venue Rent Only' && "*Catering not included"}
                                                                        {category === 'Marriage Hall / Lawn' && pricingType === 'Per Plate' && "*Standard plate charges"}
                                                                        {category === 'Marriage Hall / Lawn' && pricingType === 'Complete Package' && "*Includes venue, food & decor"}
                                                                        {(!category || category !== 'Marriage Hall / Lawn' || pricingType === 'Fixed') && "Depends on exact requirements"}
                                                               </p>
                                                      </div>

                                                      {/* Details / Packages representation */}
                                                      <div className="md:col-span-2 flex flex-col justify-center space-y-4">
                                                               <div className="p-4 rounded-xl bg-orange-50/50 border border-orange-100 flex gap-4 items-start transition-colors hover:bg-orange-50">
                                                                        <Info className="text-orange-500 shrink-0 mt-0.5" size={20} />
                                                                        <div>
                                                                                 <h4 className="font-bold text-slate-800 text-sm mb-1">Custom Quotes Available</h4>
                                                                                 <p className="text-xs text-slate-600 leading-relaxed">
                                                                                          Every event is unique. Please contact the vendor directly to discuss your specific requirements, guest count, dates, and locations to get an accurate customized quotation. Packages like Standard and Premium can be tailored to you.
                                                                                 </p>
                                                                        </div>
                                                               </div>

                                                               <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-100 flex gap-4 items-start transition-colors hover:bg-blue-50">
                                                                        <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5 text-xs font-bold">!</div>
                                                                        <div>
                                                                                 <h4 className="font-bold text-slate-800 text-sm mb-1">Booking Advance Policy</h4>
                                                                                 <p className="text-xs text-slate-600 leading-relaxed">
                                                                                          Most vendors require a 20-30% advance payment to conform and lock the booking date. Make sure to clarify cancellation policies directly with the vendor.
                                                                                 </p>
                                                                        </div>
                                                               </div>
                                                      </div>
                                             </div>
                                    )}
                           </div>
                  </div>
         );
}
