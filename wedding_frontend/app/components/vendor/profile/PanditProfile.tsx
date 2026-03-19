'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, CheckCircle2, QrCode, Mail, Phone, Share2, Award, HeartHandshake, Languages, BookOpen, Clock, Zap, MessageSquare } from 'lucide-react';
import LightboxGallery from '../../LightboxGallery';
import { Vendor } from '../../VendorCard';
import SharePopup from '../../vendor-profile/SharePopup';
import PanditLeadModal from './PanditLeadModal';

interface PanditProfileViewProps {
         vendor: Vendor & {
                  experience?: number;
                  languages?: string[];
                  rituals?: string[];
                  vedShakha?: string;
                  availability?: string;
                  serviceArea?: string[];
                  travelCharges?: string;
                  samagriArrangement?: string;
                  feeStructure?: {
                           startingPrice?: number;
                           weddingPujaRange?: string;
                           grihaPraveshRange?: string;
                           otherRituals?: string;
                  };
                  certifications?: string;
         };
}

export default function PanditProfile({ vendor }: PanditProfileViewProps) {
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
                  setIsModalOpen(true);
         };

         const whatsappNumber = vendor.phone.startsWith('91') ? vendor.phone : `91${vendor.phone}`;
         const whatsappMessage = encodeURIComponent(`Pranam ${vendor.businessName}, I saw your profile on UtsavMate and would like to discuss a puja/ritual!`);
         const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

         return (
                  <div className="min-h-screen bg-slate-50 pb-24">
                           {/* Header Section */}
                           <header className="bg-white border-b border-slate-100 pt-28 pb-12">
                                    <div className="max-w-6xl mx-auto px-4 md:px-8">
                                             <div className="bg-gradient-to-br from-[#FFF5ED] to-white p-8 rounded-2xl mb-8 border border-orange-100 relative overflow-hidden">
                                                      <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                                                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                                                               <div className="flex-1">
                                                                        <div className="flex items-center gap-3 mb-4">
                                                                                 <span className="bg-orange-100 text-orange-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-orange-200">
                                                                                          Pandit & Purohit
                                                                                 </span>
                                                                                 {vendor.isVerified && (
                                                                                          <div className="flex items-center gap-1.5 bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100 shadow-sm">
                                                                                                   <CheckCircle2 size={14} />
                                                                                                   <span className="text-[10px] font-bold uppercase tracking-wider">Verified</span>
                                                                                          </div>
                                                                                 )}
                                                                        </div>
                                                                        <h1 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 mb-3 tracking-tight">
                                                                                 {vendor.businessName}
                                                                        </h1>
                                                                        <div className="flex flex-col sm:flex-row sm:items-center text-slate-600 text-[15px] font-medium gap-3 sm:gap-6">
                                                                                 <span className="flex items-center">
                                                                                          <MapPin size={18} className="mr-2 text-orange-600" />
                                                                                          {vendor.location?.village ? `${vendor.location.village}, ` : ''}
                                                                                          {vendor.location?.block ? `${vendor.location.block}, ` : ''}
                                                                                          {vendor.location?.district || 'Ara, Bihar'}
                                                                                 </span>
                                                                                 {vendor.experience ? (
                                                                                          <span className="flex items-center text-orange-700 font-bold bg-orange-50 px-2.5 py-1 rounded-lg">
                                                                                                   <Award size={16} className="mr-1.5" />
                                                                                                   {vendor.experience}+ Years Experience
                                                                                          </span>
                                                                                 ) : null}
                                                                        </div>
                                                               </div>

                                                               <div className="flex flex-wrap gap-3">
                                                                        {vendor.availability && (
                                                                                 <div className="flex items-center gap-2 bg-white text-slate-800 px-5 py-3 rounded-xl border border-slate-200 font-bold shadow-sm">
                                                                                          <Clock size={18} className="text-orange-500" />
                                                                                          <span>{vendor.availability}</span>
                                                                                 </div>
                                                                        )}
                                                                        {vendor.vedShakha && vendor.vedShakha !== 'None' && (
                                                                                 <div className="flex items-center gap-2 bg-slate-900 text-white px-5 py-3 rounded-xl border border-slate-800 font-bold shadow-sm">
                                                                                          <BookOpen size={18} className="text-orange-400" />
                                                                                          <span>{vendor.vedShakha}</span>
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
                                                      {/* Summary & About */}
                                                      <section>
                                                               <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                                                                        <div className="w-1.5 h-8 bg-orange-500 rounded-full"></div>
                                                                        About the Pandit
                                                               </h3>
                                                               <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm text-slate-600 leading-relaxed text-lg">
                                                                        {vendor.description ? (
                                                                                 <p>{vendor.description}</p>
                                                                        ) : (
                                                                                 <p className="italic text-slate-400">Experienced purohit providing authentic vedic rituals and puja services for all auspicious occasions.</p>
                                                                        )}

                                                                        {vendor.certifications && (
                                                                                 <div className="mt-6 p-4 bg-orange-50 rounded-xl border border-orange-100 flex gap-3 text-orange-800 font-medium">
                                                                                          <Award size={24} className="text-orange-600 flex-shrink-0" />
                                                                                          <span><strong>Certifications/Education:</strong> {vendor.certifications}</span>
                                                                                 </div>
                                                                        )}
                                                               </div>
                                                      </section>

                                                      {/* Specializations & Rituals */}
                                                      <section>
                                                               <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                                                                        <div className="w-1.5 h-8 bg-amber-500 rounded-full"></div>
                                                                        Puja & Ritual Expertise
                                                               </h3>
                                                               <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                                                                        {vendor.rituals && vendor.rituals.length > 0 ? (
                                                                                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                                                          {vendor.rituals.map((ritual, idx) => (
                                                                                                   <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100">
                                                                                                            <HeartHandshake className="text-amber-500 flex-shrink-0" size={20} />
                                                                                                            <span className="font-bold text-slate-700">{ritual}</span>
                                                                                                   </div>
                                                                                          ))}
                                                                                 </div>
                                                                        ) : (
                                                                                 <p className="text-slate-500 italic">No specific rituals listed currently.</p>
                                                                        )}
                                                               </div>
                                                      </section>

                                                      {/* Working Details */}
                                                      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                               <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                                                                        <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                                                                                 <Languages size={20} className="text-blue-500" /> Languages Spoken
                                                                        </h4>
                                                                        <div className="flex flex-wrap gap-2">
                                                                                 {(vendor.languages && vendor.languages.length > 0 ? vendor.languages : ['Hindi']).map((lang, idx) => (
                                                                                          <span key={idx} className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg text-sm font-bold border border-blue-100">
                                                                                                   {lang}
                                                                                          </span>
                                                                                 ))}
                                                                        </div>
                                                               </div>

                                                               <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                                                                        <h4 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
                                                                                 <MapPin size={20} className="text-emerald-500" /> Service Area
                                                                        </h4>
                                                                        <div className="flex flex-wrap gap-2">
                                                                                 {(vendor.serviceArea && vendor.serviceArea.length > 0 ? vendor.serviceArea : ['Ara City']).map((area, idx) => (
                                                                                          <span key={idx} className="bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-lg text-sm font-bold border border-emerald-100">
                                                                                                   {area}
                                                                                          </span>
                                                                                 ))}
                                                                        </div>
                                                               </div>
                                                      </section>

                                                      {/* Gallery Section */}
                                                      {vendor.portfolioImages && vendor.portfolioImages.length > 0 && (
                                                               <section id="gallery">
                                                                        <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                                                                                 <div className="w-1.5 h-8 bg-rose-500 rounded-full"></div>
                                                                                 Event Gallery
                                                                        </h2>
                                                                        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
                                                                                 <LightboxGallery images={vendor.portfolioImages} />
                                                                        </div>
                                                               </section>
                                                      )}

                                                      {/* Dakshina / Fee Structure */}
                                                      <section id="pricing" className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-xl relative overflow-hidden">
                                                               <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>

                                                               <h2 className="text-2xl font-bold mb-8 relative z-10 flex items-center gap-2">
                                                                        <span className="bg-white text-slate-900 p-1.5 rounded-lg">₹</span>
                                                                        Dakshina & Fee Estimates
                                                               </h2>

                                                               <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 relative z-10">
                                                                        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                                                                                 <p className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-2">Starting Range</p>
                                                                                 <div className="text-3xl font-bold">
                                                                                          ₹{vendor.feeStructure?.startingPrice?.toLocaleString('en-IN') || vendor.pricingStartingAt?.toLocaleString('en-IN') || 501}
                                                                                 </div>
                                                                        </div>

                                                                        {vendor.feeStructure?.weddingPujaRange && (
                                                                                 <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                                                                                          <p className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-2">Wedding Puja (Vivah)</p>
                                                                                          <div className="text-xl font-bold mt-2">
                                                                                                   {vendor.feeStructure.weddingPujaRange}
                                                                                          </div>
                                                                                 </div>
                                                                        )}

                                                                        {vendor.feeStructure?.grihaPraveshRange && (
                                                                                 <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                                                                                          <p className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-2">Griha Pravesh</p>
                                                                                          <div className="text-xl font-bold mt-2">
                                                                                                   {vendor.feeStructure.grihaPraveshRange}
                                                                                          </div>
                                                                                 </div>
                                                                        )}
                                                               </div>

                                                               <div className="mt-8 pt-8 border-t border-white/10 relative z-10 flex flex-col sm:flex-row gap-6">
                                                                        <div className="flex-1">
                                                                                 <h3 className="text-sm font-bold text-orange-400 uppercase tracking-widest mb-2">Samagri Info</h3>
                                                                                 <p className="text-slate-300 font-medium bg-white/5 px-4 py-2 rounded-lg border border-white/10 inline-block">
                                                                                          {vendor.samagriArrangement || 'Family needs to arrange Samagri'}
                                                                                 </p>
                                                                        </div>
                                                                        {vendor.travelCharges && (
                                                                                 <div className="flex-1">
                                                                                          <h3 className="text-sm font-bold text-orange-400 uppercase tracking-widest mb-2">Travel Charges</h3>
                                                                                          <p className="text-slate-300 font-medium bg-white/5 px-4 py-2 rounded-lg border border-white/10 inline-block">
                                                                                                   {vendor.travelCharges}
                                                                                          </p>
                                                                                 </div>
                                                                        )}
                                                               </div>
                                                      </section>
                                             </div>

                                             {/* Sidebar / Actions */}
                                             <div className="lg:col-span-1">
                                                      <div className="sticky top-28 space-y-6">
                                                               <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
                                                                        <h3 className="text-xl font-bold text-slate-900 mb-6">Contact Pandit Ji</h3>

                                                                        <div className="space-y-4 mb-8">
                                                                                 <a
                                                                                          href={`tel:${vendor.phone}`}
                                                                                          onClick={!isPhoneRevealed ? handleRevealPhone : undefined}
                                                                                          className="flex items-center gap-4 p-4 rounded-xl bg-orange-50 border border-orange-100 hover:border-orange-300 hover:bg-orange-100 transition-all group cursor-pointer"
                                                                                 >
                                                                                          <div className="w-10 h-10 bg-orange-200 rounded-lg flex items-center justify-center text-orange-700 group-hover:scale-110 transition-transform shadow-sm">
                                                                                                   <Phone size={20} />
                                                                                          </div>
                                                                                          <div>
                                                                                                   <p className="text-[11px] text-orange-800 font-bold uppercase tracking-wider mb-0.5">
                                                                                                            Call Pandit Ji
                                                                                                   </p>
                                                                                                   <p className="text-slate-900 font-extrabold text-lg">
                                                                                                            {vendor.phone.slice(0, 5)}XXXXX
                                                                                                   </p>
                                                                                          </div>
                                                                                 </a>

                                                                                 <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                                                                                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                                                                                                   <Zap size={20} />
                                                                                          </div>
                                                                                          <div>
                                                                                                   <p className="text-xs text-slate-400 font-bold uppercase mb-0.5">Booking Status</p>
                                                                                                   <p className="text-slate-900 font-bold">Accepting Bookings</p>
                                                                                          </div>
                                                                                 </div>
                                                                        </div>

                                                                        <div className="space-y-3">
                                                                                 <button
                                                                                          onClick={() => setIsModalOpen(true)}
                                                                                          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                                                                                 >
                                                                                          <Phone size={18} />
                                                                                          Call Pandit Ji
                                                                                 </button>
                                                                                 <a
                                                                                          href={whatsappLink}
                                                                                          target="_blank"
                                                                                          rel="noopener noreferrer"
                                                                                          className="w-full bg-[#25D366] text-white font-bold py-4 rounded-xl hover:bg-[#20bd5a] transition-colors shadow-md flex items-center justify-center gap-2"
                                                                                 >
                                                                                          <MessageSquare size={18} />
                                                                                          WhatsApp Chat
                                                                                 </a>
                                                                                 <p className="text-[10px] text-center text-slate-400 mt-2 italic">
                                                                                          "Your details will be shared with Pandit Ji only for this booking"
                                                                                 </p>
                                                                        </div>
                                                               </div>

                                                               {/* Share Card */}
                                                               <div className="bg-slate-50 rounded-[2rem] p-8 border border-slate-100 text-center">
                                                                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 text-slate-400 shadow-sm border border-slate-100">
                                                                                 <QrCode size={30} />
                                                                        </div>
                                                                        <h4 className="font-bold text-slate-900 mb-2">Share Profile</h4>
                                                                        <p className="text-slate-500 text-sm mb-6 leading-relaxed">Share this profile with family members to decide.</p>
                                                                        <button
                                                                                 onClick={() => setIsShareModalOpen(true)}
                                                                                 className="w-full bg-white text-slate-900 font-bold py-3 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 shadow-sm"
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

                           <PanditLeadModal
                                    isOpen={isModalOpen}
                                    onClose={() => setIsModalOpen(false)}
                                    vendorId={vendor._id}
                                    vendorName={vendor.businessName}
                                    vendorPhone={vendor.phone}
                           />
                  </div>
         );
}
