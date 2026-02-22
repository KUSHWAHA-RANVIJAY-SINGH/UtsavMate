// app/components/CategoryGrid.tsx
import Link from 'next/link';

const CATEGORIES = [
         { name: 'Marriage Hall / Lawn', emoji: '🏛️', color: 'from-blue-50 to-blue-100', border: 'border-blue-100', iconColor: 'text-blue-600' },
         { name: 'Catering', emoji: '🍽️', color: 'from-orange-50 to-orange-100', border: 'border-orange-100', iconColor: 'text-orange-600' },
         { name: 'Gol-Gappa / Chaat Counter', emoji: '🥘', color: 'from-yellow-50 to-yellow-100', border: 'border-yellow-100', iconColor: 'text-yellow-600' },
         { name: 'Ice-Cream / Sweets Stall', emoji: '🍦', color: 'from-pink-50 to-pink-100', border: 'border-pink-100', iconColor: 'text-pink-600' },
         { name: 'Decoration', emoji: '🌸', color: 'from-rose-50 to-rose-100', border: 'border-rose-100', iconColor: 'text-rose-600' },
         { name: 'Band / DJ / Orchestra', emoji: '🎺', color: 'from-purple-50 to-purple-100', border: 'border-purple-100', iconColor: 'text-purple-600' },
         { name: 'Makeup Artist', emoji: '💄', color: 'from-fuchsia-50 to-fuchsia-100', border: 'border-fuchsia-100', iconColor: 'text-fuchsia-600' },
         { name: 'Photography & Video', emoji: '📸', color: 'from-sky-50 to-sky-100', border: 'border-sky-100', iconColor: 'text-sky-600' },
         { name: 'Clothes on Rent', emoji: '👗', color: 'from-emerald-50 to-emerald-100', border: 'border-emerald-100', iconColor: 'text-emerald-600' },
];

export default function CategoryGrid() {
         return (
                  <section className="max-w-7xl mx-auto px-4 py-24 relative">
                           <div className="text-center mb-12">
                                    <span className="text-amber-600 font-semibold tracking-wider text-sm uppercase">Our Services</span>
                                    <h2 className="section-title mt-2">Explore by Category</h2>
                                    <div className="w-24 h-1 bg-gradient-to-r from-amber-300 to-amber-500 mx-auto mt-6 rounded-full"></div>
                           </div>

                           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
                                    {CATEGORIES.map((cat) => (
                                             <Link
                                                      key={cat.name}
                                                      href={`/vendors?serviceCategory=${encodeURIComponent(cat.name)}`}
                                                      className={`group relative overflow-hidden p-8 rounded-3xl border ${cat.border} bg-gradient-to-br ${cat.color} 
                        transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 hover:scale-[1.02]`}
                                             >
                                                      <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>

                                                      <div className="relative z-10 flex flex-col items-center gap-4">
                                                               <span className="text-5xl filter drop-shadow-md transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                                                                        {cat.emoji}
                                                               </span>
                                                               <span className={`text-lg font-bold text-center leading-tight ${cat.iconColor} group-hover:text-amber-900 transition-colors`}>
                                                                        {cat.name}
                                                               </span>
                                                               <div className="w-8 h-1 bg-black/5 rounded-full mt-2 group-hover:w-full group-hover:bg-amber-500/30 transition-all duration-500"></div>
                                                      </div>
                                             </Link>
                                    ))}
                           </div>
                  </section>
         );
}
