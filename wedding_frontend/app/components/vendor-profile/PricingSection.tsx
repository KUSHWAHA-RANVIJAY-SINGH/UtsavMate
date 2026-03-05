import { Info } from 'lucide-react';
import React from 'react';

interface PricingSectionProps {
         pricingStartingAt: number;
         pricingType?: string;
         category?: string;
         vegPlatePrice?: number;
         nonVegPlatePrice?: number;
}

export default function PricingSection({ pricingStartingAt, pricingType, category, vegPlatePrice = 0, nonVegPlatePrice = 0 }: PricingSectionProps) {
         return (
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                           <div className="p-6 md:p-8">
                                    <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
                                             <span className="bg-amber-100 text-amber-600 p-1.5 rounded-lg mr-3">₹</span>
                                             Pricing & Packages
                                    </h2>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 transform transition-all">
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
                           </div>
                  </div>
         );
}
