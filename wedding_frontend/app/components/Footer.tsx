// app/components/Footer.tsx
import Link from 'next/link';

const categories = [
         'Marriage Hall', 'Catering', 'Gol-Gappa/Chaat', 'Ice-Cream Stalls',
         'Decoration', 'Band/DJ/Orchestra', 'Makeup Artist',
         'Photography & Video', 'Clothes on Rent',
];

export default function Footer() {
         return (
                  <footer style={{ background: 'var(--navy)' }} className="text-gray-300 mt-20">
                           <div className="max-w-6xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
                                    {/* Brand */}
                                    <div>
                                             <div className="flex items-center gap-2 mb-4">
                                                      {/* eslint-disable-next-line @next/next/no-img-element */}
                                                      <img src="/logo.png" alt="Functionwale" className="h-12 w-auto bg-white/10 rounded p-1" />
                                             </div>
                                             <p className="text-sm leading-relaxed text-gray-400">
                                                      Ara &amp; Bhojpur's trusted wedding marketplace. Find local vendors for
                                                      every wedding need — from halls to halwai.
                                             </p>
                                             <p className="text-xs text-gray-500 mt-4">📍 Ara, Bhojpur, Bihar</p>
                                    </div>

                                    {/* Categories */}
                                    <div>
                                             <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Services</h4>
                                             <ul className="space-y-2">
                                                      {categories.map((cat) => (
                                                               <li key={cat}>
                                                                        <Link
                                                                                 href={`/vendors?serviceCategory=${encodeURIComponent(cat)}`}
                                                                                 className="text-sm text-gray-400 hover:text-[#C9A84C] transition-colors"
                                                                        >
                                                                                 {cat}
                                                                        </Link>
                                                               </li>
                                                      ))}
                                             </ul>
                                    </div>

                                    {/* Quick links */}
                                    <div>
                                             <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Quick Links</h4>
                                             <ul className="space-y-2 text-sm text-gray-400">
                                                      <li><Link href="/" className="hover:text-[#C9A84C] transition-colors">Home</Link></li>
                                                      <li><Link href="/vendors" className="hover:text-[#C9A84C] transition-colors">Browse Vendors</Link></li>
                                                      <li><Link href="/dashboard" className="hover:text-[#C9A84C] transition-colors">Vendor Dashboard</Link></li>
                                                      <li><a href="tel:+91XXXXXXXXXX" className="hover:text-[#C9A84C] transition-colors">Contact Us</a></li>
                                             </ul>
                                             <div className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10">
                                                      <p className="text-xs text-gray-400">Are you a vendor?</p>
                                                      <Link href="/dashboard" className="btn-gold mt-2 text-xs px-4 py-2 block text-center">
                                                               List Your Business Free
                                                      </Link>
                                             </div>
                                    </div>
                           </div>

                           <div className="border-t border-white/10 py-4 text-center text-xs text-gray-500">
                                    © {new Date().getFullYear()} Functionwale. Made with ❤️ for Ara, Bhojpur.
                           </div>
                  </footer>
         );
}
