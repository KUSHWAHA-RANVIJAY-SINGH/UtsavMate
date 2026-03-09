'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Calendar, Phone, User, Loader2, FileText, CheckCircle2, MessageSquare } from 'lucide-react';
import { siteConfig } from '@/lib/constants';

interface CustomRequestModalProps {
         isOpen: boolean;
         onClose: () => void;
         vendorId: string;
         vendorName: string;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'https://functionwale.onrender.com';

const DESIGN_PREFERENCES = [
         'Traditional', 'Modern', 'Minimalist', 'Floral', 'Custom'
];

export default function CustomRequestModal({ isOpen, onClose, vendorId, vendorName }: CustomRequestModalProps) {
         const [formData, setFormData] = useState({
                  customerName: '',
                  customerPhone: '',
                  eventDate: '',
                  cardType: 'Printed',
                  quantity: '500',
                  designPreference: 'Traditional',
                  colorScheme: '',
                  message: ''
         });
         const [isSubmitting, setIsSubmitting] = useState(false);
         const [error, setError] = useState('');
         const [successData, setSuccessData] = useState<{ phone: string; businessName: string } | null>(null);

         const [mounted, setMounted] = useState(false);

         useEffect(() => {
                  setMounted(true);
         }, []);

         if (!isOpen || !mounted) return null;

         const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
                  setFormData({ ...formData, [e.target.name]: e.target.value });
         };

         const handleSubmit = async (e: React.FormEvent) => {
                  e.preventDefault();
                  setIsSubmitting(true);
                  setError('');

                  try {
                           const res = await fetch(`${API_BASE}/api/card-design-request`, {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({
                                             vendorId,
                                             ...formData,
                                             quantity: formData.cardType !== 'Digital' ? parseInt(formData.quantity) : undefined
                                    })
                           });

                           const data = await res.json();

                           if (!res.ok) {
                                    throw new Error(data.message || 'Failed to submit request');
                           }

                           // Success: Update state with vendor contact info manually passed from backend
                           setSuccessData(data.vendorContact);
                  } catch (err: unknown) {
                           setError(err instanceof Error ? err.message : 'An error occurred. Please try again.');
                           setIsSubmitting(false);
                  }
         };

         const renderSuccessState = () => {
                  if (!successData) return null;

                  const whatsappMessage = encodeURIComponent(`Hi ${successData.businessName}, I just requested a custom wedding card design on UtsavMate for my event on ${formData.eventDate}. My name is ${formData.customerName}. Please share design ideas and quote.`);
                  const whatsappNumber = successData.phone.startsWith('91') ? successData.phone : `91${successData.phone}`;
                  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

                  return (
                           <div className="text-center p-6 space-y-6">
                                    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-500">
                                             <CheckCircle2 size={40} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900">Request Sent Successfully!</h3>
                                    <p className="text-slate-500">
                                             {successData.businessName} has received your design request and preferences. You can now chat with them directly to finalize details!
                                    </p>

                                    <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 space-y-4">
                                             <div>
                                                      <p className="text-xs text-slate-400 font-bold uppercase mb-1">Direct Phone Number</p>
                                                      <p className="text-2xl font-bold tracking-wider text-slate-900">{successData.phone}</p>
                                             </div>
                                    </div>

                                    <div className="space-y-3 pt-4">
                                             <a
                                                      href={whatsappLink}
                                                      target="_blank"
                                                      rel="noopener noreferrer"
                                                      className="w-full bg-[#25D366] hover:bg-[#1ebd5c] text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2"
                                             >
                                                      <MessageSquare size={20} className="fill-white" />
                                                      Chat on WhatsApp Now
                                             </a>
                                             <button
                                                      onClick={onClose}
                                                      className="w-full bg-white text-slate-600 font-bold py-4 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors"
                                             >
                                                      Close & Browse More
                                             </button>
                                    </div>
                           </div>
                  );
         };

         return createPortal(
                  <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                           <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-y-auto max-h-[95vh] animate-in fade-in zoom-in-95 duration-200">
                                    {/* Header */}
                                    <div className="bg-slate-900 p-6 text-white relative">
                                             <button
                                                      onClick={onClose}
                                                      className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors"
                                             >
                                                      <X size={20} />
                                             </button>
                                             <h2 className="text-xl font-display font-bold mb-1">Request Custom Design</h2>
                                             {!successData && (
                                                      <p className="text-slate-300 text-sm">
                                                               Get a personalized quote and designs from <strong className="text-white">{vendorName}</strong>.
                                                      </p>
                                             )}
                                    </div>

                                    {/* Content (Form or Success) */}
                                    {successData ? (
                                             renderSuccessState()
                                    ) : (
                                             <div className="p-6">
                                                      <form onSubmit={handleSubmit} className="space-y-5">
                                                               {/* Personal Details */}
                                                               <div className="space-y-4">
                                                                        <div>
                                                                                 <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name</label>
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
                                                                                                   className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none"
                                                                                          />
                                                                                 </div>
                                                                        </div>

                                                                        <div>
                                                                                 <label className="block text-sm font-semibold text-slate-700 mb-1">WhatsApp / Phone</label>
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
                                                                                                   title="Please enter exactly 10 digits"
                                                                                                   placeholder={`e.g. ${siteConfig.supportPhone}`}
                                                                                                   className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none"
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
                                                                                                   className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none text-slate-700"
                                                                                          />
                                                                                 </div>
                                                                        </div>
                                                               </div>

                                                               <hr className="border-slate-100" />

                                                               {/* Card Preferences */}
                                                               <div className="space-y-4">
                                                                        <div>
                                                                                 <label className="block text-sm font-semibold text-slate-700 mb-2">Requirement Type</label>
                                                                                 <div className="grid grid-cols-3 gap-2">
                                                                                          {['Printed', 'Digital', 'Both'].map((type) => (
                                                                                                   <button
                                                                                                            key={type}
                                                                                                            type="button"
                                                                                                            onClick={() => setFormData({ ...formData, cardType: type })}
                                                                                                            className={`py-2 text-sm font-bold rounded-lg border transition-all ${formData.cardType === type
                                                                                                                     ? 'bg-amber-50 border-amber-500 text-amber-700 shadow-[0_0_0_1px_rgba(245,158,11,1)]'
                                                                                                                     : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                                                                                                                     }`}
                                                                                                   >
                                                                                                            {type}
                                                                                                   </button>
                                                                                          ))}
                                                                                 </div>
                                                                        </div>

                                                                        {formData.cardType !== 'Digital' && (
                                                                                 <div>
                                                                                          <label className="block text-sm font-semibold text-slate-700 mb-2">Estimated Quantity</label>
                                                                                          <div className="grid grid-cols-4 gap-2">
                                                                                                   {['100', '250', '500', '1000+'].map((qty) => (
                                                                                                            <button
                                                                                                                     key={qty}
                                                                                                                     type="button"
                                                                                                                     onClick={() => setFormData({ ...formData, quantity: qty })}
                                                                                                                     className={`py-2 text-sm font-medium rounded-lg border transition-all ${formData.quantity === qty
                                                                                                                              ? 'bg-slate-900 border-slate-900 text-white'
                                                                                                                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                                                                                                                              }`}
                                                                                                            >
                                                                                                                     {qty}
                                                                                                            </button>
                                                                                                   ))}
                                                                                          </div>
                                                                                 </div>
                                                                        )}

                                                                        <div>
                                                                                 <label className="block text-sm font-semibold text-slate-700 mb-2">Design Preference</label>
                                                                                 <select
                                                                                          name="designPreference"
                                                                                          value={formData.designPreference}
                                                                                          onChange={handleChange}
                                                                                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none text-slate-700 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M6%209L12%2015L18%209%22%20stroke%3D%22%2394A3B8%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:right_12px_center]"
                                                                                 >
                                                                                          {DESIGN_PREFERENCES.map(pref => (
                                                                                                   <option key={pref} value={pref}>{pref} Theme</option>
                                                                                          ))}
                                                                                 </select>
                                                                        </div>

                                                                        <div>
                                                                                 <label className="block text-sm font-semibold text-slate-700 mb-1">Color Scheme & Theme <span className="text-slate-400 font-normal">(Optional)</span></label>
                                                                                 <input
                                                                                          name="colorScheme"
                                                                                          type="text"
                                                                                          value={formData.colorScheme}
                                                                                          onChange={handleChange}
                                                                                          placeholder="e.g. Pastel Pink & Gold, Royal Blue..."
                                                                                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none text-sm text-slate-700"
                                                                                 />
                                                                        </div>

                                                                        <div>
                                                                                 <label className="block text-sm font-semibold text-slate-700 mb-1">Additional Message <span className="text-slate-400 font-normal">(Optional)</span></label>
                                                                                 <textarea
                                                                                          name="message"
                                                                                          value={formData.message}
                                                                                          onChange={handleChange}
                                                                                          rows={2}
                                                                                          placeholder="Tell the artisan what you have in mind..."
                                                                                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none resize-none text-sm"
                                                                                 ></textarea>
                                                                        </div>
                                                               </div>

                                                               {error && (
                                                                        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 font-medium">
                                                                                 {error}
                                                                        </div>
                                                               )}

                                                               <button
                                                                        type="submit"
                                                                        disabled={isSubmitting}
                                                                        className="w-full pt-2 mt-2"
                                                               >
                                                                        <div className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-[0_4px_14px_0_rgba(234,88,12,0.39)] transition-all duration-300 flex items-center justify-center gap-2">
                                                                                 {isSubmitting ? (
                                                                                          <>
                                                                                                   <Loader2 size={18} className="animate-spin" />
                                                                                                   SENDING REQUEST...
                                                                                          </>
                                                                                 ) : (
                                                                                          'SUBMIT REQUEST'
                                                                                 )}
                                                                        </div>
                                                               </button>
                                                      </form>
                                             </div>
                                    )}
                           </div>
                  </div>,
                  document.body
         );
}
