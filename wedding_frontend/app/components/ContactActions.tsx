'use client';

import { useState, useEffect } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import LeadCaptureModal from './LeadCaptureModal';
import { siteConfig, toWhatsAppUrl } from '@/lib/constants';

interface ContactActionsProps {
         vendorId: string;
         vendorName: string;
         vendorPhone: string;
         vendorOwner: string;
         vendorCategory?: string;
}

export default function ContactActions({ vendorId, vendorName, vendorPhone, vendorOwner, vendorCategory }: ContactActionsProps) {
         const [isModalOpen, setIsModalOpen] = useState(false);
         const [pendingAction, setPendingAction] = useState<'whatsapp' | 'call' | null>(null);
         const [hasLeadCaptured, setHasLeadCaptured] = useState(false);

         const [isPhoneRevealed, setIsPhoneRevealed] = useState(false);

         // Check localStorage on mount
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

                  // If someone came back explicitly having revealed it
                  const revealed = sessionStorage.getItem(`phone_revealed_${vendorId}`);
                  if (revealed === 'true') {
                           setIsPhoneRevealed(true);
                  }
         }, [vendorId]);

         const handleWhatsApp = () => {
                  setIsPhoneRevealed(true);
                  sessionStorage.setItem(`phone_revealed_${vendorId}`, 'true');
                  const waUrl = toWhatsAppUrl(
                           vendorPhone,
                           `Hi ${vendorName}, I saw your profile on UtsavMate. What are your charges for a wedding on [Date]?`
                  );
                  window.open(waUrl, '_blank', 'noopener,noreferrer');
         };

         const handleCall = () => {
                  setIsPhoneRevealed(true);
                  sessionStorage.setItem(`phone_revealed_${vendorId}`, 'true');
                  window.location.href = `tel:${vendorPhone}`;
         };

         const executeAction = (action: 'whatsapp' | 'call') => {
                  if (action === 'whatsapp') {
                           handleWhatsApp();
                  } else {
                           handleCall();
                  }
         };

         const handleActionClick = (action: 'whatsapp' | 'call', e: React.MouseEvent) => {
                  e.preventDefault();

                  if (hasLeadCaptured) {
                           // If already captured previously, just execute
                           executeAction(action);
                  } else {
                           // Show modal
                           setPendingAction(action);
                           setIsModalOpen(true);
                  }
         };

         const handleModalSuccess = () => {
                  // Save vendor ID in an array in local storage
                  try {
                           const storedIds = localStorage.getItem('UtsavMate_unlocked_vendors');
                           const unlockedVendorIds = storedIds ? JSON.parse(storedIds) as string[] : [];
                           if (!unlockedVendorIds.includes(vendorId)) {
                                    unlockedVendorIds.push(vendorId);
                                    localStorage.setItem('UtsavMate_unlocked_vendors', JSON.stringify(unlockedVendorIds));
                           }
                  } catch (e) {
                           console.error("Error saving unlocked vendor to localStorage", e);
                           // Fallback to storing just this one if JSON parsing fails
                           localStorage.setItem('UtsavMate_unlocked_vendors', JSON.stringify([vendorId]));
                  }

                  setHasLeadCaptured(true);
                  setIsModalOpen(false);

                  // Execute the pending action
                  if (pendingAction) {
                           executeAction(pendingAction);
                  }
                  setPendingAction(null);
         };

         const maskedPhone = vendorPhone && vendorPhone.length >= 10
                  ? `${vendorPhone.substring(0, 5)}*****`
                  : 'Number Hidden';

         const isHighTicket = vendorCategory === 'Car & Vehicle Rent' || vendorCategory === 'Marriage Hall' || vendorCategory === 'Marriage Hall / Lawn';

         return (
                  <>
                           {/* Contact Details */}
                           <div className="space-y-4 mb-4">
                                    <h3 className="font-bold text-slate-800 mb-2">Contact Information</h3>
                                    <div className="flex items-center text-slate-700">
                                             <div className="w-10 h-10 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mr-3 shrink-0">
                                                      <Phone size={18} />
                                             </div>
                                             <div>
                                                      <button
                                                               type="button"
                                                               className="text-xs text-slate-500 hover:text-amber-500 cursor-pointer transition-colors text-left"
                                                               onClick={(e) => handleActionClick('call', e)}
                                                      >
                                                               Phone Number
                                                      </button>
                                                      <p className="font-bold tracking-wide text-lg text-slate-800">
                                                               {isPhoneRevealed ? vendorPhone : maskedPhone}
                                                      </p>
                                             </div>
                                    </div>

                                    {vendorOwner && (
                                             <div className="flex items-center text-slate-700 mt-4">
                                                      <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center mr-3 shrink-0 uppercase">
                                                               <span className="font-bold">{vendorOwner.charAt(0)}</span>
                                                      </div>
                                                      <div>
                                                               <p className="text-xs text-slate-500">Owner / Contact</p>
                                                               <p className="font-medium">{vendorOwner}</p>
                                                      </div>
                                             </div>
                                    )}
                           </div>

                           {isHighTicket && (
                                    <div className="mt-4 text-center px-2">
                                             <p className="text-[13px] font-medium text-amber-700 bg-amber-50 py-1.5 rounded-md border border-amber-100">
                                                      Bookings for this service are securely managed by UtsavMate.
                                             </p>
                                    </div>
                           )}

                           <div className="flex flex-col gap-3 mt-4">
                                    {isHighTicket ? (
                                             <>
                                                      <button
                                                               onClick={() => window.open(toWhatsAppUrl(siteConfig.supportPhone, `Hi UtsavMate Expert, I want to book ${vendorName} for my event.`), '_blank', 'noopener,noreferrer')}
                                                               className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-[17px] text-white bg-[#25D366] hover:bg-[#1ebd5c] shadow-[#25D366]/30 shadow-lg hover:shadow-[#25D366]/50 transition-all duration-300 active:scale-95"
                                                      >
                                                               💬 WhatsApp Booking Desk
                                                      </button>
                                                      <button
                                                               onClick={() => window.location.href = `tel:${siteConfig.supportPhone}`}
                                                               className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-[17px] text-amber-600 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-all duration-300 active:scale-95"
                                                      >
                                                               📞 Call UtsavMate Expert
                                                      </button>
                                             </>
                                    ) : (
                                             <>
                                                      <button
                                                               onClick={(e) => handleActionClick('whatsapp', e)}
                                                               className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-[17px] text-white bg-[#25D366] hover:bg-[#1ebd5c] shadow-[#25D366]/30 shadow-lg hover:shadow-[#25D366]/50 transition-all duration-300 active:scale-95"
                                                      >
                                                               <MessageCircle size={20} className="fill-white" />
                                                               WhatsApp Vendor
                                                      </button>
                                                      <button
                                                               onClick={(e) => handleActionClick('call', e)}
                                                               className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-[17px] text-amber-600 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-all duration-300 active:scale-95"
                                                      >
                                                               <Phone size={18} className="fill-amber-600" />
                                                               Call Vendor
                                                      </button>
                                             </>
                                    )}
                           </div>

                           <LeadCaptureModal
                                    isOpen={isModalOpen}
                                    onClose={() => { setIsModalOpen(false); setPendingAction(null); }}
                                    onSuccess={handleModalSuccess}
                                    vendorId={vendorId}
                                    vendorName={vendorName}
                                    vendorCategory={vendorCategory || ''}
                                    actionType={pendingAction || 'whatsapp'}
                           />
                  </>
         );
}
