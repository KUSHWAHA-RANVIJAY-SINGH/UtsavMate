import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Mail, Phone, Instagram, Facebook } from 'lucide-react';
import { siteConfig } from '@/lib/constants';

export default function Footer() {
         return (
                  <footer className="bg-gray-900 text-gray-300 mt-20">
                           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                                             {/* Column 1: Brand Info */}
                                             <div className="space-y-4">
                                                      <Link href="/" className="inline-flex items-center gap-2.5 focus:outline-none">
                                                               <span className="h-11 w-14 rounded-xl bg-[#1E2228] flex items-center justify-center shadow-sm border border-amber-500/25 overflow-hidden shrink-0">
                                                                        <Image
                                                                                 src="/logo.png"
                                                                                 alt="UtsavMate Logo"
                                                                                 width={56}
                                                                                 height={44}
                                                                                 className="h-full w-full object-cover scale-110"
                                                                        />
                                                               </span>
                                                               <h2 className="text-3xl font-bold text-amber-400">UtsavMate</h2>
                                                      </Link>
                                                      <p className="text-lg font-medium text-gray-200">
                                                               Har Utsav Ka Perfect Saathi ✨
                                                      </p>
                                                      <p className="text-sm text-gray-400 leading-relaxed">
                                                               Discover &amp; book the finest wedding vendors in Ara &amp; Bhojpur. Your dream wedding starts here.
                                                      </p>
                                             </div>

                                             {/* Column 2: Quick Links */}
                                             <div>
                                                      <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
                                                      <ul className="space-y-3">
                                                               <li>
                                                                        <Link href="/" className="hover:text-amber-400 transition-colors">Home</Link>
                                                               </li>
                                                               <li>
                                                                        <Link href="/vendors" className="hover:text-amber-400 transition-colors">Browse Vendors</Link>
                                                               </li>
                                                               <li>
                                                                        <Link href="/categories" className="hover:text-amber-400 transition-colors">Categories</Link>
                                                               </li>
                                                               <li>
                                                                        <Link href="/plan-wedding" className="hover:text-amber-400 transition-colors">Plan Wedding</Link>
                                                               </li>
                                                               <li>
                                                                        <Link href="/saved" className="hover:text-amber-400 transition-colors">Saved</Link>
                                                               </li>
                                                               <li>
                                                                        <a href={`${siteConfig.vendorPortalUrl}/login`} className="hover:text-amber-400 transition-colors">Vendor Login</a>
                                                               </li>
                                                      </ul>
                                             </div>

                                             {/* Column 3: Support & Legal */}
                                             <div>
                                                      <h3 className="text-lg font-semibold text-white mb-4">Support &amp; Legal</h3>
                                                      <ul className="space-y-3">
                                                               <li>
                                                                        <Link href="/about" className="hover:text-orange-400 transition-colors">About Us</Link>
                                                               </li>
                                                               <li>
                                                                        <Link href="/contact" className="hover:text-orange-400 transition-colors">Contact Us</Link>
                                                               </li>
                                                               <li>
                                                                        <Link href="/privacy-policy" className="hover:text-orange-400 transition-colors">Privacy Policy</Link>
                                                               </li>
                                                               <li>
                                                                        <Link href="/terms" className="hover:text-orange-400 transition-colors">Terms &amp; Conditions</Link>
                                                               </li>
                                                      </ul>
                                             </div>

                                             {/* Column 4: Contact & Socials */}
                                             <div>
                                                      <h3 className="text-lg font-semibold text-white mb-4">Contact &amp; Socials</h3>
                                                      <ul className="space-y-3 mb-6">
                                                               <li className="flex items-start gap-3">
                                                                        <MapPin className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
                                                                        <span>Ara, Bhojpur, Bihar</span>
                                                               </li>
                                                               <li className="flex items-center gap-3">
                                                                        <Mail className="w-5 h-5 text-orange-500 shrink-0" />
                                                                        <a href="mailto:contact@utsavmate.in" className="hover:text-orange-400 transition-colors">contact@utsavmate.in</a>
                                                               </li>
                                                               <li className="flex items-center gap-3">
                                                                        <Phone className="w-5 h-5 text-orange-500 shrink-0" />
                                                                        <a href={`tel:${siteConfig.supportPhone}`} className="hover:text-orange-400 transition-colors">
                                                                                 {siteConfig.supportPhoneDisplay}
                                                                        </a>
                                                               </li>
                                                      </ul>
                                                      <div className="flex gap-4">
                                                               <a href="https://www.instagram.com/utsavmate?igsh=cjF2NXh0YzdqMzA1" className="p-2 bg-gray-800 rounded-full hover:bg-orange-500 hover:text-white transition-colors" aria-label="Instagram">
                                                                        <Instagram className="w-5 h-5" />
                                                               </a>
                                                               <a href="https://www.facebook.com/share/1C5n36bdMR/" className="p-2 bg-gray-800 rounded-full hover:bg-orange-500 hover:text-white transition-colors" aria-label="Facebook">
                                                                        <Facebook className="w-5 h-5" />
                                                               </a>
                                                      </div>
                                             </div>
                                    </div>

                                    {/* Bottom Bar */}
                                    <div className="border-t border-gray-800 mt-12 pt-8 pb-24 sm:pb-6 text-center bg-gray-900">
                                             <p className="text-sm text-gray-400 max-w-4xl mx-auto mb-6 px-4">
                                                      <strong className="text-gray-300">Disclaimer:</strong> UtsavMate is a discovery platform designed to connect you with local vendors. All bookings, agreements, and payments happen directly between users and vendors. UtsavMate is not responsible for the services provided by any vendor.
                                             </p>
                                             <p className="text-sm text-gray-500">
                                                      © 2026 UtsavMate. All rights reserved.
                                             </p>
                                    </div>
                           </div>
                  </footer>
         );
}
