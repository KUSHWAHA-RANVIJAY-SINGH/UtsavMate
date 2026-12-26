import { notFound } from 'next/navigation';
import Link from 'next/link';
import WeddingCardsCategoryView from '../../components/WeddingCardsCategoryView';
import CarRentalCategoryView from '../../components/CarRentalCategoryView';
import PanditCategoryView from '../../components/PanditCategoryView';
import PhotographyCategoryView from '../../components/PhotographyCategoryView';
import VendorCard, { Vendor } from '../../components/VendorCard';
import { SLUG_TO_CATEGORY, siteConfig } from '@/lib/constants';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? siteConfig.API_BASE;

async function getVendorsByCategory(categoryName: string): Promise<Vendor[]> {
         try {
                  const res = await fetch(
                           `${API_BASE}/api/vendors?category=${encodeURIComponent(categoryName)}&limit=50`,
                           { next: { revalidate: 60 } }
                  );
                  if (!res.ok) return [];
                  const data = await res.json();
                  return data.vendors || [];
         } catch (error) {
                  console.error('Error fetching vendors by category:', error);
                  return [];
         }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<import('next').Metadata> {
         const { slug } = await params;
         const categoryName = SLUG_TO_CATEGORY[slug];

         if (!categoryName) {
                  return {
                           title: 'Category Not Found',
                  };
         }

         const title = `Best ${categoryName} in Ara & Bhojpur | UtsavMate`;
         const description = `Compare top verified ${categoryName} providers in Ara and Bhojpur, Bihar. Check portfolios, ratings, and request free wedding quotes on UtsavMate.`;

         return {
                  title: { absolute: title },
                  description,
                  alternates: {
                           canonical: `/categories/${slug}`,
                  },
                  openGraph: {
                           type: 'website',
                           title,
                           description,
                           url: `https://utsavmate.in/categories/${slug}`,
                           siteName: 'UtsavMate',
                           images: [
                                    {
                                             url: '/images/indian-wedding-hero.jpg',
                                             alt: title,
                                    },
                           ],
                  },
         };
}

export default async function CategoryDynamicPage({ params }: { params: Promise<{ slug: string }> }) {
         const { slug } = await params;

         if (slug === 'wedding-cards-printing') {
                  const vendors = await getVendorsByCategory('Wedding Cards & Printing');
                  return <WeddingCardsCategoryView vendors={vendors} />;
         }

         if (slug === 'car-vehicle-rent') {
                  const vendors = await getVendorsByCategory('Car & Vehicle Rent');
                  return <CarRentalCategoryView vendors={vendors} />;
         }

         if (slug === 'pandit-ritual-services') {
                  const vendors = await getVendorsByCategory('Pandit & Ritual Services');
                  return <PanditCategoryView vendors={vendors} />;
         }

         if (slug === 'photography-video') {
                  const vendors = await getVendorsByCategory('Photography & Video');
                  return <PhotographyCategoryView vendors={vendors} />;
         }

         const categoryName = SLUG_TO_CATEGORY[slug];
         if (!categoryName) {
                  notFound();
         }

         const vendors = await getVendorsByCategory(categoryName);

         return <GenericCategoryView categoryName={categoryName} vendors={vendors} />;
}

function GenericCategoryView({ categoryName, vendors }: { categoryName: string; vendors: Vendor[] }) {
         return (
                  <div className="min-h-screen bg-slate-50 pt-14 pb-16">
                           <div className="max-w-7xl mx-auto px-4">
                                    <div className="mb-10 text-center">
                                             <span className="text-amber-600 font-semibold uppercase tracking-wider text-xs">
                                                      Ara &amp; Bhojpur Wedding Directory
                                             </span>
                                             <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mt-2 mb-4">
                                                      {categoryName}
                                             </h1>
                                             <p className="text-slate-500 max-w-2xl mx-auto">
                                                      Compare verified {categoryName} providers across Ara and Bhojpur, check transparent starting prices, and request free quotes.
                                             </p>
                                             <div className="w-20 h-1 bg-amber-500 mx-auto mt-5 rounded-full"></div>
                                             <div className="mt-6 flex flex-wrap justify-center gap-3">
                                                      <Link
                                                               href={`/vendors?category=${encodeURIComponent(categoryName)}`}
                                                               className="btn-outline text-sm"
                                                      >
                                                               Filter by Block / Price →
                                                      </Link>
                                                      <Link href="/plan-wedding" className="btn-gold text-sm">
                                                               Get Free Quotes
                                                      </Link>
                                             </div>
                                    </div>

                                    {vendors.length > 0 ? (
                                             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                                      {vendors.map((vendor) => (
                                                               <VendorCard key={vendor._id} vendor={vendor} />
                                                      ))}
                                             </div>
                                    ) : (
                                             <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200 max-w-xl mx-auto px-6">
                                                      <div className="text-5xl mb-4">🎊</div>
                                                      <h2 className="text-xl font-bold text-slate-800 mb-2">
                                                               Vendors onboarding for {categoryName}
                                                      </h2>
                                                      <p className="text-slate-500 mb-6 text-sm">
                                                               Tell us your event date and budget — our local team in Ara will connect you with trusted providers directly.
                                                      </p>
                                                      <Link href="/plan-wedding" className="btn-gold">
                                                               Request Free Quotes
                                                      </Link>
                                             </div>
                                    )}
                           </div>
                  </div>
         );
}
