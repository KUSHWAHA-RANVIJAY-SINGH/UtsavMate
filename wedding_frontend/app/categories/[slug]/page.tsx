import { notFound } from 'next/navigation';
import WeddingCardsCategoryView from '../../components/WeddingCardsCategoryView';
import CarRentalCategoryView from '../../components/CarRentalCategoryView';
import PanditCategoryView from '../../components/PanditCategoryView';
import { Vendor } from '../../components/VendorCard';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'https://functionwale.onrender.com';

async function getVendorsByCategory(categoryName: string): Promise<Vendor[]> {
         try {
                  const res = await fetch(`${API_BASE}/api/vendors?category=${encodeURIComponent(categoryName)}&limit=50`, {
                           cache: 'no-store'
                  });
                  if (!res.ok) return [];
                  const data = await res.json();
                  return data.vendors || [];
         } catch (error) {
                  console.error('Error fetching vendors by category:', error);
                  return [];
         }
}

// Map slugs to display names for generic view or matching
const SLUG_TO_CATEGORY: Record<string, string> = {
         'wedding-cards-printing': 'Wedding Cards & Printing',
         'marriage-hall-lawn': 'Marriage Hall / Lawn',
         'catering': 'Catering',
         'decoration': 'Decoration',
         'photography-video': 'Photography & Video',
         'makeup-artist': 'Makeup Artist',
         'car-vehicle-rent': 'Car & Vehicle Rent',
         'pandit-ritual-services': 'Pandit & Ritual Services',
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<import('next').Metadata> {
         const { slug } = await params;
         const categoryName = SLUG_TO_CATEGORY[slug] || 'Wedding Services';
         
         return {
                  title: `${categoryName} in Ara & Bhojpur | UtsavMate`,
                  description: `Find the best ${categoryName} in Ara, Bihar. Compare verified vendors, check portfolios, and book the perfect ${categoryName} for your wedding.`,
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

         // Generic View or redirection for other categories
         const categoryName = SLUG_TO_CATEGORY[slug];
         if (!categoryName) {
                  // If we don't recognize the slug, try to find a match or 404
                  notFound();
         }

         // For now, redirect others to the main /vendors page with filter or show a generic view
         // Given Task 1 says "Else -> Render <GenericCategoryView />"
         // Let's implement a simple GenericCategoryView inline or as a small component
         const vendorsMap = await getVendorsByCategory(categoryName);

         return (
                  <GenericCategoryView
                           categoryName={categoryName}
                           vendors={vendorsMap}
                  />
         );
}

function GenericCategoryView({ categoryName, vendors }: { categoryName: string, vendors: Vendor[] }) {
         return (
                  <div className="min-h-screen bg-slate-50 pt-24 pb-12">
                           <div className="max-w-7xl mx-auto px-4">
                                    <div className="mb-12 text-center">
                                             <h1 className="text-4xl font-bold text-slate-900 mb-4">{categoryName}</h1>
                                             <div className="w-20 h-1 bg-amber-500 mx-auto rounded-full"></div>
                                    </div>

                                    {vendors.length > 0 ? (
                                             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                                      {vendors.map((vendor) => (
                                                               <div key={vendor._id} className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                                                                        <h3 className="font-bold">{vendor.businessName}</h3>
                                                                        <p className="text-sm text-slate-500">{vendor.location.district}</p>
                                                                        <a href={`/vendor/${vendor._id}`} className="text-amber-600 font-medium text-sm mt-2 block">View Profile →</a>
                                                               </div>
                                                      ))}
                                             </div>
                                    ) : (
                                             <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200">
                                                      <p className="text-slate-400 italic">No vendors found in this category yet.</p>
                                             </div>
                                    )}
                           </div>
                  </div>
         );
}
