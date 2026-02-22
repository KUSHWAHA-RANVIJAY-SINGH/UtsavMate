import Link from 'next/link';
import CategoryGrid from '../components/CategoryGrid';

export default function CategoriesPage() {
         return (
                  <div className="min-h-[calc(100vh-64px)] bg-slate-50 flex flex-col">


                           <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-12 md:py-20">
                                    <div className="mb-10 text-center">
                                             <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">
                                                      Browse by Category
                                             </h1>
                                             <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                                                      Find the perfect vendors for every aspect of your special day. From stunning venues to professional makeup artists, explore all our services below.
                                             </p>
                                             <div className="w-24 h-1 bg-amber-500 mx-auto mt-6 rounded-full"></div>
                                    </div>

                                    <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-100">
                                             <CategoryGrid />
                                    </div>
                           </main>


                  </div>
         );
}
