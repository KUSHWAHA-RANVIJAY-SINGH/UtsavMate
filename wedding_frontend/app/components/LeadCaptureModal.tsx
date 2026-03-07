'use client';

import { useState } from 'react';
import { X, Calendar, Phone, User, Loader2 } from 'lucide-react';
import { siteConfig } from '@/lib/constants';

interface LeadCaptureModalProps {
         isOpen: boolean;
         onClose: () => void;
         onSuccess: () => void;
         vendorId: string;
         vendorName: string;
         actionType: 'whatsapp' | 'call';
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'https://functionwale.onrender.com';

export default function LeadCaptureModal({ isOpen, onClose, onSuccess, vendorId, vendorName, actionType }: LeadCaptureModalProps) {
         const [formData, setFormData] = useState({
                  customerName: '',
                  customerPhone: '',
                  eventDate: ''
         });
         const [isSubmitting, setIsSubmitting] = useState(false);
         const [error, setError] = useState('');

         if (!isOpen) return null;

         const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                  setFormData({ ...formData, [e.target.name]: e.target.value });
         };

         const handleSubmit = async (e: React.FormEvent) => {
                  e.preventDefault();
                  setIsSubmitting(true);
                  setError('');

                  try {
                           const res = await fetch(`${API_BASE}/api/leads`, {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({
                                             ...formData,
                                             vendorId,
                                             message: `Requested contact via ${actionType} button.`
                                    })
                           });

                           if (!res.ok) {
                                    const data = await res.json();
                                    throw new Error(data.message || 'Failed to submit details');
                           }

                           // Success: Notify parent
                           onSuccess();
                  } catch (err: unknown) {
                           setError(err instanceof Error ? err.message : 'An error occurred. Please try again.');
                  } finally {
                           setIsSubmitting(false);
                  }
         };

         return (
                  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                           <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                                    {/* Header */}
                                    <div className="bg-amber-500 p-6 text-white relative">
                                             <button
                                                      onClick={onClose}
                                                      className="absolute top-4 right-4 text-white/80 hover:text-white bg-black/10 hover:bg-black/20 rounded-full p-1 transition-colors"
                                             >
                                                      <X size={20} />
                                             </button>
                                             <h2 className="text-xl font-display font-bold mb-1">View Contact Details</h2>
                                             <p className="text-amber-50 text-sm">
                                                      Please enter your details to {actionType === 'whatsapp' ? 'WhatsApp' : 'call'} <strong className="text-white">{vendorName}</strong>.
                                             </p>
                                    </div>

                                    {/* Form */}
                                    <div className="p-6">
                                             <form onSubmit={handleSubmit} className="space-y-4">
                                                      <div>
                                                               <label className="block text-sm font-semibold text-slate-700 mb-1">Your Name</label>
                                                               <div className="relative">
                                                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                                                 <User size={16} className="text-slate-400" />
                                                                        </div>
                                                                        <input
                                                                                 type="text"
                                                                                 name="customerName"
                                                                                 value={formData.customerName}
                                                                                 onChange={handleChange}
                                                                                 required
                                                                                 autoFocus
                                                                                 placeholder="e.g. Rahul Sharma"
                                                                                 className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none"
                                                                        />
                                                               </div>
                                                      </div>

                                                      <div>
                                                               <label className="block text-sm font-semibold text-slate-700 mb-1">WhatsApp / Phone Number</label>
                                                               <div className="relative">
                                                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                                                 <Phone size={16} className="text-slate-400" />
                                                                        </div>
                                                                        <input
                                                                                 type="tel"
                                                                                 name="customerPhone"
                                                                                 value={formData.customerPhone}
                                                                                 onChange={handleChange}
                                                                                 required
                                                                                 pattern="[0-9]{10}"
                                                                                 maxLength={10}
                                                                                 minLength={10}
                                                                                 title="Please enter exactly 10 digits"
                                                                                 placeholder={`e.g. ${siteConfig.supportPhone}`}
                                                                                 className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none"
                                                                        />
                                                               </div>
                                                      </div>

                                                      <div>
                                                               <label className="block text-sm font-semibold text-slate-700 mb-1">Event Date</label>
                                                               <div className="relative">
                                                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                                                 <Calendar size={16} className="text-slate-400" />
                                                                        </div>
                                                                        <input
                                                                                 type="date"
                                                                                 name="eventDate"
                                                                                 value={formData.eventDate}
                                                                                 onChange={handleChange}
                                                                                 required
                                                                                 min={new Date().toISOString().split('T')[0]}
                                                                                 className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none text-slate-700"
                                                                        />
                                                               </div>
                                                      </div>

                                                      {error && (
                                                               <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100">
                                                                        {error}
                                                               </div>
                                                      )}

                                                      <button
                                                               type="submit"
                                                               disabled={isSubmitting}
                                                               className="w-full mt-2 py-3 bg-amber-500 hover:bg-amber-600 outline-none focus:ring-4 focus:ring-amber-500/30 text-white font-bold rounded-xl shadow-lg shadow-amber-500/30 transition-all duration-300 flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                                                      >
                                                               {isSubmitting ? (
                                                                        <>
                                                                                 <Loader2 size={18} className="animate-spin mr-2" />
                                                                                 Connecting...
                                                                        </>
                                                               ) : (
                                                                        `Continue to ${actionType === 'whatsapp' ? 'WhatsApp' : 'Call'}`
                                                               )}
                                                      </button>

                                                      <p className="text-center text-xs text-slate-400 mt-4">
                                                               Only asked once. We'll remember you for other vendors.
                                                      </p>
                                             </form>
                                    </div>
                           </div>
                  </div>
         );
}
