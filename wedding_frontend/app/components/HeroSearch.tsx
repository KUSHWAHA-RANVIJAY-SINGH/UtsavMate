// app/components/HeroSearch.tsx – Client component: category + block dropdown search for Hero
'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function HeroSearch() {
         const router = useRouter();
         const [categories, setCategories] = useState<string[]>([
                  'Marriage Hall / Lawn', 'Catering', 'Car & Vehicle Rent',
                  'Gol-Gappa / Chaat Counter', 'Ice-Cream / Sweets Stall', 'Decoration',
                  'Band / DJ / Orchestra', 'Makeup Artist', 'Photography & Video'
         ]);
         const [blocks, setBlocks] = useState<string[]>([
                  'Ara', 'Sandesh', 'Shahpur', 'Koilwar', 'Tarari', 'Piro', 'Jagdishpur', 'Bihiya'
         ]);

         const [selectedCategory, setSelectedCategory] = useState('');
         const [selectedLocation, setSelectedLocation] = useState('');

         useEffect(() => {
                  const fetchFilters = async () => {
                           try {
                                    const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'https://functionwale.onrender.com';
                                    const res = await fetch(`${API_BASE}/api/vendors/filters`);
                                    if (res.ok) {
                                             const data = await res.json();
                                             if (data.categories?.length) {
                                                      setCategories(prev => Array.from(new Set([...prev, ...data.categories])));
                                             }
                                             if (data.locations?.length) {
                                                      setBlocks(prev => Array.from(new Set([...prev, ...data.locations])));
                                             }
                                    }
                           } catch (error) {
                                    console.error('Failed to fetch filter options:', error);
                           }
                  };
                  fetchFilters();
         }, []);

         const handleSearch = () => {
                  const query = new URLSearchParams();
                  if (selectedCategory) query.append('category', selectedCategory);
                  if (selectedLocation) query.append('location', selectedLocation);
                  router.push(`/vendors?${query.toString()}`);
         };

         return (
                  <div className="max-w-2xl mx-auto bg-white/95 backdrop-blur-sm rounded-2xl md:rounded-full shadow-2xl p-2 md:pl-6 flex flex-col md:flex-row items-stretch md:items-center gap-2 border border-white/20">
                           <div className="flex-1 flex items-center gap-2 min-h-[48px] border-b md:border-b-0 md:border-r border-slate-100 px-2 md:px-0">
                                    <span className="text-xl">🎊</span>
                                    <select
                                             id="hero-category-select"
                                             className="w-full bg-transparent py-2 text-sm text-slate-700 outline-none cursor-pointer font-medium"
                                             value={selectedCategory}
                                             onChange={(e) => setSelectedCategory(e.target.value)}
                                    >
                                             <option value="" disabled>Choose a Service...</option>
                                             {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                                    </select>
                           </div>

                           <div className="flex-1 flex items-center gap-2 min-h-[48px] border-b md:border-b-0 md:border-r border-slate-100 px-2 md:px-0">
                                    <span className="text-xl">📍</span>
                                    <select
                                             id="hero-block-select"
                                             className="w-full bg-transparent py-2 text-sm text-slate-700 outline-none cursor-pointer font-medium"
                                             value={selectedLocation}
                                             onChange={(e) => setSelectedLocation(e.target.value)}
                                    >
                                             <option value="" disabled>Select Block / Area</option>
                                             {blocks.map((b) => <option key={b} value={b}>{b}</option>)}
                                    </select>
                           </div>

                           <button
                                    onClick={handleSearch}
                                    className="btn-gold px-8 py-3 rounded-xl md:rounded-full whitespace-nowrap text-base font-bold flex items-center justify-center gap-2 min-h-[48px] hover:scale-105 active:scale-95 transition-all shadow-lg shadow-amber-500/20"
                           >
                                    🔍 Search
                           </button>
                  </div>
         );
}
