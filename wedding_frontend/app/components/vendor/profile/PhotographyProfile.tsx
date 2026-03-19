'use client';

import React, { useState, useEffect } from 'react';
import {
         MapPin,
         CheckCircle2,
         QrCode,
         Camera,
         Video,
         Layers,
         Award,
         Users,
         Hammer,
         Package,
         Clock,
         Zap,
         Share2,
         Phone,
         MessageSquare,
         ChevronLeft,
         ChevronRight,
         CameraIcon,
         LucideIcon
} from 'lucide-react';
import LightboxGallery from '../../LightboxGallery';
import SharePopup from '../../vendor-profile/SharePopup';
import { Vendor } from '../../VendorCard';

interface PhotographyProfileProps {
         vendor: Vendor & {
                  yearsOfExperience?: number;
                  teamSize?: string;
                  servicesOffered?: string[];
                  photographyStyle?: string[];
                  equipment?: string[];
                  coverageOptions?: string[];
                  deliverables?: string[];
                  turnaroundTime?: string;
                  secondPhotographer?: string;
                  pricingPackages?: {
                           startingPrice?: number;
                           packages?: Array<{
                                    name: string;
                                    description: string;
                                    price: number;
                                    features: string[];
                           }>;
                  };
         };
}

export default function PhotographyProfile({ vendor }: PhotographyProfileProps) {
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
                  // Optional: track as lead or interaction
         };

         const whatsappNumber = vendor.phone.startsWith('91') ? vendor.phone : `91${vendor.phone}`;
         const whatsappMessage = encodeURIComponent(`Hello ${vendor.businessName}, I saw your photography portfolio on UtsavMate and would like to discuss my event!`);
         const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

         const FeatureBadge = ({ icon: Icon, label, sublabel }: { icon: LucideIcon, label: string, sublabel?: string }) => (
                  <div className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
                           <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center text-rose-500 shrink-0">
                                    <Icon size={20} />
                           </div>
                           <div>
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{label}</p>
                                    <p className="text-slate-900 font-bold">{sublabel}</p>
                           </div>
                  </div>
         );

         return (
                  <div className="min-h-screen bg-slate-50 pb-24">
                           {/* Header / Hero Section */}
                           <header className="bg-white border-b border-slate-100 pt-28 pb-12">
                                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                                             <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-8 rounded-3xl mb-8 relative overflow-hidden text-white shadow-2xl">
                                                      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
                                                      <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl -ml-32 -mb-32"></div>

                                                      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 relative z-10">
                                                               <div className="flex-1">
                                                                        <div className="flex items-center gap-3 mb-6">
                                                                                 <span className="bg-rose-500 text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em] shadow-lg shadow-rose-500/20">
                                                                                          Vivid Moments
                                                                                 </span>
                                                                                 {vendor.isVerified && (
                                                                                          <div className="flex items-center gap-1.5 bg-blue-500/20 backdrop-blur-md text-blue-300 px-4 py-1.5 rounded-full border border-blue-500/30">
                                                                                                   <CheckCircle2 size={14} />
                                                                                                   <span className="text-[10px] font-black uppercase tracking-widest">Verified Artist</span>
                                                                                          </div>
                                                                                 )}
                                                                        </div>

                                                                        <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight leading-tight">
                                                                                 {vendor.businessName}
                                                                        </h1>

                                                                        <div className="flex flex-wrap items-center text-slate-300 font-bold gap-6">
                                                                                 <span className="flex items-center gap-2">
                                                                                          <MapPin size={20} className="text-rose-500" />
                                                                                          {vendor.location?.district || 'Ara, Bihar'}
                                                                                 </span>
                                                                                 {vendor.yearsOfExperience && (
                                                                                          <span className="flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-xl border border-white/10 backdrop-blur-sm">
                                                                                                   <Award size={18} className="text-rose-400" />
                                                                                                   {vendor.yearsOfExperience}+ Years Experience
                                                                                          </span>
                                                                                 )}
                                                                        </div>
                                                               </div>

                                                               <div className="flex flex-col gap-3 min-w-[280px]">
                                                                        <div className="p-6 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 text-center">
                                                                                 <p className="text-rose-400 text-xs font-black uppercase tracking-widest mb-1">Starting At</p>
                                                                                 <p className="text-4xl font-black">₹{(vendor.pricingPackages?.startingPrice || vendor.pricingStartingAt || 'Price on request').toLocaleString('en-IN')}</p>
                                                                                 <p className="text-slate-400 text-[10px] mt-1 font-bold">PER DAY / EVENT</p>
                                                                        </div>
                                                                        <div className="flex gap-2">
                                                                                 <button
                                                                                          onClick={() => window.location.href = `tel:${vendor.phone}`}
                                                                                          className="flex-1 bg-white text-slate-900 font-black py-4 rounded-xl hover:bg-slate-100 transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95"
                                                                                 >
                                                                                          <Phone size={18} />
                                                                                          CALL
                                                                                 </button>
                                                                                 <a
                                                                                          href={whatsappLink}
                                                                                          target="_blank"
                                                                                          rel="noopener noreferrer"
                                                                                          className="flex-1 bg-emerald-500 text-white font-black py-4 rounded-xl hover:bg-emerald-600 transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95"
                                                                                 >
                                                                                          <MessageSquare size={18} />
                                                                                          CHAT
                                                                                 </a>
                                                                        </div>
                                                               </div>
                                                      </div>
                                             </div>

                                             {/* Quick Stats */}
                                             <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                                      <FeatureBadge icon={Users} label="Team" sublabel={vendor.teamSize || 'Standard Team'} />
                                                      <FeatureBadge icon={Camera} label="Style" sublabel={vendor.photographyStyle?.[0] || 'Candid/Traditional'} />
                                                      <FeatureBadge icon={Clock} label="Delivery" sublabel={vendor.turnaroundTime || '4-6 weeks'} />
                                                      <FeatureBadge icon={Zap} label="Verified" sublabel="A+ Quality" />
                                             </div>
                                    </div>
                           </header>

                           <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                                             {/* Left Column: Details */}
                                             <div className="lg:col-span-2 space-y-16">
                                                      {/* Gallery Section */}
                                                      <section>
                                                               <div className="flex items-center justify-between mb-8">
                                                                        <h2 className="text-3xl font-black text-slate-900 flex items-center gap-3">
                                                                                 <span className="w-2 h-8 bg-rose-500 rounded-full"></span>
                                                                                 Portfolio Gallery
                                                                        </h2>
                                                                        <p className="text-slate-400 text-sm font-bold tracking-wider uppercase">Visual Journey</p>
                                                               </div>
                                                               <div className="bg-white rounded-[2.5rem] p-4 shadow-sm border border-slate-100 overflow-hidden">
                                                                        {vendor.portfolioImages && vendor.portfolioImages.length > 0 ? (
                                                                                 <LightboxGallery images={vendor.portfolioImages} />
                                                                        ) : (
                                                                                 <div className="py-24 text-center bg-slate-50 rounded-[2rem] border border-dashed border-slate-200">
                                                                                          <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto mb-6 text-slate-200 shadow-sm">
                                                                                                   <CameraIcon size={40} />
                                                                                          </div>
                                                                                          <p className="text-slate-400 font-bold italic">Capturing memories soon...</p>
                                                                                 </div>
                                                                        )}
                                                               </div>
                                                      </section>

                                                      {/* Services & Style */}
                                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                               <section className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                                                                        <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
                                                                                 <Video className="text-rose-500" size={24} />
                                                                                 Services Offered
                                                                        </h3>
                                                                        <div className="flex flex-wrap gap-2">
                                                                                 {(vendor.servicesOffered?.length ? vendor.servicesOffered : ['Wedding Shoot', 'Engagement']).map(s => (
                                                                                          <span key={s} className="px-4 py-2 bg-slate-50 text-slate-700 text-xs font-black rounded-xl border border-slate-100 uppercase tracking-wider">
                                                                                                   {s}
                                                                                          </span>
                                                                                 ))}
                                                                        </div>
                                                               </section>

                                                               <section className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm">
                                                                        <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-2">
                                                                                 <Layers className="text-rose-500" size={24} />
                                                                                 Photography Style
                                                                        </h3>
                                                                        <div className="flex flex-wrap gap-2">
                                                                                 {(vendor.photographyStyle?.length ? vendor.photographyStyle : ['Candid', 'Storytelling']).map(s => (
                                                                                          <span key={s} className="px-4 py-2 bg-rose-50 text-rose-600 text-xs font-black rounded-xl border border-rose-100 uppercase tracking-wider">
                                                                                                   {s}
                                                                                          </span>
                                                                                 ))}
                                                                        </div>
                                                               </section>
                                                      </div>

                                                      {/* Equipment */}
                                                      {vendor.equipment && vendor.equipment.length > 0 && (
                                                               <section className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
                                                                        <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                                                                        <div className="relative z-10">
                                                                                 <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
                                                                                          <Hammer size={24} className="text-rose-500" />
                                                                                          Pro Equipment List
                                                                                 </h3>
                                                                                 <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                                                                          {vendor.equipment.map(e => (
                                                                                                   <div key={e} className="flex items-center gap-3 bg-white/5 border border-white/10 p-4 rounded-2xl">
                                                                                                            <div className="w-2 h-2 rounded-full bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.8)]"></div>
                                                                                                            <span className="text-sm font-bold uppercase tracking-wide">{e}</span>
                                                                                                   </div>
                                                                                          ))}
                                                                                 </div>
                                                                        </div>
                                                               </section>
                                                      )}

                                                      {/* Deliverables */}
                                                      <section className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
                                                               <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                                                                        <Package className="text-rose-500" size={24} />
                                                                        What You Get
                                                               </h3>
                                                               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                                        {(vendor.deliverables?.length ? vendor.deliverables : ['High-res Digital Photos', 'Edited Video Highlight', 'Printed Keepsake Album']).map(d => (
                                                                                 <div key={d} className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 font-bold text-slate-700">
                                                                                          <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
                                                                                          <span>{d}</span>
                                                                                 </div>
                                                                        ))}
                                                               </div>
                                                      </section>
                                             </div>

                                             {/* Right Column: Pricing & Sidebar */}
                                             <div className="lg:col-span-1">
                                                      <div className="sticky top-28 space-y-8">
                                                               {/* Packages Sidebar */}
                                                               <div className="space-y-4">
                                                                        <h3 className="text-xl font-black text-slate-900 px-2 flex items-center gap-2">
                                                                                 <Zap size={20} className="text-rose-500" />
                                                                                 Pricing Packages
                                                                        </h3>
                                                                        {(vendor.pricingPackages?.packages || [
                                                                                 { name: 'Silver', price: 25000, description: 'Basic coverage', features: [] },
                                                                                 { name: 'Gold', price: 50000, description: 'Standard premium', features: [] },
                                                                                 { name: 'Platinum', price: 85000, description: 'Full cinematic', features: [] }
                                                                        ]).map((pkg, i) => (
                                                                                 <div key={i} className="group bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:border-rose-300 transition-all hover:shadow-xl relative overflow-hidden">
                                                                                          <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-full -mr-12 -mt-12 group-hover:bg-rose-500/10 transition-colors"></div>
                                                                                          <div className="flex justify-between items-start mb-4 relative z-10">
                                                                                                   <div>
                                                                                                            <h4 className="text-lg font-black text-slate-900 uppercase tracking-tighter">{pkg.name}</h4>
                                                                                                            <p className="text-slate-400 text-xs font-bold">{pkg.description}</p>
                                                                                                   </div>
                                                                                                   <p className="text-xl font-black text-rose-600">₹{pkg.price.toLocaleString('en-IN')}</p>
                                                                                          </div>
                                                                                          {pkg.features && pkg.features.length > 0 && (
                                                                                                   <ul className="space-y-2 mb-6 relative z-10">
                                                                                                            {pkg.features.map(f => (
                                                                                                                     <li key={f} className="flex items-center gap-2 text-[11px] font-bold text-slate-600">
                                                                                                                              <div className="w-1 h-1 rounded-full bg-rose-400"></div>
                                                                                                                              {f}
                                                                                                                     </li>
                                                                                                            ))}
                                                                                                   </ul>
                                                                                          )}
                                                                                          <button
                                                                                                   onClick={() => window.open(whatsappLink, '_blank')}
                                                                                                   className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-rose-500 transition-colors active:scale-95 shadow-lg"
                                                                                          >
                                                                                                   Select Package
                                                                                          </button>
                                                                                 </div>
                                                                        ))}
                                                               </div>

                                                               {/* Share & Contact */}
                                                               <div className="bg-rose-50 rounded-[2rem] p-8 border border-rose-100 text-center relative overflow-hidden group">
                                                                        <div className="absolute -top-10 -right-10 w-32 h-32 bg-rose-500/5 rounded-full blur-2xl group-hover:bg-rose-500/10 transition-all"></div>
                                                                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-6 text-rose-500 shadow-md transform group-hover:rotate-12 transition-transform">
                                                                                 <QrCode size={30} />
                                                                        </div>
                                                                        <h4 className="font-black text-slate-900 mb-2 uppercase tracking-tight">Share Artist Profile</h4>
                                                                        <p className="text-slate-500 text-xs font-bold mb-6 leading-relaxed uppercase tracking-tighter">ARA'S TOP RATED PHOTOGRAPHER</p>
                                                                        <button 
                                                                                 onClick={() => setIsShareModalOpen(true)}
                                                                                 className="w-full bg-white text-slate-900 font-bold py-4 rounded-2xl border border-rose-200 hover:bg-rose-500 hover:text-white hover:border-rose-500 transition-all flex items-center justify-center gap-2 shadow-sm group active:scale-95"
                                                                        >
                                                                                 <Share2 size={18} className="group-hover:animate-pulse" /> Share Profile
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
                  </div>
         );
}
