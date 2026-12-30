import { Shield, BadgeCheck, MapPin, CheckCircle, Star } from 'lucide-react';
import { Vendor } from '../VendorCard';
import { formatLocation } from '@/lib/constants';

interface VendorHighlightsProps {
         vendor: Vendor;
}

export default function VendorHighlights({ vendor }: VendorHighlightsProps) {
         const locationStr = formatLocation(
                  vendor.location?.village,
                  vendor.location?.block,
                  vendor.location?.district
         );

         return (
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
                           <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
                                    <Shield size={20} className="mr-2 text-amber-500" />
                                    Vendor Highlights
                           </h2>

                           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {vendor.isVerified && (
                                             <div className="flex items-start gap-3 p-4 rounded-xl border border-blue-50 bg-blue-50/50">
                                                      <BadgeCheck className="text-blue-500 fill-blue-100 shrink-0 mt-0.5" size={20} />
                                                      <div>
                                                               <p className="font-bold text-slate-800 text-sm">UtsavMate Verified</p>
                                                               <p className="text-xs text-slate-500 mt-1">Background checked and trusted vendor</p>
                                                      </div>
                                             </div>
                                    )}

                                    {vendor.isPremium && (
                                             <div className="flex items-start gap-3 p-4 rounded-xl border border-amber-50 bg-amber-50/50">
                                                      <Shield className="text-amber-500 shrink-0 mt-0.5" size={20} />
                                                      <div>
                                                               <p className="font-bold text-slate-800 text-sm">Premium Partner</p>
                                                               <p className="text-xs text-slate-500 mt-1">High-quality service guarantee</p>
                                                      </div>
                                             </div>
                                    )}

                                    <div className="flex items-start gap-3 p-4 rounded-xl border border-slate-50 bg-slate-50/50">
                                             <MapPin className="text-slate-500 shrink-0 mt-0.5" size={20} />
                                             <div>
                                                      <p className="font-bold text-slate-800 text-sm">Main Service Area</p>
                                                      <p className="text-xs text-slate-500 mt-1">{locationStr || 'Bhojpur and nearby districts'}</p>
                                             </div>
                                    </div>

                                    {vendor.reviewCount > 0 ? (
                                             <div className="flex items-start gap-3 p-4 rounded-xl border border-amber-50 bg-amber-50/30">
                                                      <Star className="text-amber-500 fill-amber-500 shrink-0 mt-0.5" size={20} />
                                                      <div>
                                                               <p className="font-bold text-slate-800 text-sm">{vendor.rating.toFixed(1)} / 5 Rating</p>
                                                               <p className="text-xs text-slate-500 mt-1">Based on {vendor.reviewCount} customer reviews</p>
                                                      </div>
                                             </div>
                                    ) : (
                                             <div className="flex items-start gap-3 p-4 rounded-xl border border-slate-50 bg-slate-50/50">
                                                      <CheckCircle className="text-slate-400 shrink-0 mt-0.5" size={20} />
                                                      <div>
                                                               <p className="font-bold text-slate-800 text-sm">New to UtsavMate</p>
                                                               <p className="text-xs text-slate-500 mt-1">Be the first to review this vendor</p>
                                                      </div>
                                             </div>
                                    )}
                           </div>

                           {vendor.servicesProvided && vendor.servicesProvided.length > 0 && (
                                    <div className="mt-8 pt-6 border-t border-slate-100">
                                             <h3 className="font-bold text-slate-800 text-sm mb-4">Services Available:</h3>
                                             <div className="flex flex-wrap gap-2">
                                                      {vendor.servicesProvided.map((service: string, idx: number) => (
                                                               <span key={idx} className="flex items-center text-xs font-medium text-slate-700 bg-slate-100 px-3 py-1.5 rounded-full">
                                                                        <CheckCircle size={12} className="mr-1.5 text-green-500" /> {service}
                                                               </span>
                                                      ))}
                                             </div>
                                    </div>
                           )}
                  </div>
         );
}
