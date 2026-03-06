'use client';

import React, { useState } from 'react';
import { Share2 } from 'lucide-react';
import SharePopup from './SharePopup';

interface ShareProfileButtonProps {
         vendorName: string;
         vendorDistrict?: string;
         vendorPrice?: number;
         slug?: string;
         vendorId: string;
         className?: string;
         showText?: boolean;
}

const ShareProfileButton: React.FC<ShareProfileButtonProps> = ({
         vendorName,
         vendorDistrict,
         vendorPrice,
         slug,
         vendorId,
         className = "",
         showText = true
}) => {
         const [isPopupOpen, setIsPopupOpen] = useState(false);

         return (
                  <>
                           <button
                                    onClick={() => setIsPopupOpen(true)}
                                    className={`flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border-2 border-slate-100 bg-slate-50/50 text-slate-600 font-bold hover:bg-slate-100 hover:border-slate-200 transition-all active:scale-95 group ${className}`}
                                    title="Share Profile"
                           >
                                    <Share2 size={18} className="group-hover:scale-110 transition-transform" />
                                    {showText && <span>Share Profile</span>}
                           </button>

                           <SharePopup
                                    isOpen={isPopupOpen}
                                    onClose={() => setIsPopupOpen(false)}
                                    vendorName={vendorName}
                                    vendorDistrict={vendorDistrict}
                                    vendorPrice={vendorPrice}
                                    slug={slug}
                                    vendorId={vendorId}
                           />
                  </>
         );
};

export default ShareProfileButton;
