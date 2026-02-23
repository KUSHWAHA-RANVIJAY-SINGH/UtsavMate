// app/vendor/[id]/page.tsx
import { MapPin, Phone, Star, Shield, ArrowLeft, Image as ImageIcon, CheckCircle, MessageCircle, BadgeCheck } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Vendor } from '../../components/VendorCard';
import ContactActions from '../../components/ContactActions';
import WishlistButton from '../../components/WishlistButton';
import LightboxGallery from '../../components/LightboxGallery';
import ReviewSection from '../../components/ReviewSection';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'https://functionwale.onrender.com';

const CATEGORY_EMOJI: Record<string, string> = {
         'Marriage Hall': '🏛️',
         'Catering': '🍽️',
         'Gol-Gappa/Chaat': '🥘',
         'Ice-Cream Stalls': '🍦',
         'Decoration': '🌸',
         'Band/DJ/Orchestra': '🎺',
         'Makeup Artist': '💄',
         'Photography & Video': '📸',
         'Clothes on Rent': '👗',
};

const PLACEHOLDER_COLORS: Record<string, string> = {
         'Marriage Hall': 'from-blue-100 to-blue-200',
         'Catering': 'from-orange-100 to-orange-200',
         'Gol-Gappa/Chaat': 'from-yellow-100 to-yellow-200',
         'Ice-Cream Stalls': 'from-pink-100 to-pink-200',
         'Decoration': 'from-rose-100 to-rose-200',
         'Band/DJ/Orchestra': 'from-purple-100 to-purple-200',
         'Makeup Artist': 'from-fuchsia-100 to-fuchsia-200',
         'Photography & Video': 'from-sky-100 to-sky-200',
         'Clothes on Rent': 'from-emerald-100 to-emerald-200',
};



async function getVendor(id: string): Promise<Vendor | null> {
         try {
                  const res = await fetch(`${API_BASE}/api/vendors/${id}`, {
                           cache: 'no-store' // Fresh data every request
                  });
                  if (!res.ok) {
                           if (res.status === 404) return null;
                           throw new Error('Failed to fetch vendor details');
                  }
                  return await res.json();
         } catch (error) {
                  console.error('Error fetching vendor:', error);
                  return null;
         }
}

export default async function VendorDetailsPage({ params }: { params: Promise<{ id: string }> }) {
         const resolvedParams = await params;
         const vendor = await getVendor(resolvedParams.id);

         if (!vendor) {
                  notFound();
         }

         const emoji = CATEGORY_EMOJI[vendor.serviceCategory] ?? '🎊';
         const gradient = PLACEHOLDER_COLORS[vendor.serviceCategory] ?? 'from-gray-100 to-gray-200';
         const locationStr = [vendor.location.village, vendor.location.block, vendor.location.district]
                  .filter(Boolean)
                  .join(', ');



         return (
                  <div className="min-h-screen bg-slate-50 pt-20 pb-12">
                           <div className="max-w-5xl mx-auto px-4 mt-8">
                                    {/* Back Link */}
                                    <Link href="/vendors" className="inline-flex items-center text-slate-500 hover:text-amber-600 mb-6 transition-colors">
                                             <ArrowLeft size={16} className="mr-2" />
                                             Back to Vendors
                                    </Link>

                                    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                                             {/* Header Image */}
                                             <div className={`relative h-64 md:h-96 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
                                                      {vendor.portfolioImages && vendor.portfolioImages.length > 0 ? (
                                                               // eslint-disable-next-line @next/next/no-img-element
                                                               <img
                                                                        src={vendor.portfolioImages[0]}
                                                                        alt={vendor.businessName}
                                                                        className="w-full h-full object-cover object-center"
                                                               />
                                                      ) : (
                                                               <span className="text-8xl md:text-9xl drop-shadow-md">{emoji}</span>
                                                      )}

                                                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>

                                                      {vendor.isPremium && (
                                                               <span className="absolute top-4 left-4 badge-premium shadow-lg backdrop-blur-md bg-white/20 border border-white/30 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center">
                                                                        <Shield size={14} className="mr-1 text-amber-300" /> Premium
                                                               </span>
                                                      )}

                                                      <div className="absolute top-4 right-4">
                                                               <WishlistButton vendorId={vendor._id} size={24} className="shadow-lg backdrop-blur-md hover:scale-105" />
                                                      </div>

                                                      <div className="absolute bottom-6 left-6 right-6 text-white">
                                                               <span className="inline-block px-3 py-1 rounded-md bg-white/20 backdrop-blur-md border border-white/20 text-sm font-bold mb-3">
                                                                        {vendor.serviceCategory}
                                                               </span>
                                                               <div className="flex items-center gap-3 mb-2">
                                                                        <h1 className="text-3xl md:text-5xl font-display font-bold shadow-sm inline-flex items-center">
                                                                                 {vendor.businessName}
                                                                                 {vendor.isVerified && (
                                                                                          <BadgeCheck className="text-blue-400 fill-white ml-3 drop-shadow-sm flex-shrink-0" size={32} />
                                                                                 )}
                                                                        </h1>
                                                               </div>
                                                               <div className="flex flex-wrap items-center gap-4 text-white/90 text-sm md:text-base">
                                                                        <span className="flex items-center">
                                                                                 <MapPin size={16} className="mr-1 text-amber-400" /> {locationStr || 'Bhojpur'}
                                                                        </span>
                                                                        {vendor.reviewCount > 0 && (
                                                                                 <span className="flex items-center">
                                                                                          <Star size={16} className="mr-1 text-amber-400 fill-amber-400" />
                                                                                          {vendor.rating.toFixed(1)} ({vendor.reviewCount} reviews)
                                                                                 </span>
                                                                        )}
                                                               </div>
                                                      </div>
                                             </div>

                                             {/* Content Area */}
                                             <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8">

                                                      {/* Left Column (Main Details) */}
                                                      <div className="md:col-span-2 space-y-8">
                                                               {/* About */}
                                                               <section>
                                                                        <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                                                                                 <CheckCircle size={20} className="mr-2 text-amber-500" />
                                                                                 About {vendor.businessName}
                                                                        </h2>
                                                                        <div className="text-slate-600 leading-relaxed whitespace-pre-line">
                                                                                 {vendor.description || (
                                                                                          <span className="italic text-slate-400">
                                                                                                   This vendor hasn't provided a description yet. Please contact them directly for more details about their services.
                                                                                          </span>
                                                                                 )}
                                                                        </div>
                                                               </section>

                                                               {/* Portfolio Images Gallery */}
                                                               {vendor.portfolioImages && vendor.portfolioImages.length > 1 && (
                                                                        <LightboxGallery images={vendor.portfolioImages.slice(1)} />
                                                               )}

                                                               {/* Customer Reviews Section */}
                                                               <section className="mt-12 pt-8 border-t border-slate-200">
                                                                        <ReviewSection vendorId={vendor._id} vendorName={vendor.businessName} />
                                                               </section>
                                                      </div>

                                                      {/* Right Column (Contact & Pricing Card) */}
                                                      <div className="md:col-span-1">
                                                               <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 md:sticky md:top-24">
                                                                        {/* Pricing */}
                                                                        <div className="mb-6 pb-6 border-b border-slate-200 text-center">
                                                                                 <p className="text-sm text-slate-500 uppercase tracking-wider font-semibold mb-1">Starting At</p>
                                                                                 {vendor.pricingStartingAt > 0 ? (
                                                                                          <p className="text-3xl font-bold text-slate-900">
                                                                                                   ₹{vendor.pricingStartingAt.toLocaleString('en-IN')}
                                                                                          </p>
                                                                                 ) : (
                                                                                          <p className="text-lg font-medium text-slate-600 italic mt-2">Price on Request</p>
                                                                                 )}
                                                                        </div>

                                                                        {/* Services Provided */}
                                                                        {(vendor.servicesProvided && vendor.servicesProvided.length > 0) ? (
                                                                                 <div className="mb-6 pb-6 border-b border-slate-200">
                                                                                          <h3 className="font-bold text-slate-800 text-sm mb-3">Services Provided:</h3>
                                                                                          <ul className="space-y-2 text-sm">
                                                                                                   {vendor.servicesProvided.map((service, idx) => (
                                                                                                            <li key={idx} className="flex items-start text-slate-700">
                                                                                                                     <span className="mr-2 mt-0.5">✅</span>
                                                                                                                     <span className="font-medium">{service}</span>
                                                                                                            </li>
                                                                                                   ))}
                                                                                          </ul>
                                                                                 </div>
                                                                        ) : (
                                                                                 <div className="mb-6 pb-6 border-b border-slate-200">
                                                                                          <h3 className="font-bold text-slate-800 text-sm mb-3">Services Included:</h3>
                                                                                          <p className="text-sm text-slate-500 italic flex items-center gap-2">
                                                                                                   <CheckCircle size={14} className="text-green-500" /> Basic services included
                                                                                          </p>
                                                                                 </div>
                                                                        )}

                                                               </div>

                                                               {/* Contact Details & Actions */}
                                                               <div className="flex flex-col gap-3 mt-4">
                                                                        <ContactActions
                                                                                 vendorId={vendor._id}
                                                                                 vendorName={vendor.businessName}
                                                                                 vendorPhone={vendor.phone}
                                                                                 vendorOwner={vendor.ownerName}
                                                                        />
                                                               </div>
                                                      </div>
                                             </div>

                                    </div>
                           </div>
                  </div>
         );
}
