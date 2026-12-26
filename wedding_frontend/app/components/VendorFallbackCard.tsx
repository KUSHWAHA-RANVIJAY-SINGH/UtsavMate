'use client';

import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import SafeImage from './SafeImage';
import { hasRealVendorPhoto } from '@/lib/constants';

interface VendorFallbackCardProps {
         category?: string;
}

/**
 * Unified dark-navy & gold UtsavMate fallback card for vendors without real portfolio photos.
 */
export function VendorFallbackCard({ category }: VendorFallbackCardProps) {
         return (
                  <div className="w-full h-full bg-gradient-to-br from-[#0F172A] via-[#131E36] to-[#1E293B] flex flex-col items-center justify-center px-5 py-6 text-center relative overflow-hidden">
                           {/* Subtle gold ambient glow */}
                           <div className="pointer-events-none absolute -top-10 -right-10 w-36 h-36 rounded-full bg-[#D4AF37]/15 blur-2xl" />
                           <div className="pointer-events-none absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-[#D4AF37]/10 blur-2xl" />

                           <div className="relative z-10 w-12 h-12 rounded-2xl bg-[#D4AF37]/12 border border-[#D4AF37]/40 flex items-center justify-center mb-3 shadow-inner">
                                    <Sparkles className="w-5 h-5 text-[#F4E4BC]" />
                           </div>

                           <span className="relative z-10 text-[11px] font-bold tracking-[0.22em] uppercase text-[#D4AF37]">
                                    UtsavMate
                           </span>
                           <p className="relative z-10 text-xs text-slate-300 font-medium mt-1">
                                    Portfolio Photos Coming Soon
                           </p>
                           {category && (
                                    <span className="relative z-10 mt-2 text-[10px] text-slate-400 tracking-wide">
                                             {category}
                                    </span>
                           )}
                  </div>
         );
}

interface VendorCardImageProps {
         portfolioImages?: string[] | null;
         needsPhotos?: boolean;
         alt: string;
         category?: string;
         sizes?: string;
         className?: string;
}

/**
 * Renders a verified external vendor photo with automatic fallback to the unified
 * dark-navy & gold UtsavMate placeholder card if no real image is available or on error.
 */
export function VendorCardImage({
         portfolioImages,
         needsPhotos,
         alt,
         category,
         sizes = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw',
         className = 'object-cover group-hover:scale-110 transition-transform duration-700',
}: VendorCardImageProps) {
         const [hasLoadError, setHasLoadError] = useState(false);

         const showRealPhoto = !hasLoadError && hasRealVendorPhoto(portfolioImages, needsPhotos);
         const imageSrc = showRealPhoto ? portfolioImages![0] : null;

         if (!imageSrc) {
                  return <VendorFallbackCard category={category} />;
         }

         return (
                  <SafeImage
                           src={imageSrc}
                           alt={alt}
                           fill
                           sizes={sizes}
                           className={className}
                           onImageError={() => setHasLoadError(true)}
                  />
         );
}
