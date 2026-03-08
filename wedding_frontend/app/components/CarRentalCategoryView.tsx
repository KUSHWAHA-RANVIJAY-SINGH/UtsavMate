'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
         Car,
         Search,
         Users,
         Wind,
         UserCheck,
         ChevronDown,
         Filter,
         X,
         CreditCard,
         Zap
} from 'lucide-react';
import { Vendor } from './VendorCard';
import CarRentalVendorCard from './CarRentalVendorCard';

interface CarRentalCategoryViewProps {
         vendors: Vendor[];
}

export default function CarRentalCategoryView({ vendors }: CarRentalCategoryViewProps) {
         const [searchQuery, setSearchQuery] = useState('');
         const [isFilterOpen, setIsFilterOpen] = useState(false);

         // Filters State
         const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
         const [selectedCapacity, setSelectedCapacity] = useState<string[]>([]);
         const [acFilter, setAcFilter] = useState<'all' | 'AC' | 'Non-AC'>('all');
         const [driverFilter, setDriverFilter] = useState<'all' | 'Included' | 'Not Included'>('all');
         const [priceRange, setPriceRange] = useState({ min: 0, max: 100000 });

         const vehicleTypes = ['SUV', 'Sedan', 'Hatchback', 'Luxury', 'Vintage Car'];
         const capacities = ['4', '5', '7', '9+'];

         const filteredVendors = useMemo(() => {
                  return vendors.filter(vendor => {
                           // Search matching
                           const matchesSearch = vendor.businessName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                    vendor.description?.toLowerCase().includes(searchQuery.toLowerCase());

                           if (!matchesSearch) return false;

                           // Type matching
                           if (selectedTypes.length > 0) {
                                    if (!vendor.vehicleType || !selectedTypes.some(t => vendor.vehicleType?.includes(t))) return false;
                           }

                           // Capacity matching (Rough mapping)
                           if (selectedCapacity.length > 0) {
                                    const seater = vendor.vehicleDetails?.seater || '';
                                    if (!selectedCapacity.some(cap => seater.includes(cap))) return false;
                           }

                           // AC matching
                           if (acFilter !== 'all') {
                                    const isAc = vendor.vehicleDetails?.isAc || '';
                                    if (acFilter === 'AC' && (isAc.includes('No') || isAc.includes('Non'))) return false;
                                    if (acFilter === 'Non-AC' && !isAc.includes('Non')) return false;
                           }

                           // Driver matching
                           if (driverFilter !== 'all') {
                                    const hasDriver = vendor.vehicleDetails?.driverIncluded || '';
                                    if (driverFilter === 'Included' && (hasDriver.includes('No'))) return false;
                                    if (driverFilter === 'Not Included' && hasDriver.includes('Yes')) return false;
                           }

                           // Price matching
                           const price = vendor.vehiclePricing?.localPackage?.price || vendor.pricingStartingAt || 0;
                           if (price < priceRange.min || price > priceRange.max) return false;

                           return true;
                  });
         }, [vendors, searchQuery, selectedTypes, selectedCapacity, acFilter, driverFilter, priceRange]);

         const toggleType = (type: string) => {
                  setSelectedTypes(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]);
         };

         const toggleCapacity = (cap: string) => {
                  setSelectedCapacity(prev => prev.includes(cap) ? prev.filter(c => c !== cap) : [...prev, cap]);
         };

         return (
                  <div className="min-h-screen bg-slate-50">
                           {/* Hero Section */}
                           <section className="relative h-[50vh] flex items-center justify-center overflow-hidden bg-slate-900 text-white">
                                    <div className="absolute inset-0 z-0">
                                             <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-slate-50/50 z-10"></div>
                                             <img
                                                      src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop"
                                                      alt="Luxury Wedding Car"
                                                      className="w-full h-full object-cover opacity-60 scale-105 animate-slow-zoom"
                                             />
                                    </div>

                                    <div className="relative z-20 text-center px-4 max-w-4xl mx-auto">
                                             <span className="inline-block px-4 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold tracking-widest uppercase mb-6 animate-fade-in-up">
                                                      Premium Wedding Fleet
                                             </span>
                                             <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 drop-shadow-xl animate-fade-in-up [animation-delay:200ms]">
                                                      Find the Perfect <span className="text-emerald-400 text-italic font-medium">Ride</span> for Your Big Day
                                             </h1>

                                             <div className="relative max-w-2xl mx-auto mt-8 animate-fade-in-up [animation-delay:400ms]">
                                                      <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400" size={24} />
                                                      <input
                                                               type="text"
                                                               placeholder="Search by vehicle name or vendor..."
                                                               value={searchQuery}
                                                               onChange={(e) => setSearchQuery(e.target.value)}
                                                               className="w-full bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl py-5 pl-16 pr-8 text-lg text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all shadow-2xl"
                                                      />
                                             </div>
                                    </div>
                           </section>

                           <main className="max-w-7xl mx-auto px-4 py-12">
                                    <div className="flex flex-col lg:flex-row gap-8">

                                             {/* Mobile Filter Toggle */}
                                             <div className="lg:hidden flex justify-between items-center mb-4">
                                                      <h2 className="text-lg font-bold text-slate-800">Showing {filteredVendors.length} results</h2>
                                                      <button
                                                               onClick={() => setIsFilterOpen(true)}
                                                               className="flex items-center gap-2 bg-emerald-500 text-white px-4 py-2 rounded-xl font-bold shadow-lg"
                                                      >
                                                               <Filter size={18} /> Filters
                                                      </button>
                                             </div>

                                             {/* Sidebar Filters - Desktop */}
                                             <aside className={`fixed inset-0 z-50 bg-white p-8 lg:relative lg:inset-auto lg:p-0 lg:bg-transparent lg:block transition-transform duration-300 ${isFilterOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
                                                      <div className="lg:w-72 space-y-8 bg-white lg:p-8 rounded-[2.5rem] lg:border lg:border-slate-100 lg:shadow-sm overflow-y-auto max-h-screen lg:max-h-[calc(100vh-120px)] lg:sticky lg:top-24">
                                                               <div className="flex justify-between items-center lg:hidden mb-8">
                                                                        <h3 className="text-xl font-bold">Filters</h3>
                                                                        <button onClick={() => setIsFilterOpen(false)}><X size={24} /></button>
                                                               </div>

                                                               {/* Vehicle Type */}
                                                               <div>
                                                                        <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                                                                                 <Car size={16} className="text-emerald-500" /> Vehicle Type
                                                                        </h4>
                                                                        <div className="flex flex-wrap gap-2">
                                                                                 {vehicleTypes.map(type => (
                                                                                          <button
                                                                                                   key={type}
                                                                                                   onClick={() => toggleType(type)}
                                                                                                   className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${selectedTypes.includes(type) ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-slate-50 border-slate-100 text-slate-600 hover:border-emerald-200'}`}
                                                                                          >
                                                                                                   {type}
                                                                                          </button>
                                                                                 ))}
                                                                        </div>
                                                               </div>

                                                               {/* Seating Capacity */}
                                                               <div>
                                                                        <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                                                                                 <Users size={16} className="text-emerald-500" /> Seating
                                                                        </h4>
                                                                        <div className="flex gap-2">
                                                                                 {capacities.map(cap => (
                                                                                          <button
                                                                                                   key={cap}
                                                                                                   onClick={() => toggleCapacity(cap)}
                                                                                                   className={`w-12 h-12 rounded-xl text-sm font-bold border flex items-center justify-center transition-all ${selectedCapacity.includes(cap) ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-slate-50 border-slate-100 text-slate-600 hover:border-emerald-200'}`}
                                                                                          >
                                                                                                   {cap}
                                                                                          </button>
                                                                                 ))}
                                                                        </div>
                                                               </div>

                                                               {/* AC Filter */}
                                                               <div>
                                                                        <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                                                                                 <Wind size={16} className="text-emerald-500" /> Comfort
                                                                        </h4>
                                                                        <div className="flex rounded-xl bg-slate-100 p-1">
                                                                                 {['all', 'AC', 'Non-AC'].map((opt) => (
                                                                                          <button
                                                                                                   key={opt}
                                                                                                   onClick={() => setAcFilter(opt as any)}
                                                                                                   className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${acFilter === opt ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                                                                                          >
                                                                                                   {opt === 'all' ? 'Both' : opt}
                                                                                          </button>
                                                                                 ))}
                                                                        </div>
                                                               </div>

                                                               {/* Driver Filter */}
                                                               <div>
                                                                        <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                                                                                 <UserCheck size={16} className="text-emerald-500" /> Service
                                                                        </h4>
                                                                        <div className="flex rounded-xl bg-slate-100 p-1">
                                                                                 {(['all', 'Included', 'Not Included'] as const).map((opt) => (
                                                                                          <button
                                                                                                   key={opt}
                                                                                                   onClick={() => setDriverFilter(opt)}
                                                                                                   className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${driverFilter === opt ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
                                                                                          >
                                                                                                   {opt === 'all' ? 'All' : opt.split(' ')[0]}
                                                                                          </button>
                                                                                 ))}
                                                                        </div>
                                                               </div>

                                                               {/* Price Range Inputs */}
                                                               <div>
                                                                        <h4 className="text-sm font-bold text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                                                                                 <CreditCard size={16} className="text-emerald-500" /> Price Range
                                                                        </h4>
                                                                        <div className="flex items-center gap-3">
                                                                                 <input
                                                                                          type="number"
                                                                                          placeholder="Min"
                                                                                          onChange={(e) => setPriceRange(prev => ({ ...prev, min: Number(e.target.value) || 0 }))}
                                                                                          className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
                                                                                 />
                                                                                 <span className="text-slate-300">-</span>
                                                                                 <input
                                                                                          type="number"
                                                                                          placeholder="Max"
                                                                                          onChange={(e) => setPriceRange(prev => ({ ...prev, max: Number(e.target.value) || 100000 }))}
                                                                                          className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-2 text-sm focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
                                                                                 />
                                                                        </div>
                                                               </div>

                                                               <button
                                                                        onClick={() => {
                                                                                 setSelectedTypes([]);
                                                                                 setSelectedCapacity([]);
                                                                                 setAcFilter('all');
                                                                                 setDriverFilter('all');
                                                                                 setSearchQuery('');
                                                                        }}
                                                                        className="w-full py-4 text-emerald-600 font-bold text-sm bg-emerald-50 rounded-2xl border border-emerald-100 hover:bg-emerald-100 transition-colors"
                                                               >
                                                                        Clear All Filters
                                                               </button>
                                                      </div>
                                             </aside>

                                             {/* Vendor Grid */}
                                             <div className="flex-1">
                                                      <div className="hidden lg:flex justify-between items-center mb-8">
                                                               <h2 className="text-2xl font-bold text-slate-900">
                                                                        Available Fleets <span className="text-slate-400 font-medium ml-2 text-lg">({filteredVendors.length})</span>
                                                               </h2>
                                                               <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                                                                        Sort by: <span className="text-slate-900 font-bold cursor-pointer flex items-center gap-1">Popularity <ChevronDown size={14} /></span>
                                                               </div>
                                                      </div>

                                                      {filteredVendors.length > 0 ? (
                                                               <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8">
                                                                        {filteredVendors.map((vendor) => (
                                                                                 <CarRentalVendorCard key={vendor._id} vendor={vendor} />
                                                                        ))}
                                                               </div>
                                                      ) : (
                                                               <div className="text-center py-32 bg-white rounded-[3rem] border border-dashed border-slate-200">
                                                                        <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-500">
                                                                                 <Car size={40} />
                                                                        </div>
                                                                        <h3 className="text-2xl font-bold text-slate-900 mb-2">No matching rides found</h3>
                                                                        <p className="text-slate-500 mb-8 max-w-md mx-auto">Try adjusting your filters or search terms to find the perfect vehicle for your wedding.</p>
                                                                        <button
                                                                                 onClick={() => {
                                                                                          setSelectedTypes([]);
                                                                                          setSelectedCapacity([]);
                                                                                          setAcFilter('all');
                                                                                          setDriverFilter('all');
                                                                                          setSearchQuery('');
                                                                                 }}
                                                                                 className="btn-emerald px-10 py-4 shadow-xl shadow-emerald-500/20"
                                                                        >
                                                                                 Reset All Filters
                                                                        </button>
                                                               </div>
                                                      )}

                                                      {/* Booking Lead Banner */}
                                                      <div className="mt-16 bg-slate-900 rounded-[3rem] p-10 md:p-16 text-white overflow-hidden relative shadow-2xl">
                                                               <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -mr-48 -mt-48"></div>
                                                               <div className="relative z-10 max-w-2xl">
                                                                        <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Need a <span className="text-emerald-400">Custom Fleet</span> Package?</h2>
                                                                        <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                                                                                 Planning a massive wedding guest transport or need a specific luxury convoy? Talk to our experts for bulk booking discounts.
                                                                        </p>
                                                                        <div className="flex flex-wrap gap-4">
                                                                                 <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-2">
                                                                                          <Zap size={20} /> Get Free Assistance
                                                                                 </button>
                                                                                 <button className="bg-white/10 hover:bg-white/20 text-white font-bold px-8 py-4 rounded-2xl border border-white/10 transition-all backdrop-blur-md">
                                                                                          Browse FAQs
                                                                                 </button>
                                                                        </div>
                                                               </div>
                                                               <div className="hidden lg:block absolute bottom-10 right-10 opacity-20 transform translate-x-10 translate-y-10 rotate-12 scale-150 grayscale">
                                                                        <Car size={400} />
                                                               </div>
                                                      </div>
                                             </div>
                                    </div>
                           </main>

                           {/* Mobile CTA */}
                           <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 md:hidden w-[90%]">
                                    <button className="w-full bg-emerald-600 text-white font-bold py-4 rounded-2xl shadow-2xl flex items-center justify-center gap-3 transition-transform active:scale-95">
                                             <Zap size={20} /> Bulk Booking Quote
                                    </button>
                           </div>

                           <style jsx global>{`
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 20s infinite alternate linear;
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
        .btn-emerald {
          @apply bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-2xl transition-all active:scale-95;
        }
      `}</style>
                  </div>
         );
}
