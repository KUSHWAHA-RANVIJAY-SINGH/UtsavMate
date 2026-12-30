'use client';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { MapPin, Heart, Menu, X, Phone } from 'lucide-react';
import { siteConfig } from '@/lib/constants';

export default function Navbar() {
         const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
         const [scrolled, setScrolled] = useState(false);

         useEffect(() => {
                  const handleScroll = () => {
                           setScrolled(window.scrollY > 10);
                  };
                  window.addEventListener('scroll', handleScroll);
                  return () => window.removeEventListener('scroll', handleScroll);
         }, []);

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
                  <>
                  <nav
                           className={`sticky top-0 z-50 bg-white/95 backdrop-blur-md transition-all duration-300 border-b border-slate-100 ${
                                    scrolled ? 'shadow-sm py-3' : 'py-4'
                           }`}
                  >
                           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
                                    {/* 1. Left Section (Brand & Location) */}
                                    <div className="flex items-center gap-3 md:gap-5">
                                             <Link href="/" className="flex items-center gap-2.5 focus:outline-none">
                                                      <span className="h-11 w-14 rounded-xl bg-[#1E2228] flex items-center justify-center shadow-sm border border-amber-500/25 overflow-hidden shrink-0">
                                                               <Image
                                                                        src="/logo.png"
                                                                        alt="UtsavMate Logo"
                                                                        width={56}
                                                                        height={44}
                                                                        priority
                                                                        className="h-full w-full object-cover scale-110"
                                                               />
                                                      </span>
                                                      <span className="text-xl md:text-2xl font-extrabold tracking-tight hidden sm:block">
                                                               <span className="text-slate-900">Utsav</span><span className="text-amber-600">Mate</span>
                                                      </span>
                                             </Link>

                                             <Link
                                                      href="/vendors"
                                                      className="flex items-center gap-1.5 bg-slate-50 border border-slate-200/80 text-slate-600 px-2.5 py-1.5 md:px-3 md:py-1.5 rounded-full text-[11px] md:text-xs font-medium hover:bg-amber-50 hover:border-amber-200 transition-colors shrink-0"
                                             >
                                                      <MapPin size={14} className="text-amber-600 shrink-0" />
                                                      <span className="whitespace-nowrap">Ara, Bhojpur</span>
                                             </Link>

                                             <div className="hidden lg:flex items-center gap-2 border-l border-slate-200 pl-4 ml-1">
                                                      <Phone size={14} className="text-amber-600" />
                                                      <a
                                                               href={`tel:${siteConfig.supportPhone}`}
                                                               className="text-xs lg:text-sm font-bold text-slate-700 hover:text-amber-600 transition-colors"
                                                      >
                                                               {siteConfig.supportPhoneDisplay}
                                                      </a>
                                             </div>
                                    </div>

                                    {/* 2. Center Section (Navigation) - Desktop */}
                                    <div className="hidden md:flex flex-1 items-center justify-center gap-7">
                                             <Link
                                                      href="/vendors"
                                                      className="text-slate-700 font-semibold hover:text-amber-600 transition-colors text-sm lg:text-base"
                                             >
                                                      Vendors
                                             </Link>
                                             <Link
                                                      href="/categories"
                                                      className="text-slate-700 font-semibold hover:text-amber-600 transition-colors text-sm lg:text-base"
                                             >
                                                      Categories
                                             </Link>
                                             <Link
                                                      href="/plan-wedding"
                                                      className="text-slate-700 font-semibold hover:text-amber-600 transition-colors text-sm lg:text-base"
                                             >
                                                      Plan Wedding
                                             </Link>
                                    </div>

                                    {/* 3. Right Section (Conversion Tools) - Desktop */}
                                    <div className="hidden md:flex items-center gap-5">
                                             <Link
                                                      href="/saved"
                                                      className="flex items-center gap-1.5 text-slate-700 font-semibold group hover:text-rose-500 transition-colors text-sm"
                                             >
                                                      <Heart size={18} className="text-slate-400 group-hover:text-rose-500 transition-colors" />
                                                      <span>Saved</span>
                                             </Link>

                                             <a
                                                      href={`${siteConfig.vendorPortalUrl}/login`}
                                                      className="btn-gold !px-5 !py-2.5 !text-sm !rounded-lg shadow-sm"
                                             >
                                                      Vendor Login
                                             </a>
                                    </div>

                                    {/* 4. Mobile Menu Toggle */}
                                    <div className="md:hidden flex items-center gap-2">
                                             <Link
                                                      href="/saved"
                                                      aria-label="Saved Vendors"
                                                      className="p-2 text-slate-600 hover:text-rose-500 transition-colors"
                                             >
                                                      <Heart size={20} />
                                             </Link>
                                             <button
                                                      className="p-2 -mr-2 text-slate-700 focus:outline-none rounded-lg hover:bg-slate-50 transition-colors z-50"
                                                      onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                                      aria-label="Toggle menu"
                                                      aria-expanded={isMobileMenuOpen}
                                             >
                                                      {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                                             </button>
                                    </div>
                           </div>
                  </nav>

                           {/* Mobile Overlay (outside backdrop-blur-md nav so fixed covers full viewport) */}
                           <div
                                    className={`fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ${
                                             isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
                                    }`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    aria-hidden="true"
                           />

                           {/* Mobile Dropdown Menu */}
                           <div
                                    className={`fixed top-[72px] left-0 w-full bg-white z-50 shadow-xl border-b border-slate-100 transform transition-all duration-300 ease-in-out origin-top md:hidden ${
                                             isMobileMenuOpen ? 'opacity-100 scale-y-100' : 'opacity-0 scale-y-0 pointer-events-none'
                                    }`}
                           >
                                    <div className="px-5 py-6 flex flex-col gap-2">
                                             <Link
                                                      href="/vendors"
                                                      className="text-lg font-semibold text-slate-800 py-3 border-b border-slate-50 hover:text-amber-600 transition-colors"
                                                      onClick={() => setIsMobileMenuOpen(false)}
                                             >
                                                      Browse Vendors
                                             </Link>
                                             <Link
                                                      href="/categories"
                                                      className="text-lg font-semibold text-slate-800 py-3 border-b border-slate-50 hover:text-amber-600 transition-colors"
                                                      onClick={() => setIsMobileMenuOpen(false)}
                                             >
                                                      Categories
                                             </Link>
                                             <Link
                                                      href="/plan-wedding"
                                                      className="text-lg font-semibold text-slate-800 py-3 border-b border-slate-50 hover:text-amber-600 transition-colors"
                                                      onClick={() => setIsMobileMenuOpen(false)}
                                             >
                                                      Plan Wedding (Free Quotes)
                                             </Link>
                                             <Link
                                                      href="/saved"
                                                      className="text-lg font-semibold text-slate-800 py-3 border-b border-slate-50 flex items-center gap-2 group hover:text-rose-500 transition-colors"
                                                      onClick={() => setIsMobileMenuOpen(false)}
                                             >
                                                      <Heart size={20} className="text-slate-400 group-hover:text-rose-500 transition-colors" />
                                                      <span>Saved Vendors</span>
                                             </Link>

                                             <div className="mt-5 pt-2">
                                                      <a
                                                               href={`${siteConfig.vendorPortalUrl}/login`}
                                                               className="w-full btn-gold !rounded-lg !py-3.5 text-base"
                                                               onClick={() => setIsMobileMenuOpen(false)}
                                                      >
                                                               Vendor Login
                                                      </a>
                                             </div>

                                             <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-center gap-2">
                                                      <Phone size={16} className="text-amber-600" />
                                                      <a
                                                               href={`tel:${siteConfig.supportPhone}`}
                                                               className="text-lg font-bold text-slate-800 hover:text-amber-600 transition-colors"
                                                      >
                                                               {siteConfig.supportPhoneDisplay}
                                                      </a>
                                             </div>
                                    </div>
                           </div>
                  </>
         );
}
