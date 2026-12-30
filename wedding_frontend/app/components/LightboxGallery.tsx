"use client";

import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import SafeImage from './SafeImage';

interface LightboxGalleryProps {
         images: string[];
}

export default function LightboxGallery({ images }: LightboxGalleryProps) {
         const [isOpen, setIsOpen] = useState(false);
         const [currentIndex, setCurrentIndex] = useState(0);

         useEffect(() => {
                  if (!isOpen) return;
                  const previousOverflow = document.body.style.overflow;
                  document.body.style.overflow = 'hidden';

                  const onKeyDown = (e: KeyboardEvent) => {
                           if (e.key === 'Escape') {
                                    setIsOpen(false);
                           } else if (e.key === 'ArrowLeft') {
                                    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
                           } else if (e.key === 'ArrowRight') {
                                    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
                           }
                  };
                  window.addEventListener('keydown', onKeyDown);
                  return () => {
                           document.body.style.overflow = previousOverflow;
                           window.removeEventListener('keydown', onKeyDown);
                  };
         }, [isOpen, images.length]);

         const openLightbox = (index: number) => {
                  setCurrentIndex(index);
                  setIsOpen(true);
         };

         const closeLightbox = () => {
                  setIsOpen(false);
         };

         const prevImage = (e: React.MouseEvent) => {
                  e.stopPropagation();
                  setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
         };

         const nextImage = (e: React.MouseEvent) => {
                  e.stopPropagation();
                  setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
         };

         if (!images || images.length === 0) return null;

         return (
                  <section>
                           <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
                                    <ImageIcon size={20} className="mr-2 text-amber-500" />
                                    Portfolio Gallery
                           </h2>
                           <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {images.slice(0, 6).map((img, idx) => {
                                             const isLast = idx === 5 && images.length > 6;
                                             return (
                                                      <div
                                                               key={idx}
                                                               onClick={() => openLightbox(isLast ? 0 : idx)}
                                                               className="aspect-square rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 bg-slate-50 group relative cursor-pointer"
                                                      >
                                                               <SafeImage
                                                                        src={img}
                                                                        alt={`Portfolio ${idx + 1}`}
                                                                        fill
                                                                        sizes="(max-width: 768px) 50vw, 33vw"
                                                                        className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
                                                               />
                                                               <div className={`absolute inset-0 transition-colors duration-300 ${isLast ? 'bg-black/50 group-hover:bg-black/60' : 'bg-black/0 group-hover:bg-black/10'}`}></div>

                                                               {isLast && (
                                                                        <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                                                                                 <span className="text-2xl font-bold">+{images.length - 6}</span>
                                                                                 <span className="text-sm font-medium mt-1">View All</span>
                                                                        </div>
                                                               )}
                                                      </div>
                                             );
                                    })}
                           </div>

                           {isOpen && (
                                    <div
                                             className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 backdrop-blur-sm"
                                             onClick={closeLightbox}
                                    >
                                             <button
                                                      onClick={closeLightbox}
                                                      className="absolute top-4 right-4 text-white hover:text-rose-400 p-2 z-50"
                                             >
                                                      <X size={32} />
                                             </button>

                                             <button
                                                      onClick={prevImage}
                                                      className="absolute left-4 top-1/2 -translate-y-1/2 text-white hover:text-amber-400 p-2 z-50 bg-black/50 hover:bg-black/80 rounded-full transition-colors"
                                             >
                                                      <ChevronLeft size={36} />
                                             </button>

                                             <div className="relative max-w-5xl w-full h-[80vh] flex items-center justify-center p-4" onClick={(e) => e.stopPropagation()}>
                                                      <SafeImage
                                                               src={images[currentIndex]}
                                                               alt={`Expanded ${currentIndex + 1}`}
                                                               fill
                                                               sizes="100vw"
                                                               className="object-contain shadow-2xl rounded-sm"
                                                      />
                                             </div>

                                             <button
                                                      onClick={nextImage}
                                                      className="absolute right-4 top-1/2 -translate-y-1/2 text-white hover:text-amber-400 p-2 z-50 bg-black/50 hover:bg-black/80 rounded-full transition-colors"
                                             >
                                                      <ChevronRight size={36} />
                                             </button>

                                             <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/90 bg-black/60 px-5 py-2 rounded-full text-sm font-medium tracking-wider">
                                                      {currentIndex + 1} / {images.length}
                                             </div>
                                    </div>
                           )}
                  </section>
         );
}
