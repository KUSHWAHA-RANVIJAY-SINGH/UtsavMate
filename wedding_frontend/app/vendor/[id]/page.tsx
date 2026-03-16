// app/vendor/[id]/page.tsx
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { Vendor } from '../../components/VendorCard';
import ContactActions from '../../components/ContactActions';
import LeadForm from '../../components/LeadForm';
import LightboxGallery from '../../components/LightboxGallery';
import ReviewSection from '../../components/ReviewSection';

// New Components
import HeroSection from '../../components/vendor-profile/HeroSection';
import TabNavigation from '../../components/vendor-profile/TabNavigation';
import VendorHighlights from '../../components/vendor-profile/VendorHighlights';
import PricingSection from '../../components/vendor-profile/PricingSection';
import MobileStickyCTA from '../../components/vendor-profile/MobileStickyCTA';
import VehicleSpecsWidget from '../../components/vendor-profile/VehicleSpecsWidget';
import HallHighlightsWidget from '../../components/vendor-profile/HallHighlightsWidget';
import ShareProfileButton from '../../components/vendor-profile/ShareProfileButton';
import WeddingCardsProfile from '../../components/vendor/profile/WeddingCardsProfile';
import PanditProfile from '../../components/vendor/profile/PanditProfile';
import PhotographyProfile from '../../components/vendor/profile/PhotographyProfile';
import CarVendorProfile from '../../components/CarVendorProfile';
import { Helmet } from 'react-helmet-async';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'https://functionwale.onrender.com';

const CATEGORY_EMOJI: Record<string, string> = {
         'Marriage Hall': '🏛️',
         'Marriage Hall / Lawn': '🏛️',
         'Catering': '🍽️',
         'Car & Vehicle Rent': '🚗',
         'Gol-Gappa/Chaat': '🥘',
         'Ice-Cream Stalls': '🍦',
         'Decoration': '🌸',
         'Band/DJ/Orchestra': '🎺',
         'Makeup Artist': '💄',
         'Photography & Video': '📸',
};

const PLACEHOLDER_COLORS: Record<string, string> = {
         'Marriage Hall': 'from-blue-100 to-blue-200',
         'Marriage Hall / Lawn': 'from-blue-100 to-blue-200',
         'Catering': 'from-orange-100 to-orange-200',
         'Car & Vehicle Rent': 'from-emerald-100 to-emerald-200',
         'Gol-Gappa/Chaat': 'from-yellow-100 to-yellow-200',
         'Ice-Cream Stalls': 'from-pink-100 to-pink-200',
         'Decoration': 'from-rose-100 to-rose-200',
         'Band/DJ/Orchestra': 'from-purple-100 to-purple-200',
         'Makeup Artist': 'from-fuchsia-100 to-fuchsia-200',
         'Photography & Video': 'from-sky-100 to-sky-200',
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

         const title = `${vendor.businessName} - Best ${vendor.serviceCategory} in ${vendor.location.district} | UtsavMate`;
         const description = `Contact ${vendor.businessName} for premium ${vendor.serviceCategory} services in ${vendor.location.district}, Bhojpur. Verified vendor on UtsavMate. Book now for your wedding and special events.`;

         // Specialized View for Wedding Cards
         if (vendor.serviceCategory === 'Wedding Cards & Printing') {
                  return (
                           <>
                                    <Helmet>
                                             <title>{title}</title>
                                             <meta name="description" content={description} />
                                    </Helmet>
                                    <WeddingCardsProfile vendor={vendor} />
                           </>
                  );
         }

         if (vendor.serviceCategory === 'Pandit & Ritual Services') {
                  return (
                           <>
                                    <Helmet>
                                             <title>{title}</title>
                                             <meta name="description" content={description} />
                                    </Helmet>
                                    <PanditProfile vendor={vendor} />
                           </>
                  );
         }

         if (vendor.serviceCategory === 'Car & Vehicle Rent') {
                  return (
                           <>
                                    <Helmet>
                                             <title>{title}</title>
                                             <meta name="description" content={description} />
                                    </Helmet>
                                    <CarVendorProfile vendor={vendor} />
                           </>
                  );
         }

         if (vendor.serviceCategory === 'Photography & Video') {
                  return (
                           <>
                                    <Helmet>
                                             <title>{title}</title>
                                             <meta name="description" content={description} />
                                    </Helmet>
                                    <PhotographyProfile vendor={vendor} />
                           </>
                  );
         }

         const emoji = CATEGORY_EMOJI[vendor.serviceCategory] ?? '🎊';
         const gradient = PLACEHOLDER_COLORS[vendor.serviceCategory] ?? 'from-gray-100 to-gray-200';
         const isHighTicket = vendor.serviceCategory === 'Car & Vehicle Rent' || vendor.serviceCategory === 'Marriage Hall' || vendor.serviceCategory === 'Marriage Hall / Lawn';

         return (
                  <div className="min-h-screen bg-slate-50 relative pb-20 md:pb-12">
                           <Helmet>
                                    <title>{title}</title>
                                    <meta name="description" content={description} />
                           </Helmet>
                           <div className="pt-20"></div>

                           <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                                    {/* Back Link */}
                                    <Link href="/vendors" className="inline-flex items-center text-slate-500 hover:text-amber-600 mb-4 md:mb-6 transition-colors font-medium">
                                             <ArrowLeft size={16} className="mr-2" />
                                             Back to Vendors
                                    </Link>

                                    {/* Hero Section */}
                                    <HeroSection vendor={vendor} emoji={emoji} gradient={gradient} />
                           </div>

                           {/* Sticky Tabs Navigation */}
                           <TabNavigation />

                           <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                                             {/* Left Main Content Column */}
                                             <div className="lg:col-span-2 space-y-12 min-w-0">

                                                      {/* Overview Section */}
                                                      <section id="overview" className="scroll-mt-40">
                                                               <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center pt-2">
                                                                        <CheckCircle size={20} className="mr-2 text-amber-500" />
                                                                        About {vendor.businessName}
                                                               </h2>
                                                               <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8 text-slate-600 leading-relaxed text-[15px] md:text-base break-words overflow-hidden w-full">
                                                                        {vendor.description ? (
                                                                                 <div
                                                                                          className="text-slate-600 space-y-4 [&>p]:leading-relaxed [&>ul]:list-disc [&>ul]:ml-5 [&>ol]:list-decimal [&>ol]:ml-5 [&>strong]:text-slate-800 [&>strong]:font-bold break-words whitespace-normal"
                                                                                          dangerouslySetInnerHTML={{ __html: vendor.description }}
                                                                                 />
                                                                        ) : (
                                                                                 <span className="italic text-slate-400">
                                                                                          This vendor hasn&apos;t provided a description yet. Please contact them directly for more details about their services.
                                                                                 </span>
                                                                        )}
                                                               </div>
                                                      </section>

                                                      {/* Vehicle Specifications Section (Conditional) */}
                                                      {vendor.serviceCategory === 'Car & Vehicle Rent' && vendor.vehicleDetails && (
                                                               <section id="specs" className="scroll-mt-40 pt-2">
                                                                        <VehicleSpecsWidget vehicleDetails={vendor.vehicleDetails} />
                                                               </section>
                                                      )}

                                                      {/* Hall Specification Section (Conditional) */}
                                                      {(vendor.serviceCategory === 'Marriage Hall' || vendor.serviceCategory === 'Marriage Hall / Lawn') && vendor.hallDetails && (
                                                               <section id="specs" className="scroll-mt-40 pt-2">
                                                                        <HallHighlightsWidget hallDetails={vendor.hallDetails} />
                                                               </section>
                                                      )}

                                                      {/* Services Section */}
                                                      <section id="services" className="scroll-mt-40 pt-2">
                                                               <VendorHighlights vendor={vendor} />
                                                      </section>

                                                      {/* Gallery Section */}
                                                      <section id="gallery" className="scroll-mt-40 pt-2">
                                                               <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
                                                                        <LightboxGallery images={vendor.portfolioImages} />
                                                               </div>
                                                      </section>

                                                      {/* Pricing Section */}
                                                      <section id="pricing" className="scroll-mt-40 pt-2">
                                                               <PricingSection
                                                                        pricingStartingAt={vendor.pricingStartingAt}
                                                                        pricingType={vendor.pricingType}
                                                                        category={vendor.serviceCategory}
                                                                        vegPlatePrice={vendor.vegPlatePrice}
                                                                        nonVegPlatePrice={vendor.nonVegPlatePrice}
                                                                        vehiclePricing={vendor.vehiclePricing}
                                                               />
                                                      </section>

                                                      {/* Reviews Section */}
                                                      <section id="reviews" className="scroll-mt-40 pt-2">
                                                               <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
                                                                        <ReviewSection vendorId={vendor._id} vendorName={vendor.businessName} />
                                                               </div>
                                                      </section>

                                             </div>

                                             {/* Right Sidebar Column */}
                                             <div className="lg:col-span-1 hidden md:block">
                                                      <div className="sticky top-[150px] space-y-6">
                                                               <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                                                                        <ContactActions
                                                                                 vendorId={vendor._id}
                                                                                 vendorName={vendor.businessName}
                                                                                 vendorPhone={vendor.phone}
                                                                                 vendorOwner={vendor.ownerName}
                                                                                 vendorCategory={vendor.serviceCategory}
                                                                        />
                                                                        <div className="mt-4 pt-4 border-t border-slate-100">
                                                                                 <ShareProfileButton
                                                                                          vendorName={vendor.businessName}
                                                                                          vendorDistrict={vendor.location.district}
                                                                                          vendorPrice={vendor.pricingStartingAt}
                                                                                          slug={vendor.slug}
                                                                                          vendorId={vendor._id}
                                                                                          className="w-full"
                                                                                 />
                                                                        </div>
                                                               </div>

                                                               {isHighTicket ? (
                                                                        <div className="mt-6">
                                                                                 <LeadForm vendorId={vendor._id} vendorName={vendor.businessName} isHighTicket={true} />
                                                                        </div>
                                                               ) : (
                                                                        <div className="bg-slate-800 rounded-2xl p-6 text-white text-center shadow-md border border-slate-700">
                                                                                 <h4 className="font-bold text-amber-400 mb-2">Book via UtsavMate</h4>
                                                                                 <p className="text-sm text-slate-300 leading-relaxed">
                                                                                          Trusted by thousands of families for their special occasions. Secure & verify.
                                                                                 </p>
                                                                        </div>
                                                               )}
                                                      </div>
                                             </div>

                                    </div>
                           </div>

                           {/* Mobile Sticky CTA */}
                           <MobileStickyCTA
                                    vendorPhone={vendor.phone}
                                    vendorId={vendor._id}
                                    vendorName={vendor.businessName}
                                    vendorCategory={vendor.serviceCategory}
                           />
                  </div>
         );
}
