'use client';

import { useState, useEffect } from 'react';

const TABS = [
         { id: 'overview', label: 'Overview' },
         { id: 'services', label: 'Services' },
         { id: 'gallery', label: 'Gallery' },
         { id: 'pricing', label: 'Pricing' },
         { id: 'reviews', label: 'Reviews' },
];

export default function TabNavigation() {
         const [activeTab, setActiveTab] = useState('overview');

         useEffect(() => {
                  const handleScroll = () => {
                           const scrollPosition = window.scrollY + 120; // Offset for sticky header

                           TABS.forEach((tab) => {
                                    const element = document.getElementById(tab.id);
                                    if (element) {
                                             const { offsetTop, offsetHeight } = element;
                                             if (
                                                      scrollPosition >= offsetTop &&
                                                      scrollPosition < offsetTop + offsetHeight
                                             ) {
                                                      setActiveTab(tab.id);
                                             }
                                    }
                           });
                  };

                  window.addEventListener('scroll', handleScroll, { passive: true });
                  // Run once on mount to set correct tab
                  handleScroll();
                  return () => window.removeEventListener('scroll', handleScroll);
         }, []);

         const scrollToSection = (id: string, e: React.MouseEvent) => {
                  e.preventDefault();
                  const element = document.getElementById(id);
                  if (element) {
                           const offset = 120; // Adjust based on your header + tab height
                           const bodyRect = document.body.getBoundingClientRect().top;
                           const elementRect = element.getBoundingClientRect().top;
                           const elementPosition = elementRect - bodyRect;
                           const offsetPosition = elementPosition - offset;

                           window.scrollTo({
                                    top: offsetPosition,
                                    behavior: 'smooth',
                           });
                           setActiveTab(id);
                  }
         };

         return (
                  <div className="sticky top-[72px] md:top-[80px] z-40 bg-white/90 backdrop-blur-md border-b border-slate-200 w-full shadow-sm">
                           <div className="max-w-5xl mx-auto px-4">
                                    <ul
                                             className="flex items-center space-x-6 md:space-x-8 overflow-x-auto scroll-smooth snap-x"
                                             style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }} // Hide scrollbar
                                    >
                                             {/* Style to hide webkit scrollbar */}
                                             <style dangerouslySetInnerHTML={{
                                                      __html: `
            ul::-webkit-scrollbar { display: none; }
          `}} />

                                             {TABS.map((tab) => (
                                                      <li key={tab.id} className="snap-start shrink-0">
                                                               <a
                                                                        href={`#${tab.id}`}
                                                                        onClick={(e) => scrollToSection(tab.id, e)}
                                                                        className={`block py-3 md:py-4 text-sm md:text-base font-semibold border-b-2 transition-all duration-300 ${activeTab === tab.id
                                                                                          ? 'border-amber-500 text-amber-600'
                                                                                          : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
                                                                                 }`}
                                                               >
                                                                        {tab.label}
                                                               </a>
                                                      </li>
                                             ))}
                                    </ul>
                           </div>
                  </div>
         );
}
