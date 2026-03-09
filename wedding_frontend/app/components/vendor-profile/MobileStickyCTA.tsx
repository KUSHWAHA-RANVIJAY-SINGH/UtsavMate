'use client';

import { Phone, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import LeadCaptureModal from '../LeadCaptureModal';
import { siteConfig } from '@/lib/constants';

interface MobileStickyCTAProps {
         vendorPhone: string;
         vendorId: string;
         vendorName: string;
         vendorCategory?: string;
}

export default function MobileStickyCTA({ vendorPhone, vendorId, vendorName, vendorCategory }: MobileStickyCTAProps) {
         const [isModalOpen, setIsModalOpen] = useState(false);
         const [pendingAction, setPendingAction] = useState<'whatsapp' | 'call' | null>(null);
         const [hasLeadCaptured, setHasLeadCaptured] = useState(false);

         useEffect(() => {
                  try {
                           const storedIds = localStorage.getItem('UtsavMate_unlocked_vendors');
                           if (storedIds) {
                                    const unlockedVendorIds = JSON.parse(storedIds) as string[];
                                    if (unlockedVendorIds.includes(vendorId)) {
                                             setHasLeadCaptured(true);
                                    }
                           }
                  } catch (e) {
                           console.error("Error reading unlocked vendors from localStorage", e);
                  }
         }, [vendorId]);

         const executeAction = (action: 'whatsapp' | 'call') => {
                  if (action === 'whatsapp') {
                           sessionStorage.setItem(`phone_revealed_${vendorId}`, 'true');
                           const waUrl = `https://wa.me/91${vendorPhone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi ${vendorName}, I saw your profile on UtsavMate. Need a free quote for my wedding.`)}`;
                           window.open(waUrl, '_blank', 'noopener,noreferrer');
                  } else {
                           sessionStorage.setItem(`phone_revealed_${vendorId}`, 'true');
                           window.location.href = `tel:${vendorPhone}`;
                  }
         };

         const handleActionClick = (action: 'whatsapp' | 'call', e: React.MouseEvent) => {
                  e.preventDefault();
                  if (hasLeadCaptured) {
                           executeAction(action);
                  } else {
                           setPendingAction(action);
                           setIsModalOpen(true);
                  }
         };

         const handleModalSuccess = () => {
                  try {
                           const storedIds = localStorage.getItem('UtsavMate_unlocked_vendors');
                           const unlockedVendorIds = storedIds ? JSON.parse(storedIds) as string[] : [];
                           if (!unlockedVendorIds.includes(vendorId)) {
                                    unlockedVendorIds.push(vendorId);
                                    localStorage.setItem('UtsavMate_unlocked_vendors', JSON.stringify(unlockedVendorIds));
                           }
                  } catch (e) {
                           console.error("Error saving unlocked vendor to localStorage", e);
                           localStorage.setItem('UtsavMate_unlocked_vendors', JSON.stringify([vendorId]));
                  }

                  setHasLeadCaptured(true);
                  setIsModalOpen(false);
                  if (pendingAction) {
                           executeAction(pendingAction);
                  }
                  setPendingAction(null);
         };

         const isHighTicket = vendorCategory === 'Car & Vehicle Rent' || vendorCategory === 'Marriage Hall' || vendorCategory === 'Marriage Hall / Lawn';

         return (
                  <>
                           {/* Spacer to prevent content from hiding behind the sticky bar on mobile */}
                           <div className="h-[120px] md:hidden w-full"></div>

                           {/* Floating Round WhatsApp Button for Vendor (triggers lead form) */}
                           <button
                                    onClick={(e) => isHighTicket ? window.open(`https://wa.me/91${siteConfig.supportPhone}?text=${encodeURIComponent(`Hi UtsavMate Expert, I want to book ${vendorName} for my event.`)}`, '_blank', 'noopener,noreferrer') : handleActionClick('whatsapp', e)}
                                    className="fixed bottom-[110px] right-4 sm:right-6 bg-[#25D366] text-white p-3.5 rounded-full shadow-2xl hover:scale-105 transition-transform z-[100] md:hidden flex items-center justify-center animate-bounce-slow"
                                    aria-label={isHighTicket ? "WhatsApp Booking Desk" : "Chat with Vendor on WhatsApp"}
                           >
                                    <MessageCircle size={28} className="fill-white" />
                           </button>

                           <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 p-3 pb-5 md:hidden shadow-[0_-10px_20px_rgba(0,0,0,0.05)] safe-area-pb flex flex-col gap-2">
                                    {isHighTicket && (
                                             <div className="text-center w-full pb-1">
                                                      <p className="text-[12px] font-medium text-amber-700 bg-amber-50/80 py-1 px-2 rounded border border-amber-100 inline-block">
                                                               Bookings for this service are securely managed by UtsavMate.
                                                      </p>
                                             </div>
                                    )}
                                    <div className="flex gap-3 max-w-sm mx-auto w-full">
                                             {isHighTicket ? (
                                                      <>
                                                               <button
                                                                        onClick={() => window.open(`https://wa.me/91${siteConfig.supportPhone}?text=${encodeURIComponent(`Hi UtsavMate Expert, I want to book ${vendorName} for my event.`)}`, '_blank', 'noopener,noreferrer')}
                                                                        className="flex-1 min-h-[48px] flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] hover:bg-[#1ebd5c] text-white font-bold text-[14px] shadow-sm transition-colors active:scale-95"
                                                               >
                                                                        <span className="truncate">💬 WhatsApp</span>
                                                               </button>

                                                               <button
                                                                        onClick={() => window.location.href = `tel:${siteConfig.supportPhone}`}
                                                                        className="flex-1 min-h-[48px] flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-[14px] shadow-sm transition-colors active:scale-95"
                                                               >
                                                                        <span className="truncate">📞 Call Expert</span>
                                                               </button>
                                                      </>
                                             ) : (
                                                      <>
                                                               <button
                                                                        onClick={(e) => handleActionClick('whatsapp', e)}
                                                                        className="flex-1 min-h-[48px] flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebd5c] text-white font-bold text-[15px] shadow-sm transition-colors active:scale-95"
                                                               >
                                                                        <MessageCircle size={18} className="fill-white" />
                                                                        <span className="truncate">WhatsApp Vendor</span>
                                                               </button>

                                                               <button
                                                                        onClick={(e) => handleActionClick('call', e)}
                                                                        className="flex-1 min-h-[48px] flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-[15px] shadow-sm transition-colors active:scale-95"
                                                               >
                                                                        <Phone size={18} className="fill-white" />
                                                                        <span className="truncate">Call Vendor</span>
                                                               </button>
                                                      </>
                                             )}
                                    </div>
                           </div>

                           <LeadCaptureModal
                                    isOpen={isModalOpen}
                                    onClose={() => setIsModalOpen(false)}
                                    onSuccess={handleModalSuccess}
                                    vendorId={vendorId}
                                    vendorName={vendorName}
                                    vendorCategory={vendorCategory || ''}
                                    actionType={pendingAction || 'whatsapp'}
                           />
                  </>
         );
}
