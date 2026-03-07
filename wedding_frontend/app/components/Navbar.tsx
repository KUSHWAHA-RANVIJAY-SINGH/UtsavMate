'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { MapPin, Heart, Menu, X, Phone } from 'lucide-react';
import { siteConfig } from '@/lib/constants';

export default function Navbar() {
         const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
         const [scrolled, setScrolled] = useState(false);

         // Handle scroll shadow for a premium feel
         useEffect(() => {
                  const handleScroll = () => {
                           setScrolled(window.scrollY > 10);
                  };
                  window.addEventListener('scroll', handleScroll);
                  return () => window.removeEventListener('scroll', handleScroll);
         }, []);

         // Prevent background scrolling when mobile menu is open
         useEffect(() => {
                  if (isMobileMenuOpen) {
                           document.body.style.overflow = 'hidden';
                  } else {
                           document.body.style.overflow = 'unset';
                  }
                  return () => {
                           document.body.style.overflow = 'unset';
                  };
         }, [isMobileMenuOpen]);

         return (
                  <nav
                           className={`sticky top-0 z-50 bg-white transition-all duration-300 border-b border-gray-100 ${scrolled ? 'shadow-sm py-3' : 'py-4'
                                    }`}
                  >
                           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

                                    {/* 1. Left Section (Brand & Location) */}
                                    <div className="flex items-center gap-3 md:gap-5">
                                             {/* Logo */}
                                             <Link href="/" className="flex items-center focus:outline-none">
                                                      <img src="/logo.png" alt="UtsavMate Logo" className="h-10 md:h-12 w-auto object-contain" />
                                                      <span className="ml-2 text-xl md:text-2xl font-extrabold tracking-tight hidden sm:block">
                                                               <span className="text-gray-900">Utsav</span><span className="text-orange-500">Mate</span>
                                                      </span>
                                             </Link>

                                             {/* Location Badge */}
                                             <div className="flex items-center gap-1.5 bg-gray-50 border border-gray-100 text-gray-600 px-2.5 py-1.5 md:px-3 md:py-1.5 rounded-full text-[10px] md:text-xs font-medium cursor-pointer hover:bg-gray-100 transition-colors">
                                                      <MapPin size={14} className="text-orange-500" />
                                                      <span className="truncate max-w-[80px] md:max-w-none">Ara, Bhojpur</span>
                                             </div>

                                             {/* Support Phone (Desktop) */}
                                             <div className="hidden md:flex items-center gap-2 border-l border-gray-200 pl-4 ml-2">
                                                      <Phone size={14} className="text-orange-500" />
                                                      <a href={`tel:${siteConfig.supportPhone}`} className="text-xs lg:text-sm font-bold text-gray-700 hover:text-orange-500 transition-colors">{siteConfig.supportPhoneDisplay}</a>
                                             </div>
                                    </div>

                                    {/* 2. Center Section (Navigation) - Desktop */}
                                    <div className="hidden md:flex flex-1 items-center justify-center">
                                             <Link
                                                      href="/categories"
                                                      className="text-gray-700 font-semibold hover:text-orange-500 transition-colors"
                                             >
                                                      Categories
                                             </Link>
                                    </div>

                                    {/* 3. Right Section (Conversion Tools) - Desktop */}
                                    <div className="hidden md:flex items-center gap-6">
                                             <Link
                                                      href="/saved"
                                                      className="flex items-center gap-1.5 text-gray-700 font-semibold group hover:text-red-500 transition-colors"
                                             >
                                                      <Heart size={18} className="text-gray-400 group-hover:text-red-500 transition-colors" />
                                                      <span>Saved</span>
                                             </Link>

                                             <a
                                                      href="https://function-wale.vercel.app/login"
                                                      className="flex items-center justify-center px-6 py-2.5 text-sm font-bold text-white bg-orange-500 rounded-lg shadow-sm hover:bg-orange-600 transition-all active:scale-95"
                                             >
                                                      Vendor Login
                                             </a>
                                    </div>

                                    {/* 4. Mobile Responsiveness - Hamburger Button */}
                                    <div className="md:hidden flex items-center">
                                             <button
                                                      className="p-2 -mr-2 text-gray-700 focus:outline-none rounded-lg hover:bg-gray-50 transition-colors z-50"
                                                      onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                                      aria-label="Toggle menu"
                                                      aria-expanded={isMobileMenuOpen}
                                             >
                                                      {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                                             </button>
                                    </div>
                           </div>

                           {/* Mobile Menu Panel Layer */}
                           {/* Overlay to close when clicking outside */}
                           <div
                                    className={`fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
                                             }`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    aria-hidden="true"
                           />

                           {/* Dropdown Menu Container */}
                           <div
                                    className={`absolute top-full left-0 w-full bg-white z-50 shadow-xl border-b border-gray-100 transform transition-all duration-300 ease-in-out origin-top md:hidden ${isMobileMenuOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'
                                             }`}
                           >
                                    <div className="px-5 py-6 flex flex-col gap-2">
                                             <Link
                                                      href="/categories"
                                                      className="text-lg font-semibold text-gray-800 py-3 border-b border-gray-50 flex items-center justify-between hover:text-orange-500 transition-colors duration-200"
                                                      onClick={() => setIsMobileMenuOpen(false)}
                                             >
                                                      Categories
                                             </Link>

                                             <Link
                                                      href="/saved"
                                                      className="text-lg font-semibold text-gray-800 py-3 border-b border-gray-50 flex items-center gap-2 group hover:text-red-500 transition-colors duration-200"
                                                      onClick={() => setIsMobileMenuOpen(false)}
                                             >
                                                      <Heart size={20} className="text-gray-400 group-hover:text-red-500 transition-colors duration-200" />
                                                      <span>Saved</span>
                                             </Link>

                                             <div className="mt-6 pt-2">
                                                      <a
                                                               href="https://function-wale.vercel.app/login"
                                                               className="w-full flex items-center justify-center px-6 py-4 text-base font-bold text-white bg-orange-500 rounded-lg shadow-md hover:bg-orange-600 transition-all active:scale-95"
                                                               onClick={() => setIsMobileMenuOpen(false)}
                                                      >
                                                               Vendor Login
                                                      </a>
                                             </div>

                                             <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-center gap-2">
                                                      <Phone size={16} className="text-orange-500" />
                                                      <a href={`tel:${siteConfig.supportPhone}`} className="text-lg font-bold text-gray-800 hover:text-orange-500 transition-colors">{siteConfig.supportPhoneDisplay}</a>
                                             </div>
                                    </div>
                           </div>
                  </nav>
         );
}
