'use client';

import React, { useState } from 'react';
import { sanitizeHtml } from '@/lib/sanitize';
import {
         MapPin,
         CheckCircle2,
         Users,
         Wind,
         UserCheck,
         Gauge,
         Fuel,
         Settings,
         Zap,
         Phone,
         MessageCircle,
         Share2,
         ChevronRight,
         Info,
         ShieldCheck,
         Calendar,
         Clock,
         Navigation,
         CreditCard
} from 'lucide-react';
import LightboxGallery from './LightboxGallery';
import { Vendor } from './VendorCard';

interface CarRentalProfileViewProps {
         vendor: Vendor;
}

export default function CarRentalProfileView({ vendor }: CarRentalProfileViewProps) {
         const [activeTab, setActiveTab] = useState('overview');
         const [showFullPhone, setShowFullPhone] = useState(false);

         const whatsappNumber = vendor.phone.startsWith('91') ? vendor.phone : `91${vendor.phone}`;
         const whatsappMessage = encodeURIComponent(`Hi ${vendor.businessName}, I saw your ${vendor.primaryVehicleName || 'vehicle'} on UtsavMate and would like to check availability for my wedding!`);
         const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

         const navTabs = [
                  { id: 'overview', label: 'Overview' },
                  { id: 'gallery', label: 'Gallery' },
                  { id: 'pricing', label: 'Pricing' },
                  { id: 'reviews', label: 'Reviews' }
         ];

         const specs = [
                  { icon: <Users size={18} />, label: 'Seating', value: vendor.vehicleDetails?.seater || '5 Seater' },
                  { icon: <Wind size={18} />, label: 'Air Conditioning', value: vendor.vehicleDetails?.isAc || 'AC Available' },
                  { icon: <UserCheck size={18} />, label: 'Driver', value: vendor.vehicleDetails?.driverIncluded === 'No' ? 'Self Drive' : 'Driver Included' },
                  { icon: <Settings size={18} />, label: 'Transmission', value: 'Manual/Auto' }, // Placeholder if not in schema
                  { icon: <ShieldCheck size={18} />, label: 'Decoration', value: vendor.vehicleDetails?.decorationIncluded || 'Optional' },
                  { icon: <Gauge size={18} />, label: 'Type', value: vendor.vehicleType || 'Luxury Sedan' }
         ];

         return (
                  <div className="min-h-screen bg-slate-50 pb-24">
                           {/* Header Section */}
                           <header className="bg-white border-b border-slate-100 pt-28 pb-12 relative overflow-hidden">
                                    <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl -mr-48 -mt-48"></div>
                                    <div className="max-w-6xl mx-auto px-4 md:px-8 relative z-10">
                                             <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                                                      <div className="flex-1">
                                                               <div className="flex items-center gap-3 mb-4">
                                                                        <span className="bg-emerald-900 text-emerald-400 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-emerald-800">
                                                                                 {vendor.vehicleType || 'Car Rental'}
                                                                        </span>
                                                                        {vendor.isVerified && (
                                                                                 <div className="flex items-center gap-1.5 bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100">
                                                                                          <CheckCircle2 size={14} />
                                                                                          <span className="text-[10px] font-bold uppercase tracking-wider">Verified Fleet</span>
                                                                                 </div>
                                                                        )}
                                                               </div>
                                                               <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-2">
                                                                        {vendor.businessName}
                                                               </h1>
                                                               <div className="flex items-center text-slate-500 text-lg">
                                                                        <MapPin size={18} className="mr-2 text-emerald-500" />
                                                                        {vendor.location?.district || 'Bhojpur'}, Bihar
                                                               </div>
                                                      </div>

                                                      <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex items-center gap-4">
                                                               <div className="text-right">
                                                                        <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Starts from</p>
                                                                        <p className="text-2xl font-bold text-slate-900">₹{(vendor.vehiclePricing?.localPackage?.price || vendor.pricingStartingAt || 0).toLocaleString('en-IN')}</p>
                                                               </div>
                                                               <div className="w-px h-10 bg-emerald-200"></div>
                                                               <div className="text-emerald-800 font-bold flex items-center gap-1">
                                                                        <Zap size={18} className="text-emerald-500" />
                                                                        Quick Booking
                                                               </div>
                                                      </div>
                                             </div>
                                    </div>
                           </header>

                           {/* Tab Navigation */}
                           <nav className="sticky top-20 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100">
                                    <div className="max-w-6xl mx-auto px-4 md:px-8">
                                             <div className="flex gap-8">
                                                      {navTabs.map(tab => (
                                                               <button
                                                                        key={tab.id}
                                                                        onClick={() => {
                                                                                 setActiveTab(tab.id);
                                                                                 document.getElementById(tab.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                                                        }}
                                                                        className={`py-6 text-sm font-bold uppercase tracking-widest border-b-2 transition-all ${activeTab === tab.id ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
                                                               >
                                                                        {tab.label}
                                                               </button>
                                                      ))}
                                             </div>
                                    </div>
                           </nav>

                           <main className="max-w-6xl mx-auto px-4 md:px-8 py-12">
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

                                             {/* Main Content Column */}
                                             <div className="lg:col-span-2 space-y-12">

                                                      {/* Specs Grid */}
                                                      <section id="overview" className="scroll-mt-48">
                                                               <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                                                                        <div className="w-1.5 h-8 bg-emerald-500 rounded-full"></div>
                                                                        Vehicle Specifications
                                                               </h2>
                                                               <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                                                                        {specs.map((spec, i) => (
                                                                                 <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex flex-col items-center text-center group hover:border-emerald-200 transition-colors">
                                                                                          <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-emerald-600 mb-4 group-hover:scale-110 transition-transform">
                                                                                                   {spec.icon}
                                                                                          </div>
                                                                                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">{spec.label}</p>
                                                                                          <p className="font-bold text-slate-900">{spec.value}</p>
                                                                                 </div>
                                                                        ))}
                                                               </div>

                                                               <div className="mt-8 bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                                                                        <h3 className="text-xl font-bold text-slate-900 mb-4">About this Fleet</h3>
                                                                        <div className="text-slate-600 leading-relaxed space-y-4">
                                                                                 {vendor.description ? (
                                                                                          <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(vendor.description) }} />
                                                                                 ) : (
                                                                                          <p className="italic text-slate-400">No description provided for this vehicle.</p>
                                                                                 )}
                                                                        </div>
                                                               </div>
                                                      </section>

                                                      {/* Gallery Section */}
                                                      <section id="gallery" className="scroll-mt-48">
                                                               <div className="flex items-center justify-between mb-8">
                                                                        <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                                                                                 <div className="w-1.5 h-8 bg-emerald-500 rounded-full"></div>
                                                                                 Portfolio Gallery
                                                                        </h2>
                                                                        <span className="text-slate-400 text-sm font-medium">Click to expand</span>
                                                               </div>
                                                               <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm">
                                                                        {vendor.portfolioImages && vendor.portfolioImages.length > 0 ? (
                                                                                 <LightboxGallery images={vendor.portfolioImages} />
                                                                        ) : (
                                                                                 <div className="py-20 text-center flex flex-col items-center opacity-40">
                                                                                          <Zap size={60} className="text-emerald-200 mb-4" />
                                                                                          <p className="text-slate-500 font-medium">No images uploaded yet.</p>
                                                                                 </div>
                                                                        )}
                                                               </div>
                                                      </section>

                                                      {/* Pricing Section */}
                                                      <section id="pricing" className="scroll-mt-48">
                                                               <h2 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
                                                                        <div className="w-1.5 h-8 bg-emerald-500 rounded-full"></div>
                                                                        Package & Pricing
                                                               </h2>

                                                               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                                        {/* Local Package */}
                                                                        <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-xl relative overflow-hidden group">
                                                                                 <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl -mr-16 -mt-16 group-hover:bg-emerald-500/20 transition-colors"></div>
                                                                                 <div className="flex items-center gap-3 mb-6">
                                                                                          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white">
                                                                                                   <Navigation size={20} />
                                                                                          </div>
                                                                                          <h3 className="text-xl font-bold">Local Wedding</h3>
                                                                                 </div>
                                                                                 <div className="space-y-4 mb-8">
                                                                                          <div className="flex justify-between items-end">
                                                                                                   <span className="text-slate-400 text-sm">Base Rate</span>
                                                                                                   <span className="text-3xl font-bold text-emerald-400">₹{(vendor.vehiclePricing?.localPackage?.price || vendor.pricingStartingAt || 0).toLocaleString('en-IN')}</span>
                                                                                          </div>
                                                                                          <div className="flex justify-between text-sm py-3 border-y border-white/10">
                                                                                                   <span className="flex items-center gap-2 text-slate-300"><Clock size={14} /> Duration</span>
                                                                                                   <span className="font-bold">{vendor.vehiclePricing?.localPackage?.hoursIncluded || 12} Hours</span>
                                                                                          </div>
                                                                                          <div className="flex justify-between text-sm">
                                                                                                   <span className="flex items-center gap-2 text-slate-300"><Gauge size={14} /> Distance</span>
                                                                                                   <span className="font-bold">{vendor.vehiclePricing?.localPackage?.kmIncluded || 50} Kms</span>
                                                                                          </div>
                                                                                 </div>
                                                                                 <div className="p-4 bg-white/5 rounded-2xl text-[10px] text-slate-400 font-medium uppercase tracking-wider leading-relaxed">
                                                                                          Extra Km: ₹{vendor.vehiclePricing?.localPackage?.extraKmRate || 20} | Extra Hr: ₹{vendor.vehiclePricing?.localPackage?.extraHourRate || 200}
                                                                                 </div>
                                                                        </div>

                                                                        {/* Outstation Package */}
                                                                        <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm flex flex-col">
                                                                                 <div className="flex items-center gap-3 mb-6 text-slate-900">
                                                                                          <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600">
                                                                                                   <Calendar size={20} />
                                                                                          </div>
                                                                                          <h3 className="text-xl font-bold">Outstation Duty</h3>
                                                                                 </div>
                                                                                 <div className="flex-1 space-y-4 mb-8">
                                                                                          <div className="flex justify-between items-end">
                                                                                                   <span className="text-slate-400 text-sm">Per Km Rate</span>
                                                                                                   <span className="text-3xl font-bold text-slate-900">₹{vendor.vehiclePricing?.outstation?.perKmRate || 25}</span>
                                                                                          </div>
                                                                                          <div className="flex justify-between text-sm py-3 border-y border-slate-50">
                                                                                                   <span className="text-slate-500">Minimum Mileage</span>
                                                                                                   <span className="font-bold text-slate-900">{vendor.vehiclePricing?.outstation?.minKmPerDay || 250} Km/Day</span>
                                                                                          </div>
                                                                                 </div>
                                                                                 <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-2xl border border-amber-100">
                                                                                          <Info size={16} className="text-amber-600 mt-0.5" />
                                                                                          <p className="text-[10px] text-amber-800 font-bold uppercase tracking-tight leading-relaxed">
                                                                                                   Excludes Fuel, Toll, Parking & Driver DA
                                                                                          </p>
                                                                                 </div>
                                                                        </div>
                                                               </div>

                                                               {/* Extras Note */}
                                                               <div className="mt-8 bg-emerald-50 rounded-3xl p-8 border border-emerald-100 flex flex-col md:flex-row items-center gap-6">
                                                                        <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-emerald-500 shadow-sm border border-emerald-100 overflow-hidden shrink-0">
                                                                                 <CreditCard size={30} />
                                                                        </div>
                                                                        <div>
                                                                                 <h4 className="font-bold text-slate-900 mb-2">Additional Charges Policy</h4>
                                                                                 <p className="text-slate-600 text-sm leading-relaxed">
                                                                                          Tolls, State Permits, and Parking charges are usually paid directly by the customer during the trip.
                                                                                          Driver allowance is applicable for overnight stays beyond 11 PM.
                                                                                 </p>
                                                                        </div>
                                                               </div>
                                                      </section>
                                             </div>

                                             {/* Sidebar Column */}
                                             <div className="lg:col-span-1">
                                                      <div className="sticky top-40 space-y-6">

                                                               {/* Contact Card */}
                                                               <div className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm">
                                                                        <h3 className="text-xl font-bold text-slate-900 mb-8">Contact Owner</h3>

                                                                        <div className="space-y-4 mb-10">
                                                                                 <button
                                                                                          onClick={() => setShowFullPhone(!showFullPhone)}
                                                                                          className="w-full flex items-center gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100 hover:border-emerald-400 group transition-all"
                                                                                 >
                                                                                          <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
                                                                                                   <Phone size={24} />
                                                                                          </div>
                                                                                          <div className="text-left">
                                                                                                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Call Directly</p>
                                                                                                   <p className="text-lg font-bold text-slate-900">
                                                                                                            {showFullPhone ? vendor.phone : `${vendor.phone.slice(0, 5)}XXXXXX`}
                                                                                                   </p>
                                                                                          </div>
                                                                                 </button>

                                                                                 <div className="flex items-center gap-4 p-5 rounded-2xl bg-slate-50 border border-slate-100">
                                                                                          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                                                                                                   <ShieldCheck size={24} />
                                                                                          </div>
                                                                                          <div>
                                                                                                   <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Response</p>
                                                                                                   <p className="text-lg font-bold text-slate-900 font-display italic">Very Fast</p>
                                                                                          </div>
                                                                                 </div>
                                                                        </div>

                                                                        <div className="space-y-4">
                                                                                 <button
                                                                                          onClick={() => {
                                                                                                   const modal = document.getElementById('lead-form-modal');
                                                                                                   if (modal) (modal as any).showModal();
                                                                                          }}
                                                                                          className="w-full bg-slate-900 text-white font-bold py-5 rounded-[1.5rem] hover:bg-slate-800 transition-all shadow-xl flex items-center justify-center gap-3 group"
                                                                                 >
                                                                                          Book this Ride <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                                                                                 </button>
                                                                                 <a
                                                                                          href={whatsappLink}
                                                                                          target="_blank"
                                                                                          className="w-full bg-emerald-500 text-white font-bold py-5 rounded-[1.5rem] hover:bg-emerald-600 transition-all shadow-xl flex items-center justify-center gap-3"
                                                                                 >
                                                                                          <MessageCircle size={20} /> WhatsApp
                                                                                 </a>
                                                                        </div>
                                                               </div>

                                                               {/* Share Card */}
                                                               <div className="bg-emerald-900 rounded-[2.5rem] p-10 text-white text-center relative overflow-hidden group">
                                                                        <div className="absolute top-0 left-0 w-24 h-24 bg-white/5 rounded-full blur-xl animate-pulse"></div>
                                                                        <h4 className="text-xl font-bold mb-4 font-display italic">Share the Fleet</h4>
                                                                        <p className="text-emerald-300 text-sm mb-8 leading-relaxed">Know someone who's looking for the perfect wedding entrance?</p>
                                                                        <button className="w-full bg-white/10 hover:bg-white/20 text-white font-bold py-4 rounded-xl border border-white/20 transition-all backdrop-blur-md flex items-center justify-center gap-2">
                                                                                 <Share2 size={18} /> Copy Invite Link
                                                                        </button>
                                                               </div>

                                                      </div>
                                             </div>

                                    </div>
                           </main>
                  </div>
         );
}
