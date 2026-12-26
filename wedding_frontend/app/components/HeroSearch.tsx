// app/components/HeroSearch.tsx – Client component: keyword + category + block search
'use client';
import { useState, useEffect, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { BHOJPUR_BLOCKS, siteConfig } from '@/lib/constants';

interface HeroSearchProps {
         initialCategory?: string;
         initialLocation?: string;
         initialSearch?: string;
}

export default function HeroSearch({
         initialCategory = '',
         initialLocation = '',
         initialSearch = '',
}: HeroSearchProps) {
         const router = useRouter();
         const [categories, setCategories] = useState<string[]>(siteConfig.weddingServices);
         const [blocks, setBlocks] = useState<string[]>(BHOJPUR_BLOCKS);

         const [searchText, setSearchText] = useState(initialSearch);
         const [selectedCategory, setSelectedCategory] = useState(initialCategory);
         const [selectedLocation, setSelectedLocation] = useState(initialLocation);

         useEffect(() => {
                  const fetchFilters = async () => {
                           try {
                                    const res = await fetch(`${siteConfig.API_BASE}/api/vendors/filters`);
                                    if (res.ok) {
                                             const data = await res.json();
                                             if (data.categories?.length) {
                                                      setCategories((prev) => Array.from(new Set([...prev, ...data.categories])));
                                             }
                                             if (data.locations?.length) {
                                                      setBlocks((prev) => Array.from(new Set([...prev, ...data.locations])));
                                             }
                                    }
                           } catch (error) {
                                    console.error('Failed to fetch filter options from:', siteConfig.API_BASE, error);
                           }
                  };
                  fetchFilters();
         }, []);

         const handleSearch = (e?: FormEvent) => {
                  if (e) e.preventDefault();
                  const query = new URLSearchParams();
                  if (searchText.trim()) query.set('search', searchText.trim());
                  if (selectedCategory) query.set('category', selectedCategory);
                  if (selectedLocation) query.set('location', selectedLocation);
                  const qs = query.toString();
                  router.push(qs ? `/vendors?${qs}` : '/vendors');
         };

         return (
                  <form
                           onSubmit={handleSearch}
                           className="max-w-4xl mx-auto bg-white/95 backdrop-blur-sm rounded-2xl md:rounded-full shadow-2xl p-2 md:pl-5 flex flex-col md:flex-row items-stretch md:items-center gap-2 border border-white/20"
                  >
                           <div className="flex-1 flex items-center gap-2 min-h-[48px] border-b md:border-b-0 md:border-r border-slate-100 px-2 md:px-1">
                                    <Search size={18} className="text-amber-500 shrink-0" />
                                    <input
                                             type="text"
                                             aria-label="Search vendors by name or keyword"
                                             placeholder="Search hall, studio, caterer..."
                                             className="w-full bg-transparent py-2 text-sm text-slate-700 placeholder:text-slate-400 outline-none font-medium"
                                             value={searchText}
                                             onChange={(e) => setSearchText(e.target.value)}
                                    />
                           </div>

                           <div className="flex-1 flex items-center gap-2 min-h-[48px] border-b md:border-b-0 md:border-r border-slate-100 px-2 md:px-1">
                                    <span className="text-lg">🎊</span>
                                    <select
                                             id="hero-category-select"
                                             aria-label="Select wedding service category"
                                             className="w-full bg-transparent py-2 text-sm text-slate-700 outline-none cursor-pointer font-medium"
                                             value={selectedCategory}
                                             onChange={(e) => setSelectedCategory(e.target.value)}
                                    >
                                             <option value="">All Services</option>
                                             {categories.map((c) => (
                                                      <option key={c} value={c}>{c}</option>
                                             ))}
                                    </select>
                           </div>

                           <div className="flex-1 flex items-center gap-2 min-h-[48px] border-b md:border-b-0 md:border-r border-slate-100 px-2 md:px-1">
                                    <span className="text-lg">📍</span>
                                    <select
                                             id="hero-block-select"
                                             aria-label="Select block or area"
                                             className="w-full bg-transparent py-2 text-sm text-slate-700 outline-none cursor-pointer font-medium"
                                             value={selectedLocation}
                                             onChange={(e) => setSelectedLocation(e.target.value)}
                                    >
                                             <option value="">All Areas (Bhojpur)</option>
                                             {blocks.map((b) => (
                                                      <option key={b} value={b}>{b}</option>
                                             ))}
                                    </select>
                           </div>

                           <button
                                    type="submit"
                                    className="btn-gold px-7 py-3 rounded-xl md:rounded-full whitespace-nowrap text-base font-bold flex items-center justify-center gap-2 min-h-[48px] hover:scale-105 active:scale-95 transition-all shadow-lg shadow-amber-500/20"
                           >
                                    <Search size={18} />
                                    Search
                           </button>
                  </form>
         );
}
