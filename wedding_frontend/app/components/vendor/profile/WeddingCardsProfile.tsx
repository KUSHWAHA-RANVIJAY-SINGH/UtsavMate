'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, CheckCircle2, QrCode, Monitor, Mail, Phone, Share2, ClipboardList, Zap } from 'lucide-react';
import LightboxGallery from '../../LightboxGallery';
import CustomRequestModal from '../../CustomRequestModal';
import SharePopup from '../../vendor-profile/SharePopup';
import { Vendor } from '../../VendorCard';

interface WeddingCardProfileViewProps {
         vendor: Vendor & {
                  cardTypesOffered?: string[];
                  printedCardsDetails?: {
                           minOrderQuantity: number;
                           pricePer100: number;
                           paperOptions: string[];
                           sizeOptions: string[];
                  };
                  digitalInvitesDetails?: {
                           startingPrice: number;
                           formatsOffered: string[];
                           customDesignAvailable: boolean;
                  };
                  additionalServices?: string[];
                  turnaroundTime?: string;
         };
}

export default function WeddingCardsProfile({ vendor }: WeddingCardProfileViewProps) {
         const [isModalOpen, setIsModalOpen] = useState(false);
         const [isPhoneRevealed, setIsPhoneRevealed] = useState(false);
         const [isShareModalOpen, setIsShareModalOpen] = useState(false);

         useEffect(() => {
                  const revealed = sessionStorage.getItem(`phone_revealed_${vendor._id}`);
                  if (revealed === 'true') {
                           setIsPhoneRevealed(true);
                  }
         }, [vendor._id]);

         const handleRevealPhone = (e: React.MouseEvent) => {
                  e.preventDefault();
                  setIsPhoneRevealed(true);
                  sessionStorage.setItem(`phone_revealed_${vendor._id}`, 'true');
                  window.location.href = `tel:${vendor.phone}`;
         };

         const whatsappNumber = vendor.phone.startsWith('91') ? vendor.phone : `91${vendor.phone}`;
         const whatsappMessage = encodeURIComponent(`Hi ${vendor.businessName}, I saw your card designs on UtsavMate and would like to get a quote!`);
         const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

         return (
                  <div className="min-h-screen bg-slate-50 pb-24">
                           {/* Header Section */}
                           <header className="bg-white border-b border-slate-100 pt-28 pb-12">
                                    <div className="max-w-6xl mx-auto px-4 md:px-8">
                                             <div className="bg-gradient-to-br from-[#FAF9F6] to-slate-50 p-8 rounded-2xl mb-8 border border-[#E8E6E1] relative overflow-hidden">
                                                      <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                                                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                                                               <div className="flex-1">
                                                                        <div className="flex items-center gap-3 mb-4">
                                                                                 <span className="bg-slate-900 text-amber-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-slate-800">
                                                                                          Stationery Artist
                                                                                 </span>
                                                                                 {vendor.isVerified && (
                                                                                          <div className="flex items-center gap-1.5 bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100 shadow-sm">
                                                                                                   <CheckCircle2 size={14} />
                                                                                                   <span className="text-[10px] font-bold uppercase tracking-wider">Verified</span>
                                                                                          </div>
                                                                                 )}
                                                                        </div>
                                                                        <h1 className="text-5xl md:text-6xl font-display font-extrabold text-slate-900 mb-3 tracking-tight">
                                                                                 {vendor.businessName}
                                                                        </h1>
                                                                        <div className="flex items-center text-slate-600 text-lg font-medium">
                                                                                 <MapPin size={18} className="mr-2 text-amber-600" />
                                                                                 {vendor.location?.village ? `${vendor.location.village}, ` : ''}
                                                                                 {vendor.location?.block ? `${vendor.location.block}, ` : ''}
                                                                                 {vendor.location?.district || 'Ara, Bihar'}
                                                                        </div>
                                                               </div>

                                                               <div className="flex flex-wrap gap-3">
                                                                        {(vendor.cardTypesOffered && vendor.cardTypesOffered.length > 0 ? vendor.cardTypesOffered : ['Printed', 'Digital']).map((service) => (
                                                                                 <div key={service} className="flex items-center gap-2 bg-white text-slate-800 px-5 py-3 rounded-xl border border-slate-200 font-bold shadow-sm">
                                                                                          {service === 'Digital' ? <Monitor size={18} className="text-amber-500" /> : <ClipboardList size={18} className="text-amber-500" />}
                                                                                          <span>{service} Cards</span>
                                                                                 </div>
                                                                        ))}
                                                                        {vendor.turnaroundTime && (
                                                                                 <div className="flex items-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-xl border border-slate-800 font-bold shadow-sm">
                                                                                          <Zap size={18} className="text-amber-500" />
                                                                                          <span>Takes {vendor.turnaroundTime}</span>
                                                                                 </div>
                                                                        )}
                                                               </div>
                                                      </div>
                                             </div>
                                    </div>
                           </header>

                           <main className="max-w-6xl mx-auto px-4 md:px-8 py-12">
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                                             {/* Main Content */}
                                             <div className="lg:col-span-2 space-y-12">
                                                      {/* Gallery Section */}
                                                      <section id="gallery">
                                                               <div className="flex items-center justify-between mb-8">
                                                                        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                                                                                 <div className="w-1.5 h-8 bg-amber-500 rounded-full"></div>
                                                                                 Latest Card Designs
                                                                        </h2>
                                                                        <p className="text-slate-400 text-sm font-medium">Click images to zoom</p>
                                                               </div>

                                                               <div className="bg-white rounded-[2rem] shadow-sm border border-slate-100 p-8">
                                                                        {vendor.portfolioImages && vendor.portfolioImages.length > 0 ? (
                                                                                 <LightboxGallery images={vendor.portfolioImages} />
                                                                        ) : (
                                                                                 <div className="py-20 text-center flex flex-col items-center">
                                                                                          <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4 animate-pulse">
                                                                                                   <Zap size={40} />
                                                                                          </div>
                                                                                          <p className="text-slate-400 font-medium italic">
                                                                                                   Vendor is updating their latest designs...
                                                                                          </p>
                                                                                 </div>
                                                                        )}
                                                               </div>
                                                      </section>

                                                      {/* Pricing Summary */}
                                                      <section id="pricing" className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-xl relative overflow-hidden">
                                                               <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>

                                                               <h2 className="text-2xl font-bold mb-8 relative z-10 flex items-center gap-2">
                                                                        <Zap className="text-amber-400" />
                                                                        Specialized Pricing
                                                               </h2>

                                                               <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 relative z-10">
                                                                        {(vendor.cardTypesOffered?.includes('Printed') || vendor.cardTypesOffered?.includes('Both') || !vendor.cardTypesOffered?.length) && (
                                                                                 <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-amber-400/30 transition-colors">
                                                                                          <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-2">Printed Cards</p>
                                                                                          <div className="flex items-baseline gap-1">
                                                                                                   <span className="text-4xl font-bold">₹{(vendor.printedCardsDetails?.pricePer100 || vendor.pricingStartingAt || 500).toLocaleString('en-IN')}</span>
                                                                                                   <span className="text-slate-400">/ 100 pcs</span>
                                                                                          </div>
                                                                                          <p className="text-slate-400 text-xs mt-3">
                                                                                                   {vendor.printedCardsDetails?.minOrderQuantity ? `Min order: ${vendor.printedCardsDetails.minOrderQuantity} pcs` : 'Excludes customization & shipping'}
                                                                                          </p>
                                                                                 </div>
                                                                        )}

                                                                        {(vendor.cardTypesOffered?.includes('Digital') || vendor.cardTypesOffered?.includes('Both') || !vendor.cardTypesOffered?.length) && (
                                                                                 <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-amber-400/30 transition-colors">
                                                                                          <p className="text-amber-400 text-xs font-bold uppercase tracking-widest mb-2">Digital Invitations</p>
                                                                                          <div className="flex items-baseline gap-1">
                                                                                                   <span className="text-4xl font-bold">₹{(vendor.digitalInvitesDetails?.startingPrice || 999).toLocaleString('en-IN')}</span>
                                                                                                   <span className="text-slate-400">Fixed</span>
                                                                                          </div>
                                                                                          <p className="text-slate-400 text-xs mt-3">
                                                                                                   {vendor.digitalInvitesDetails?.customDesignAvailable ? 'Custom graphic design included' : 'High quality MP4/SVG formats'}
                                                                                          </p>
                                                                                 </div>
                                                                        )}
                                                               </div>

                                                               {/* Services & Details */}
                                                               {((vendor.additionalServices && vendor.additionalServices.length > 0) || (vendor.printedCardsDetails?.paperOptions && vendor.printedCardsDetails.paperOptions.length > 0) || (vendor.digitalInvitesDetails?.formatsOffered && vendor.digitalInvitesDetails.formatsOffered.length > 0)) && (
                                                                        <div className="mt-8 pt-8 border-t border-white/10 relative z-10">
                                                                                 <h3 className="text-sm font-bold text-amber-500 uppercase tracking-widest mb-4">Available Add-ons & Details</h3>
                                                                                 <div className="flex flex-wrap gap-2">
                                                                                          {vendor.additionalServices?.map(service => (
                                                                                                   <span key={service} className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-sm text-slate-300">
                                                                                                            {service}
                                                                                                   </span>
                                                                                          ))}
                                                                                          {vendor.printedCardsDetails?.paperOptions?.map(paper => (
                                                                                                   <span key={paper} className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-sm text-slate-300">
                                                                                                            {paper} Paper
                                                                                                   </span>
                                                                                          ))}
                                                                                          {vendor.digitalInvitesDetails?.formatsOffered?.map(format => (
                                                                                                   <span key={format} className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-sm text-slate-300">
                                                                                                            {format} Available
                                                                                                   </span>
                                                                                          ))}
                                                                                 </div>
                                                                        </div>
                                                               )}
                                                      </section>
                                             </div>

                                             {/* Sidebar / Actions */}
                                             <div className="lg:col-span-1">
                                                      <div className="sticky top-28 space-y-6">
                                                               <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
                                                                        <h3 className="text-xl font-bold text-slate-900 mb-6">Contact Artisan</h3>

                                                                        <div className="space-y-4 mb-8">
                                                                                 <a
                                                                                          href={`tel:${vendor.phone}`}
                                                                                          onClick={!isPhoneRevealed ? handleRevealPhone : undefined}
                                                                                          className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-amber-400/50 hover:bg-white transition-all group cursor-pointer"
                                                                                 >
                                                                                          <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform">
                                                                                                   <Phone size={20} />
                                                                                          </div>
                                                                                          <div>
                                                                                                   <p className="text-xs text-slate-400 font-bold uppercase hover:text-amber-500 transition-colors">
                                                                                                            {!isPhoneRevealed ? 'Show Number' : 'Call Directly'}
                                                                                                   </p>
                                                                                                   <p className="text-slate-900 font-bold">
                                                                                                            {isPhoneRevealed ? vendor.phone : `${vendor.phone.slice(0, 5)}XXXXXX`}
                                                                                                   </p>
                                                                                          </div>
                                                                                 </a>

                                                                                 <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                                                                                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                                                                                                   <Mail size={20} />
                                                                                          </div>
                                                                                          <div>
                                                                                                   <p className="text-xs text-slate-400 font-bold uppercase">Response Time</p>
                                                                                                   <p className="text-slate-900 font-bold">Within 24 Hours</p>
                                                                                          </div>
                                                                                 </div>
                                                                        </div>

                                                                        <div className="space-y-3">
                                                                                 <button
                                                                                          onClick={() => setIsModalOpen(true)}
                                                                                          className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                                                                                 >
                                                                                          Request Custom Design
                                                                                 </button>
                                                                                 <a
                                                                                          href={whatsappLink}
                                                                                          target="_blank"
                                                                                          rel="noopener noreferrer"
                                                                                          className="w-full bg-emerald-500 text-white font-bold py-4 rounded-xl hover:bg-emerald-600 transition-colors shadow-md flex items-center justify-center gap-2"
                                                                                 >
                                                                                          WhatsApp Now
                                                                                 </a>
                                                                        </div>
                                                               </div>

                                                               {/* Share Card */}
                                                               <div className="bg-amber-50 rounded-[2rem] p-8 border border-amber-100 text-center">
                                                                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-amber-500 shadow-sm">
                                                                                 <QrCode size={30} />
                                                                        </div>
                                                                        <h4 className="font-bold text-slate-900 mb-2">Share this Artist</h4>
                                                                        <p className="text-slate-500 text-sm mb-6 leading-relaxed">Know someone who&apos;s looking for perfect wedding cards in Ara?</p>
                                                                        <button 
                                                                                 onClick={() => setIsShareModalOpen(true)}
                                                                                 className="w-full bg-white text-slate-900 font-bold py-3 rounded-xl border border-amber-200 hover:bg-amber-100 transition-colors flex items-center justify-center gap-2"
                                                                        >
                                                                                 <Share2 size={18} /> Share Profile
                                                                        </button>
                                                               </div>
                                                      </div>
                                             </div>
                                    </div>
                           </main>

                           <SharePopup
                                    isOpen={isShareModalOpen}
                                    onClose={() => setIsShareModalOpen(false)}
                                    vendorName={vendor.businessName}
                                    vendorDistrict={vendor.location?.district}
                                    vendorPrice={vendor.pricingStartingAt}
                                    slug={vendor.slug}
                                    vendorId={vendor._id}
                           />
                           {/* Render the Custom Modal outside layout bounds */}
                           <CustomRequestModal
                                    isOpen={isModalOpen}
                                    onClose={() => setIsModalOpen(false)}
                                    vendorId={vendor._id}
                                    vendorName={vendor.businessName}
                           />
                  </div>
         );
}
