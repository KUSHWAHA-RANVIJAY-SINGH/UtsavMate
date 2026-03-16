import Link from 'next/link';
import CategoryGrid from '../components/CategoryGrid';
import { Helmet } from 'react-helmet-async';

export default function CategoriesPage() {
         return (
                  <div className="min-h-[calc(100vh-64px)] bg-slate-50 flex flex-col">
                           <Helmet>
                                    <title>Browse Wedding Categories in Ara | UtsavMate</title>
                                    <meta name="description" content="Explore various wedding service categories in Ara and Bhojpur. From Marriage Halls to Makeup Artists, find everything you need for your wedding." />
                           </Helmet>


                           <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-12 md:py-20">
                                    <div className="mb-10 text-center">
                                             <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">
                                                      Bhojpur Wedding Services by Category
                                             </h1>
                                             <p className="text-slate-500 text-lg max-w-2xl mx-auto">
                                                      From best bridal makeup artist in Bhojpur to professional wedding catering services in Ara, find the perfect vendors for every aspect of your special day.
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
