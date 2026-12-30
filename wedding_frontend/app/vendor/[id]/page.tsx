import { Metadata } from 'next';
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
import DecorationProfile from '../../components/vendor/profile/DecorationProfile';
import CarVendorProfile from '../../components/CarVendorProfile';
import { getCategoryEmoji, getCategoryGradient, siteConfig, formatLocation, hasRealVendorPhoto, toWhatsAppUrl } from '@/lib/constants';
import { sanitizeHtml } from '@/lib/sanitize';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? siteConfig.API_BASE;

async function getVendor(id: string): Promise<Vendor | null> {
         try {
                  let fetchUrl = API_BASE;
                  if (typeof window === 'undefined' && fetchUrl.includes('localhost')) {
                           fetchUrl = fetchUrl.replace('localhost', '127.0.0.1');
                  }
                  const res = await fetch(`${fetchUrl}/api/vendors/${id}`, {
                           next: { revalidate: 60 },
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

function getVendorSeoDetails(vendor: Vendor) {
         const rawArea = vendor.location?.block || vendor.location?.village || '';
         const cleanArea = rawArea.split(',')[0].trim();
         const locationPhrase = cleanArea && !/^ara(h)?$/i.test(cleanArea)
                  ? `${cleanArea}, Ara`
                  : 'Ara, Bhojpur';
         const coverImage = hasRealVendorPhoto(vendor.portfolioImages, vendor.needsPhotos)
                  ? vendor.portfolioImages[0]
                  : 'https://utsavmate.in/images/indian-wedding-hero.jpg';
         const title = `${vendor.businessName} - ${vendor.serviceCategory} in ${locationPhrase} | UtsavMate`;
         const hasRating = (vendor.rating || 0) > 0 && (vendor.reviewCount || 0) > 0;
         const description = hasRating
                  ? `Rated ${vendor.rating.toFixed(1)}★ (${vendor.reviewCount} reviews). Book ${vendor.businessName} for ${vendor.serviceCategory} in ${locationPhrase}, Bihar. Get free quotes on UtsavMate.`
                  : `Book ${vendor.businessName} for ${vendor.serviceCategory} in ${locationPhrase}, Bihar. Direct WhatsApp booking & local quotes on UtsavMate.`;

         return { cleanArea, locationPhrase, coverImage, title, description, hasRating };
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
         const resolvedParams = await params;
         const vendor = await getVendor(resolvedParams.id);

         if (!vendor) {
                  return {
                           title: { absolute: 'Vendor Not Found | UtsavMate' },
                  };
         }

         const { title, description, coverImage } = getVendorSeoDetails(vendor);
         const canonicalPath = `/vendor/${vendor.slug || vendor._id}`;

         return {
                  title: { absolute: title },
                  description,
                  alternates: {
                           canonical: canonicalPath,
                  },
                  openGraph: {
                           type: 'website',
                           title,
                           description,
                           url: `https://utsavmate.in${canonicalPath}`,
                           siteName: 'UtsavMate',
                           images: [{ url: coverImage, alt: vendor.businessName }],
                  },
         };
}

export default async function VendorDetailsPage({ params }: { params: Promise<{ id: string }> }) {
         const resolvedParams = await params;
         const vendor = await getVendor(resolvedParams.id);

         if (!vendor) {
                  notFound();
         }

         const { cleanArea, coverImage, description, hasRating } = getVendorSeoDetails(vendor);
         const vendorUrl = `https://utsavmate.in/vendor/${vendor.slug || vendor._id}`;
         const normalizedPhone = vendor.phone
                  ? vendor.phone.startsWith('+')
                           ? vendor.phone
                           : `+91${vendor.phone.replace(/\D/g, '').slice(-10)}`
                  : undefined;

         const jsonLd: Record<string, unknown> = {
                  '@context': 'https://schema.org',
                  '@type': 'LocalBusiness',
                  '@id': vendorUrl,
                  name: vendor.businessName,
                  description,
                  url: vendorUrl,
                  image: coverImage,
                  ...(normalizedPhone ? { telephone: normalizedPhone } : {}),
                  address: {
                           '@type': 'PostalAddress',
                           streetAddress: formatLocation(
                                    vendor.location?.village,
                                    vendor.location?.block,
                                    vendor.location?.district
                           ),
                           addressLocality: cleanArea || 'Ara',
                           addressRegion: 'Bihar',
                           addressCountry: 'IN',
                  },
                  areaServed: [
                           { '@type': 'City', name: 'Ara' },
                           { '@type': 'AdministrativeArea', name: 'Bhojpur, Bihar' },
                  ],
                  ...(vendor.pricingStartingAt && vendor.pricingStartingAt > 0
                           ? { priceRange: `₹${vendor.pricingStartingAt.toLocaleString('en-IN')}+` }
                           : {}),
         };

         if (hasRating) {
                  jsonLd.aggregateRating = {
                           '@type': 'AggregateRating',
                           ratingValue: Number(vendor.rating.toFixed(1)),
                           reviewCount: vendor.reviewCount,
                           bestRating: 5,
                           worstRating: 1,
                  };
         }

         const jsonLdScript = (
                  <script
                           type="application/ld+json"
                           dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                  />
         );

         // Specialized View for Wedding Cards
         if (vendor.serviceCategory === 'Wedding Cards & Printing') {
                  return (
                           <>
                                    {jsonLdScript}
                                    <WeddingCardsProfile vendor={vendor} />
                           </>
                  );
         }

         if (vendor.serviceCategory === 'Pandit & Ritual Services') {
                  return (
                           <>
                                    {jsonLdScript}
                                    <PanditProfile vendor={vendor} />
                           </>
                  );
         }

         if (vendor.serviceCategory === 'Car & Vehicle Rent') {
                  return (
                           <>
                                    {jsonLdScript}
                                    <CarVendorProfile vendor={vendor} />
                           </>
                  );
         }

         if (vendor.serviceCategory === 'Decoration') {
                  return (
                           <>
                                    {jsonLdScript}
                                    <DecorationProfile vendor={vendor} />
                           </>
                  );
         }

         if (vendor.serviceCategory === 'Photography & Video') {
                  return (
                           <>
                                    {jsonLdScript}
                                    <PhotographyProfile vendor={vendor} />
                           </>
                  );
         }

         const emoji = getCategoryEmoji(vendor.serviceCategory);
         const gradient = getCategoryGradient(vendor.serviceCategory);
         const safeDescription = sanitizeHtml(vendor.description);
         const isHighTicket = vendor.serviceCategory === 'Car & Vehicle Rent' || vendor.serviceCategory === 'Marriage Hall' || vendor.serviceCategory === 'Marriage Hall / Lawn';

         return (
                  <div className="min-h-screen bg-slate-50 relative pb-20 md:pb-12">
                           {jsonLdScript}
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
                                                                        {safeDescription ? (
                                                                                 <div
                                                                                          className="text-slate-600 space-y-4 [&>p]:leading-relaxed [&>ul]:list-disc [&>ul]:ml-5 [&>ol]:list-decimal [&>ol]:ml-5 [&>strong]:text-slate-800 [&>strong]:font-bold break-words whitespace-normal"
                                                                                          dangerouslySetInnerHTML={{ __html: safeDescription }}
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

                                                      {/* Mobile Lead Form for high-ticket categories */}
                                                      {isHighTicket && (
                                                               <section id="quote" className="md:hidden scroll-mt-40 pt-2">
                                                                        <LeadForm vendorId={vendor._id} vendorName={vendor.businessName} isHighTicket={true} />
                                                               </section>
                                                      )}

                                                      {/* Reviews Section */}
                                                      <section id="reviews" className="scroll-mt-40 pt-2">
                                                               <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 md:p-8">
                                                                        <ReviewSection vendorId={vendor._id} vendorName={vendor.businessName} />
                                                               </div>
                                                      </section>

                                                      {vendor.isClaimed === false && (
                                                               <div className="rounded-2xl border border-amber-200/70 bg-amber-50/50 px-5 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs sm:text-sm text-slate-600">
                                                                        <span>Own this business? Update photos, pricing &amp; unlock a Verified badge.</span>
                                                                        <a
                                                                                 href={toWhatsAppUrl(siteConfig.supportPhone, `Hi, I want to claim my UtsavMate listing: ${vendor.businessName}`)}
                                                                                 target="_blank"
                                                                                 rel="noopener noreferrer"
                                                                                 className="font-semibold text-amber-700 hover:text-amber-800 underline underline-offset-2 whitespace-nowrap"
                                                                        >
                                                                                 Claim &amp; verify your profile &rarr;
                                                                        </a>
                                                               </div>
                                                      )}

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
                                                                                          vendorDistrict={vendor.location?.district || 'Bhojpur'}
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
                                                                                 <h4 className="font-bold text-amber-400 mb-2">Direct WhatsApp Booking</h4>
                                                                                 <p className="text-sm text-slate-300 leading-relaxed">
                                                                                          Connect directly with local wedding providers in Ara &amp; Bhojpur. Free quotes, zero hidden commission.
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
