'use client';

import React, { useState } from 'react';
import { sanitizeHtml } from '@/lib/sanitize';
import { VENDOR_FALLBACK_IMAGE } from './SafeImage';
import {
         MapPin,
         CheckCircle2,
         Users,
         Snowflake,
         UserCheck,
         Settings,
         Star,
         Phone,
         MessageCircle,
         Share2,
         ChevronRight,
         Info,
         Calendar,
         Clock,
         Navigation,
         Image as ImageIcon,
         ChevronLeft
} from 'lucide-react';
import LightboxGallery from './LightboxGallery';
import ReviewSection from './ReviewSection';
import SharePopup from './vendor-profile/SharePopup';

// Types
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
         portfolioImages: string[];
         description?: string;
         isPremium: boolean;
         isVerified: boolean;
         rating: number;
         reviewCount: number;
         reviews?: {
                  authorName: string;
                  rating: number;
                  comment: string;
                  createdAt: string;
         }[];
         vehicleDetails?: {
                  seater?: string;
                  isAc?: string;
                  driverIncluded?: string;
                  decorationIncluded?: string;
         };
         vehicleType?: string;
         primaryVehicleName?: string;
         vehiclePricing?: {
                  localPackage?: {
                           price: number;
                           hoursIncluded: number;
                           kmIncluded: number;
                           extraKmRate?: number;
                           extraHourRate?: number;
                  };
                  outstation?: {
                           perKmRate: number;
                           minKmPerDay: number;
                  };
                  extras?: {
                           tollAndParkingExtra: boolean;
                           driverNightChargeExtra: boolean;
                  };
         };
}

interface CarVendorProfileProps {
         vendor: Vendor;
}

export default function CarVendorProfile({ vendor }: CarVendorProfileProps) {
         const [activeTab, setActiveTab] = useState<'overview' | 'gallery' | 'reviews'>('overview');
         const [showGalleryModal, setShowGalleryModal] = useState(false);
         const [activeImageIndex, setActiveImageIndex] = useState(0);
         const [isSharePopupOpen, setIsSharePopupOpen] = useState(false);
         const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
         const [bookingData, setBookingData] = useState({
                  name: '',
                  phone: '',
                  date: '',
                  location: ''
         });

         const handleBookingSubmit = (e: React.FormEvent) => {
                  e.preventDefault();
                  const text = `Hi UtsavMate! I have a booking request: %0A*Vehicle:* ${vendor.businessName} %0A*Name:* ${bookingData.name} %0A*Date:* ${bookingData.date} %0A*Location:* ${bookingData.location} %0A*Phone:* ${bookingData.phone}`;
                  window.open(`https://wa.me/9135173003?text=${text}`, '_blank');
                  setIsBookingModalOpen(false);
                  setBookingData({ name: '', phone: '', date: '', location: '' });
         };


         const whatsappNumber = "9135173003";
         const whatsappMessage = encodeURIComponent(`Hi UtsavMate, I want to book ${vendor.businessName} (Car Rental). Please share availability.`);
         const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

         const hasAc = vendor.vehicleDetails?.isAc?.toLowerCase().includes('non') ? false : true;
         const isSelfDrive = vendor.vehicleDetails?.driverIncluded?.toLowerCase() === 'no';

         // Fallback images if vendor has none or too few
         const images = vendor.portfolioImages?.length > 0 ? vendor.portfolioImages : [
                  'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=2070&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1550355291-bbee04a92027?q=80&w=2036&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=2070&auto=format&fit=crop',
                  'https://images.unsplash.com/photo-1503376713745-ea48a25c1384?q=80&w=2073&auto=format&fit=crop'
         ];

         const handleOpenGallery = (index: number = 0) => {
                  setActiveImageIndex(index);
                  setShowGalleryModal(true);
         };

         return (
                  <div className="min-h-screen bg-white pb-24 font-sans text-slate-800">

                           {/* Title Header */}
                           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-6">
                                    <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-2">
                                             {vendor.businessName}
                                    </h1>
                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600 font-medium">
                                             {vendor.reviewCount > 0 && (
                                                      <div className="flex items-center gap-1">
                                                               <Star size={16} className="fill-slate-900 text-slate-900" />
                                                               <span className="font-bold text-slate-900">{vendor.rating.toFixed(1)}</span>
                                                               <span className="underline cursor-pointer hover:text-slate-900 text-slate-500">
                                                                        ({vendor.reviewCount} reviews)
                                                               </span>
                                                      </div>
                                             )}
                                             {vendor.isVerified && (
                                                      <div className="flex items-center gap-1 text-slate-600">
                                                               <span>•</span>
                                                               <CheckCircle2 size={16} className="text-blue-500" />
                                                               <span>Superhost</span>
                                                      </div>
                                             )}
                                             <div className="flex items-center gap-1">
                                                      <span>•</span>
                                                      <MapPin size={16} />
                                                      <span className="underline cursor-pointer hover:text-slate-900">
                                                               {vendor.location?.district || 'Bhojpur'}, Bihar
                                                      </span>
                                             </div>
                                    </div>
                           </div>

                           {/* Hero Image Gallery (Airbnb Style) */}
                           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">

                                    {/* Desktop Grid (Hidden on Mobile) */}
                                    <div className="hidden md:grid grid-cols-4 grid-rows-2 gap-2 h-[50vh] min-h-[400px] max-h-[600px] rounded-2xl overflow-hidden relative group">

                                             {/* Main Large Image */}
                                             <div
                                                      className="col-span-2 row-span-2 relative cursor-pointer group/img overflow-hidden"
                                                      onClick={() => handleOpenGallery(0)}
                                             >
                                                      <img
                                                               src={images[0]}
                                                               alt="Main view"
                                                               className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                                                               onError={(e) => {
                                                                        e.currentTarget.onerror = null;
                                                                        e.currentTarget.src = VENDOR_FALLBACK_IMAGE;
                                                               }}
                                                      />
                                                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                                             </div>

                                             {/* Top Right 1 */}
                                             <div
                                                      className="col-span-1 row-span-1 relative cursor-pointer group/img overflow-hidden"
                                                      onClick={() => handleOpenGallery(1)}
                                             >
                                                      <img
                                                               src={images[1] || images[0]}
                                                               alt="Gallery 1"
                                                               className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                                                               onError={(e) => {
                                                                        e.currentTarget.onerror = null;
                                                                        e.currentTarget.src = VENDOR_FALLBACK_IMAGE;
                                                               }}
                                                      />
                                                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                                             </div>

                                             {/* Top Right 2 */}
                                             <div
                                                      className="col-span-1 row-span-1 relative cursor-pointer group/img overflow-hidden"
                                                      onClick={() => handleOpenGallery(2)}
                                             >
                                                      <img
                                                               src={images[2] || images[0]}
                                                               alt="Gallery 2"
                                                               className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                                                               onError={(e) => {
                                                                        e.currentTarget.onerror = null;
                                                                        e.currentTarget.src = VENDOR_FALLBACK_IMAGE;
                                                               }}
                                                      />
                                                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                                             </div>

                                             {/* Bottom Right 1 */}
                                             <div
                                                      className="col-span-1 row-span-1 relative cursor-pointer group/img overflow-hidden"
                                                      onClick={() => handleOpenGallery(3)}
                                             >
                                                      <img
                                                               src={images[3] || images[0]}
                                                               alt="Gallery 3"
                                                               className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                                                               onError={(e) => {
                                                                        e.currentTarget.onerror = null;
                                                                        e.currentTarget.src = VENDOR_FALLBACK_IMAGE;
                                                               }}
                                                      />
                                                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                                             </div>

                                             {/* Bottom Right 2 */}
                                             <div
                                                      className="col-span-1 row-span-1 relative cursor-pointer group/img overflow-hidden"
                                                      onClick={() => handleOpenGallery(4)}
                                             >
                                                      <img
                                                               src={images[4] || images[0]}
                                                               alt="Gallery 4"
                                                               className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                                                               onError={(e) => {
                                                                        e.currentTarget.onerror = null;
                                                                        e.currentTarget.src = VENDOR_FALLBACK_IMAGE;
                                                               }}
                                                      />
                                                      <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                                             </div>

                                             <button
                                                      onClick={() => handleOpenGallery(0)}
                                                      className="absolute bottom-6 right-6 bg-white border border-slate-900 text-slate-900 flex items-center gap-2 px-4 py-1.5 rounded-lg font-medium text-sm hover:bg-slate-50 transition-colors shadow-sm"
                                             >
                                                      <ImageIcon size={16} />
                                                      Show all photos
                                             </button>
                                    </div>

                                    {/* Mobile Slider (Hidden on Desktop) */}
                                    <div className="md:hidden -mx-4 relative h-64 sm:h-80 flex overflow-x-auto snap-x snap-mandatory scrollbar-hide">
                                             {images.map((img, i) => (
                                                      <div key={i} className="min-w-full h-full snap-center relative">
                                                               <img
                                                                        src={img}
                                                                        alt={`Slide ${i}`}
                                                                        className="w-full h-full object-cover"
                                                                        onError={(e) => {
                                                                                 e.currentTarget.onerror = null;
                                                                                 e.currentTarget.src = VENDOR_FALLBACK_IMAGE;
                                                                        }}
                                                               />
                                                               <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-md">
                                                                        {i + 1} / {images.length}
                                                               </div>
                                                      </div>
                                             ))}
                                    </div>
                           </div>

                           {/* Main Two-Column Layout */}
                           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                                    <div className="lg:grid lg:grid-cols-3 lg:gap-12">

                                             {/* LEFT COLUMN: Content */}
                                             <div className="lg:col-span-2">

                                                      {/* Host Info */}
                                                      <div className="flex justify-between items-start py-6 border-b border-slate-200">
                                                               <div>
                                                                        <h2 className="text-2xl font-bold text-slate-900 mb-1">
                                                                                 Hosted by {vendor.ownerName}
                                                                        </h2>
                                                                        <p className="text-slate-500">
                                                                                 {vendor.vehicleDetails?.seater || '4'} guests • {hasAc ? 'Air Conditioned' : 'Non-Air Conditioned'} • {isSelfDrive ? 'Self Drive' : 'Chauffeur Driven'}
                                                                        </p>
                                                               </div>
                                                               <div className="w-14 h-14 bg-slate-200 rounded-full flex items-center justify-center text-xl font-bold text-slate-500 shrink-0">
                                                                        {vendor.ownerName.charAt(0).toUpperCase()}
                                                               </div>
                                                      </div>

                                                      {/* Quick Highlights / Specs */}
                                                      <div className="py-8 border-b border-slate-200">
                                                               <div className="grid grid-cols-2 gap-4">
                                                                        <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex flex-col gap-2">
                                                                                 <Users size={24} className="text-slate-500 stroke-[1.5]" />
                                                                                 <div>
                                                                                          <h3 className="font-bold text-slate-900">{vendor.vehicleDetails?.seater || '4'} Seater</h3>
                                                                                          <p className="text-slate-500 text-xs mt-0.5">Comfortable seating</p>
                                                                                 </div>
                                                                        </div>

                                                                        <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex flex-col gap-2">
                                                                                 <Snowflake size={24} className="text-slate-500 stroke-[1.5]" />
                                                                                 <div>
                                                                                          <h3 className="font-bold text-slate-900">{hasAc ? 'AC Available' : 'Non-AC'}</h3>
                                                                                          <p className="text-slate-500 text-xs mt-0.5">{hasAc ? 'Climate controlled' : 'Natural ventilation'}</p>
                                                                                 </div>
                                                                        </div>

                                                                        <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex flex-col gap-2">
                                                                                 <UserCheck size={24} className="text-slate-500 stroke-[1.5]" />
                                                                                 <div>
                                                                                          <h3 className="font-bold text-slate-900">{isSelfDrive ? 'Self-Drive' : 'Driver Included'}</h3>
                                                                                          <p className="text-slate-500 text-xs mt-0.5">{isSelfDrive ? 'Take the wheel' : 'Professional driver'}</p>
                                                                                 </div>
                                                                        </div>

                                                                        <div className="bg-gray-50 border border-gray-100 rounded-xl p-4 flex flex-col gap-2">
                                                                                 <Settings size={24} className="text-slate-500 stroke-[1.5]" />
                                                                                 <div>
                                                                                          <h3 className="font-bold text-slate-900">Manual / Auto</h3>
                                                                                          <p className="text-slate-500 text-xs mt-0.5">Transmission options</p>
                                                                                 </div>
                                                                        </div>
                                                               </div>
                                                      </div>

                                                      {/* Description */}
                                                      <div className="py-8 border-b border-slate-200">
                                                               <h2 className="text-xl font-bold text-slate-900 mb-4">About this fleet</h2>
                                                               <div className="text-slate-700 leading-relaxed font-light text-lg break-words whitespace-normal overflow-hidden w-full">
                                                                        {vendor.description ? (
                                                                                 <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(vendor.description) }} className="prose prose-slate max-w-none break-words whitespace-normal" />
                                                                        ) : (
                                                                                 <p>Experience a premium and comfortable ride for your special occasions. Perfectly maintained and ready to add elegance to your journey.</p>
                                                                        )}
                                                               </div>
                                                      </div>

                                                      {/* Reviews Section */}
                                                      <div className="py-12 border-b border-slate-200">
                                                               <ReviewSection vendorId={vendor._id} vendorName={vendor.businessName} />
                                                      </div>

                                             </div>

                                             {/* RIGHT COLUMN: Sticky Sidebar */}
                                             <div className="lg:col-span-1 mt-10 lg:mt-0 relative">
                                                      <div className="sticky top-28 bg-white rounded-2xl border border-slate-200 shadow-xl p-6">

                                                               {/* Price Header */}
                                                               <div className="flex items-baseline gap-1 mb-6">
                                                                        <span className="text-2xl font-bold text-slate-900">
                                                                                 ₹{(vendor.vehiclePricing?.localPackage?.price || vendor.pricingStartingAt || 0).toLocaleString('en-IN')}
                                                                        </span>
                                                                        <span className="text-slate-500 text-sm font-light">base package</span>
                                                               </div>

                                                               {/* Package Details Box */}
                                                               <div className="border border-slate-300 rounded-xl overflow-hidden mb-6 text-sm">
                                                                        {/* Local Pack */}
                                                                        <div className="p-3 border-b border-slate-300">
                                                                                 <div className="flex justify-between font-bold text-slate-900 mb-1">
                                                                                          <span>Local Package</span>
                                                                                          <span>{vendor.vehiclePricing?.localPackage?.hoursIncluded || 12} Hrs / {vendor.vehiclePricing?.localPackage?.kmIncluded || 50} Kms</span>
                                                                                 </div>
                                                                                 <div className="text-xs text-slate-500">
                                                                                          Extra: ₹{vendor.vehiclePricing?.localPackage?.extraKmRate || 20}/km & ₹{vendor.vehiclePricing?.localPackage?.extraHourRate || 200}/hr
                                                                                 </div>
                                                                        </div>

                                                                        {/* Outstation Pack */}
                                                                        {(vendor.vehiclePricing?.outstation?.perKmRate) && (
                                                                                 <div className="p-3">
                                                                                          <div className="flex justify-between font-bold text-slate-900 mb-1">
                                                                                                   <span>Outstation Rate</span>
                                                                                                   <span>₹{vendor.vehiclePricing.outstation.perKmRate} / Km</span>
                                                                                          </div>
                                                                                          <div className="text-xs text-slate-500">
                                                                                                   Min. {vendor.vehiclePricing.outstation.minKmPerDay || 250} km/day
                                                                                          </div>
                                                                                 </div>
                                                                        )}
                                                               </div>

                                                               {/* Action Buttons */}
                                                               <button
                                                                        className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3.5 rounded-lg shadow-md transition-colors mb-3 flex justify-center items-center gap-2"
                                                                        onClick={() => setIsBookingModalOpen(true)}
                                                               >
                                                                        Book This Ride
                                                               </button>

                                                               <a
                                                                        href={whatsappLink}
                                                                        target="_blank"
                                                                        className="w-full bg-[#25D366] hover:bg-[#1EBE5A] text-white font-bold py-3.5 rounded-lg transition-colors mb-4 flex justify-center items-center gap-2"
                                                               >
                                                                        <MessageCircle size={18} /> WhatsApp Booking Desk
                                                               </a>

                                                               {/* Disclaimer */}
                                                               <div className="flex gap-2 p-3 bg-slate-50 rounded-lg text-xs text-slate-500">
                                                                        <Info size={14} className="shrink-0 mt-0.5" />
                                                                        <p>
                                                                                 <strong>⚠️ Extra Charges:</strong> Fuel, Toll, Parking &amp; Driver Allowance are extra unless specified. You won&apos;t be charged yet.
                                                                        </p>
                                                               </div>

                                                               <div className="mt-6 flex justify-center">
                                                                        <button
                                                                                 onClick={() => setIsSharePopupOpen(true)}
                                                                                 className="flex items-center gap-2 text-slate-500 hover:text-slate-800 text-sm font-medium underline"
                                                                        >
                                                                                 <Share2 size={16} /> Share Profile
                                                                        </button>
                                                               </div>

                                                      </div>
                                             </div>

                                    </div>
                           </div>

                           {/* Lightbox Modal for Gallery */}
                           {showGalleryModal && (
                                    <div className="fixed inset-0 z-[100] bg-black text-white flex flex-col">
                                             <div className="flex justify-between items-center p-4">
                                                      <button
                                                               onClick={() => setShowGalleryModal(false)}
                                                               className="p-2 hover:bg-white/10 rounded-full transition-colors flex items-center gap-2 text-sm"
                                                      >
                                                               <ChevronLeft size={20} /> Close
                                                      </button>
                                                      <div className="font-medium">
                                                               {activeImageIndex + 1} / {images.length}
                                                      </div>
                                                      <div className="w-20"></div> {/* Spacer for center alignment */}
                                             </div>

                                             <div className="flex-1 overflow-hidden flex items-center justify-center p-4 relative">
                                                      <button
                                                               onClick={() => setActiveImageIndex((curr) => curr > 0 ? curr - 1 : images.length - 1)}
                                                               className="absolute left-4 p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-md"
                                                      >
                                                               <ChevronLeft size={24} />
                                                      </button>

                                                      <img
                                                               src={images[activeImageIndex]}
                                                               alt={`Gallery ${activeImageIndex}`}
                                                               className="max-h-full max-w-full object-contain"
                                                               onError={(e) => {
                                                                        e.currentTarget.onerror = null;
                                                                        e.currentTarget.src = VENDOR_FALLBACK_IMAGE;
                                                               }}
                                                      />

                                                      <button
                                                               onClick={() => setActiveImageIndex((curr) => curr < images.length - 1 ? curr + 1 : 0)}
                                                               className="absolute right-4 p-3 bg-white/10 hover:bg-white/20 rounded-full backdrop-blur-md"
                                                      >
                                                               <ChevronRight size={24} />
                                                      </button>
                                             </div>
                                    </div>
                           )}

                           {/* Share Popup */}
                           <SharePopup
                                    isOpen={isSharePopupOpen}
                                    onClose={() => setIsSharePopupOpen(false)}
                                    vendorName={vendor.businessName}
                                    vendorDistrict={vendor.location?.district}
                                    vendorPrice={vendor.pricingStartingAt}
                                    slug={vendor.slug}
                                    vendorId={vendor._id}
                           />

                           {/* Quick Booking Modal */}
                           {isBookingModalOpen && (
                                    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
                                             <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl relative">
                                                      <button
                                                               onClick={() => setIsBookingModalOpen(false)}
                                                               className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 transition-colors"
                                                      >
                                                               <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                                               </svg>
                                                      </button>

                                                      <div className="p-6 md:p-8">
                                                               <h3 className="text-xl font-bold text-slate-900 mb-6">
                                                                        Request Booking for <span className="text-[#E51D53]">{vendor.businessName}</span>
                                                               </h3>

                                                               <form onSubmit={handleBookingSubmit} className="space-y-4">
                                                                        <div>
                                                                                 <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
                                                                                 <input
                                                                                          type="text"
                                                                                          required
                                                                                          value={bookingData.name}
                                                                                          onChange={(e) => setBookingData({ ...bookingData, name: e.target.value })}
                                                                                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#E51D53] focus:border-[#E51D53] outline-none"
                                                                                          placeholder="e.g. Rahul Kumar"
                                                                                 />
                                                                        </div>
                                                                        <div>
                                                                                 <label className="block text-sm font-semibold text-slate-700 mb-1">WhatsApp Number</label>
                                                                                 <input
                                                                                          type="tel"
                                                                                          required
                                                                                          pattern="[6-9][0-9]{9}"
                                                                                          title="Please enter a valid 10-digit phone number"
                                                                                          value={bookingData.phone}
                                                                                          onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                                                                                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#E51D53] focus:border-[#E51D53] outline-none"
                                                                                          placeholder="10-digit mobile number"
                                                                                 />
                                                                        </div>
                                                                        <div>
                                                                                 <label className="block text-sm font-semibold text-slate-700 mb-1">Event / Pickup Date</label>
                                                                                 <input
                                                                                          type="date"
                                                                                          required
                                                                                          min={new Date().toISOString().split('T')[0]}
                                                                                          value={bookingData.date}
                                                                                          onChange={(e) => setBookingData({ ...bookingData, date: e.target.value })}
                                                                                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#E51D53] focus:border-[#E51D53] outline-none"
                                                                                 />
                                                                        </div>
                                                                        <div>
                                                                                 <label className="block text-sm font-semibold text-slate-700 mb-1">Pickup Location / City</label>
                                                                                 <input
                                                                                          type="text"
                                                                                          required
                                                                                          value={bookingData.location}
                                                                                          onChange={(e) => setBookingData({ ...bookingData, location: e.target.value })}
                                                                                          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#E51D53] focus:border-[#E51D53] outline-none"
                                                                                          placeholder="e.g. Ara, Bhojpur"
                                                                                 />
                                                                        </div>
                                                                        <button
                                                                                 type="submit"
                                                                                 className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-lg mt-2 transition-colors"
                                                                        >
                                                                                 Send Request
                                                                        </button>
                                                               </form>
                                                      </div>
                                             </div>
                                    </div>
                           )}
                  </div>
         );
}
