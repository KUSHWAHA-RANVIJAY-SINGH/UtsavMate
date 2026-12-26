'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Heart, Search, Loader2, Share2 } from 'lucide-react';
import VendorCard, { Vendor } from '../components/VendorCard';
import { siteConfig } from '@/lib/constants';

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? siteConfig.API_BASE;

export default function SavedPage() {
         const [savedVendors, setSavedVendors] = useState<Vendor[]>([]);
         const [isLoading, setIsLoading] = useState(true);

         useEffect(() => {
                  const fetchVendors = async () => {
                           try {
                                    const wishlistStr = localStorage.getItem('UtsavMate_wishlist');
                                    const wishlist: string[] = wishlistStr ? JSON.parse(wishlistStr) : [];

                                    if (wishlist.length === 0) {
                                             setSavedVendors([]);
                                             setIsLoading(false);
                                             return;
                                    }

                                    const idsQuery = wishlist.join(',');
                                    const res = await fetch(`${API_BASE}/api/vendors?ids=${idsQuery}&limit=100`);
                                    if (res.ok) {
                                             const data = await res.json();
                                             setSavedVendors(data.vendors || []);
                                    }
                           } catch (error) {
                                    console.error('Failed to fetch saved vendors:', error);
                           } finally {
                                    setIsLoading(false);
                           }
                  };

                  fetchVendors();

                  const handleStorageChange = (e: StorageEvent) => {
                           if (e.key === 'UtsavMate_wishlist') {
                                    fetchVendors();
                           }
                  };
                  window.addEventListener('storage', handleStorageChange);
                  return () => window.removeEventListener('storage', handleStorageChange);
         }, []);

         const handleShareShortlist = () => {
                  if (savedVendors.length === 0) return;
                  const lines = savedVendors.map(
                           (v, idx) =>
                                    `${idx + 1}. *${v.businessName}* (${v.serviceCategory}) - https://utsavmate.in/vendor/${v.slug || v._id}`
                  );
                  const message = `💍 *My Shortlisted Wedding Vendors on UtsavMate:*\n\n${lines.join('\n')}`;
                  window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
         };

         return (
                  <div className="min-h-[calc(100vh-64px)] bg-slate-50">
                           <main className="max-w-7xl mx-auto px-4 py-12 md:py-20">
                                    <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                                             <div>
                                                      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 flex items-center gap-3">
                                                               <Heart className="text-rose-500 fill-rose-50" size={32} />
                                                               Saved Vendors
                                                      </h1>
                                                      <p className="text-slate-500 mt-2">
                                                               Vendors you&apos;ve shortlisted for your event.
                                                      </p>
                                             </div>

                                             {savedVendors.length > 0 && (
                                                      <button
                                                               type="button"
                                                               onClick={handleShareShortlist}
                                                               className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm transition-colors self-start sm:self-auto"
                                                      >
                                                               <Share2 size={16} />
                                                               Share Shortlist on WhatsApp
                                                      </button>
                                             )}
                                    </div>

                                    {isLoading ? (
                                             <div className="flex justify-center items-center py-20">
                                                      <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
                                             </div>
                                    ) : savedVendors.length > 0 ? (
                                             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                                      {savedVendors.map((vendor) => (
                                                               <VendorCard key={vendor._id} vendor={vendor} />
                                                      ))}
                                             </div>
                                    ) : (
                                             <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 md:p-20 text-center">
                                                      <div className="w-24 h-24 bg-rose-50 rounded-full flex items-center justify-center mx-auto mb-6">
                                                               <Heart className="text-rose-300" size={48} />
                                                      </div>
                                                      <h2 className="text-2xl font-bold text-slate-800 mb-3 hover:text-rose-600 transition-colors">
                                                               Your wishlist is empty
                                                      </h2>
                                                      <p className="text-slate-500 max-w-md mx-auto mb-8 text-lg">
                                                               You haven&apos;t saved any vendors yet. Start exploring and hit the heart icon to save your favorites here for easy access later.
                                                      </p>
                                                      <Link
                                                               href="/vendors"
                                                               className="btn-gold py-3 px-8 shadow-lg shadow-amber-500/30 hover:scale-105"
                                                      >
                                                               <Search className="mr-2" size={20} />
                                                               Explore Vendors
                                                      </Link>
                                             </div>
                                    )}
                           </main>
                  </div>
         );
}
