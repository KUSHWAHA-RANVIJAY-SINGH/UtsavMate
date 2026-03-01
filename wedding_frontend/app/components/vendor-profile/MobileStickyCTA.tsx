'use client';

import { Phone, MessageCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import LeadCaptureModal from '../LeadCaptureModal';

interface MobileStickyCTAProps {
         vendorPhone: string;
         vendorId: string;
         vendorName: string;
}

export default function MobileStickyCTA({ vendorPhone, vendorId, vendorName }: MobileStickyCTAProps) {
         const [isModalOpen, setIsModalOpen] = useState(false);
         const [pendingAction, setPendingAction] = useState<'whatsapp' | 'call' | null>(null);
         const [hasLeadCaptured, setHasLeadCaptured] = useState(false);

         useEffect(() => {
                  const captured = localStorage.getItem('UtsavMate_lead_captured');
                  if (captured === 'true') {
                           setHasLeadCaptured(true);
                  }
         }, []);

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
                  localStorage.setItem('UtsavMate_lead_captured', 'true');
                  setHasLeadCaptured(true);
                  setIsModalOpen(false);
                  if (pendingAction) {
                           executeAction(pendingAction);
                  }
                  setPendingAction(null);
         };

         return (
                  <>
                           {/* Spacer to prevent content from hiding behind the sticky bar on mobile */}
                           <div className="h-20 md:hidden w-full"></div>

                           {/* Floating Round WhatsApp Button for Vendor (triggers lead form) */}
                           <button
                                    onClick={(e) => handleActionClick('whatsapp', e)}
                                    className="fixed bottom-[90px] right-4 sm:right-6 bg-[#25D366] text-white p-3.5 rounded-full shadow-2xl hover:scale-105 transition-transform z-[100] md:hidden flex items-center justify-center animate-bounce-slow"
                                    aria-label="Chat with Vendor on WhatsApp"
                           >
                                    <MessageCircle size={28} className="fill-white" />
                           </button>

                           <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 p-3 md:hidden shadow-[0_-10px_20px_rgba(0,0,0,0.05)] safe-area-pb">
                                    <div className="flex gap-3 max-w-sm mx-auto">
                                             <button
                                                      onClick={(e) => handleActionClick('whatsapp', e)}
                                                      className="flex-1 min-h-[48px] flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebd5c] text-white font-bold text-[15px] shadow-sm transition-colors active:scale-95"
                                             >
                                                      <MessageCircle size={18} className="fill-white" />
                                                      <span className="truncate">WhatsApp krein</span>
                                             </button>

                                             <button
                                                      onClick={(e) => handleActionClick('call', e)}
                                                      className="flex-1 min-h-[48px] flex items-center justify-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-[15px] shadow-sm transition-colors active:scale-95"
                                             >
                                                      <Phone size={18} className="fill-white" />
                                                      <span className="truncate">Call karein</span>
                                             </button>
                                    </div>
                           </div>

                           <LeadCaptureModal
                                    isOpen={isModalOpen}
                                    onClose={() => { setIsModalOpen(false); setPendingAction(null); }}
                                    onSuccess={handleModalSuccess}
                                    vendorId={vendorId}
                                    vendorName={vendorName}
                                    actionType={pendingAction || 'whatsapp'}
                           />
                  </>
         );
}
