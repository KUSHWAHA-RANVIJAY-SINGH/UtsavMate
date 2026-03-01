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
                  <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-2xl p-2 flex flex-col sm:flex-row gap-2">
                           <select
                                    id="hero-category-select"
                                    className="flex-1 px-4 py-3 rounded-xl text-sm text-gray-700 border-0 outline-none cursor-pointer"
                                    style={{ background: '#F9FAFB' }}
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                           >
                                    <option value="" disabled>🎊 Choose a Service...</option>
                                    {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                           </select>

                           <select
                                    id="hero-block-select"
                                    className="flex-1 px-4 py-3 rounded-xl text-sm text-gray-700 border-0 outline-none cursor-pointer"
                                    style={{ background: '#F9FAFB' }}
                                    value={selectedLocation}
                                    onChange={(e) => setSelectedLocation(e.target.value)}
                           >
                                    <option value="" disabled>📍 Select Block / Area</option>
                                    {blocks.map((b) => <option key={b} value={b}>{b}</option>)}
                           </select>

                           <button
                                    onClick={handleSearch}
                                    className="btn-gold px-6 py-3 whitespace-nowrap text-sm"
                           >
                                    🔍 Search
                           </button>
                  </div>
         );
}
