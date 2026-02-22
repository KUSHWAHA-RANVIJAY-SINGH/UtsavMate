'use client';

import { useState, useEffect } from 'react';
import { Heart } from 'lucide-react';

interface WishlistButtonProps {
         vendorId: string;
         className?: string;
         size?: number;
}

export default function WishlistButton({ vendorId, className = '', size = 20 }: WishlistButtonProps) {
         const [isClient, setIsClient] = useState(false);
         const [isWishlisted, setIsWishlisted] = useState(false);

         useEffect(() => {
                  setIsClient(true);
                  if (typeof window !== 'undefined') {
                           const wishlistStr = localStorage.getItem('functionwale_wishlist');
                           if (wishlistStr) {
                                    try {
                                             const wishlist: string[] = JSON.parse(wishlistStr);
                                             setIsWishlisted(wishlist.includes(vendorId));
                                    } catch (e) {
                                             console.error('Failed to parse wishlist', e);
                                    }
                           }
                  }
         }, [vendorId]);

         const toggleWishlist = (e: React.MouseEvent) => {
                  e.preventDefault();
                  e.stopPropagation();

                  if (typeof window === 'undefined') return;

                  try {
                           const wishlistStr = localStorage.getItem('functionwale_wishlist');
                           let wishlist: string[] = wishlistStr ? JSON.parse(wishlistStr) : [];

                           if (isWishlisted) {
                                    wishlist = wishlist.filter(id => id !== vendorId);
                           } else {
                                    if (!wishlist.includes(vendorId)) {
                                             wishlist.push(vendorId);
                                    }
                           }

                           localStorage.setItem('functionwale_wishlist', JSON.stringify(wishlist));
                           setIsWishlisted(!isWishlisted);
                  } catch (e) {
                           console.error('Failed to update wishlist', e);
                  }
         };

         // Render nothing or a placeholder on server to avoid hydration mismatch
         if (!isClient) {
                  return (
                           <button className={`p-2 rounded-full bg-white/50 backdrop-blur-md shadow-sm border border-slate-200/50 ${className}`}>
                                    <Heart size={size} className="text-slate-300" />
                           </button>
                  );
         }

         return (
                  <button
                           onClick={toggleWishlist}
                           className={`p-2 rounded-full backdrop-blur-md shadow-sm border transition-all duration-300 z-10 
                                    ${isWishlisted
                                             ? 'bg-red-50/90 border-red-200 text-red-500 hover:bg-red-100'
                                             : 'bg-white/70 border-slate-200/50 text-slate-400 hover:bg-white hover:text-red-400'
                                    } ${className}`}
                           aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
                  >
                           <Heart
                                    size={size}
                                    className={`transition-colors duration-300 ${isWishlisted ? 'fill-red-500' : ''}`}
                           />
                  </button>
         );
}
