'use client';

import React, { useEffect, useState } from 'react';
import { X, MessageCircle, Facebook, Send, Copy, Check } from 'lucide-react';
import toast from 'react-hot-toast';

interface SharePopupProps {
         isOpen: boolean;
         onClose: () => void;
         vendorName: string;
         vendorDistrict?: string;
         vendorPrice?: number;
         slug?: string;
         vendorId: string;
}

const SharePopup: React.FC<SharePopupProps> = ({
         isOpen,
         onClose,
         vendorName,
         vendorDistrict = "Bihar",
         vendorPrice = 0,
         slug,
         vendorId
}) => {
         const [mounted, setMounted] = useState(false);
         const [copied, setCopied] = useState(false);

         useEffect(() => {
                  setMounted(true);
         }, []);

         if (!isOpen || !mounted) return null;

         // Generate the SEO-friendly URL
         const baseUrl = "https://utsavmate.in/vendor/";
         const profileSlug = slug || vendorId;
         const shareUrl = `${baseUrl}${profileSlug}?ref=share`;

         const shareText = `Check this vendor on UtsavMate:
${vendorName} - ${vendorDistrict}
Starting price ₹${vendorPrice.toLocaleString('en-IN')}
${shareUrl}`;

         const handleCopy = async () => {
                  try {
                           await navigator.clipboard.writeText(shareUrl);
                           setCopied(true);
                           toast.success('Vendor profile link copied successfully');
                           setTimeout(() => setCopied(false), 2000);
                  } catch (err) {
                           toast.error('Failed to copy link');
                  }
         };

         const shareLinks = [
                  {
                           name: 'WhatsApp',
                           icon: <MessageCircle size={24} className="text-emerald-500" />,
                           color: 'bg-emerald-50 hover:bg-emerald-100',
                           url: `https://wa.me/?text=${encodeURIComponent(shareText)}`,
                  },
                  {
                           name: 'Facebook',
                           icon: <Facebook size={24} className="text-blue-600" />,
                           color: 'bg-blue-50 hover:bg-blue-100',
                           url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
                  },
                  {
                           name: 'Telegram',
                           icon: <Send size={24} className="text-sky-500" />,
                           color: 'bg-sky-50 hover:bg-sky-100',
                           url: `https://t.me/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`,
                  },
         ];

         return (
                  <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                           {/* Backdrop */}
                           <div
                                    className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300"
                                    onClick={onClose}
                           ></div>

                           {/* Modal */}
                           <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-300">
                                    {/* Header */}
                                    <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                                             <div>
                                                      <h3 className="text-lg font-bold text-slate-800">Share Profile</h3>
                                                      <p className="text-xs text-slate-500 mt-0.5">Share {vendorName} with family</p>
                                             </div>
                                             <button
                                                      onClick={onClose}
                                                      className="p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                                             >
                                                      <X size={20} />
                                             </button>
                                    </div>

                                    {/* Body */}
                                    <div className="p-6 space-y-6">
                                             {/* Share Options Grid */}
                                             <div className="grid grid-cols-3 gap-4">
                                                      {shareLinks.map((link) => (
                                                               <a
                                                                        key={link.name}
                                                                        href={link.url}
                                                                        target="_blank"
                                                                        rel="noopener noreferrer"
                                                                        className={`flex flex-col items-center gap-2 p-4 rounded-2xl transition-all active:scale-95 ${link.color}`}
                                                               >
                                                                        {link.icon}
                                                                        <span className="text-xs font-semibold text-slate-700">{link.name}</span>
                                                               </a>
                                                      ))}
                                             </div>

                                             {/* Link Copy Box */}
                                             <div className="space-y-3">
                                                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Profile Link</label>
                                                      <div className="flex items-center gap-2 p-1.5 bg-slate-50 border border-slate-200 rounded-2xl">
                                                               <input
                                                                        type="text"
                                                                        readOnly
                                                                        value={shareUrl}
                                                                        className="flex-1 bg-transparent border-none text-sm text-slate-600 px-3 outline-none min-w-0"
                                                               />
                                                               <button
                                                                        onClick={handleCopy}
                                                                        className={`flex-shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm transition-all active:scale-95 ${copied
                                                                                          ? 'bg-emerald-500 text-white'
                                                                                          : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-300'
                                                                                 }`}
                                                               >
                                                                        {copied ? <Check size={16} /> : <Copy size={16} />}
                                                                        {copied ? 'Copied' : 'Copy'}
                                                               </button>
                                                      </div>
                                             </div>
                                    </div>

                                    {/* Footer */}
                                    <div className="p-4 bg-slate-50/50 border-t border-slate-100 text-center">
                                             <p className="text-[10px] text-slate-400 font-medium">UtsavMate - Trusted Wedding Marketplace</p>
                                    </div>
                           </div>
                  </div>
         );
};

export default SharePopup;
