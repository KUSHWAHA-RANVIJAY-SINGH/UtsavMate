'use client';

import { useState, useEffect } from 'react';
import { X, Calendar, Phone, User, MapPin, CheckCircle2, MessageCircle, Loader2 } from 'lucide-react';
import { siteConfig } from '@/lib/constants';

const API_BASE = siteConfig.API_BASE;

export default function GetFreeQuotesModal() {
         const [isOpen, setIsOpen] = useState(false);
         const [isSubmitting, setIsSubmitting] = useState(false);
         const [isSuccess, setIsSuccess] = useState(false);
         const [error, setError] = useState('');
         const [formData, setFormData] = useState({
                  name: '',
                  phone: '',
                  city: '',
                  service: '',
                  eventDate: '',
                  website: '' // Honeypot
         });

         // Close on ESC
         useEffect(() => {
                  const handleEsc = (e: KeyboardEvent) => {
                           if (e.key === 'Escape') setIsOpen(false);
                  };
                  window.addEventListener('keydown', handleEsc);
                  return () => window.removeEventListener('keydown', handleEsc);
         }, []);

         // Prevent body scroll when open
         useEffect(() => {
                  if (isOpen) {
                           document.body.style.overflow = 'hidden';
                  } else {
                           document.body.style.overflow = 'unset';
                  }
                  return () => { document.body.style.overflow = 'unset'; };
         }, [isOpen]);

         const handleOpen = () => {
                  setIsOpen(true);
                  setIsSuccess(false);
                  setError('');
         };

         const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
                  setFormData({ ...formData, [e.target.name]: e.target.value });
         };

         const handleSubmit = async (e: React.FormEvent) => {
                  e.preventDefault();
                  setIsSubmitting(true);
                  setError('');

                  try {
                           const res = await fetch(`${API_BASE}/api/global-leads`, {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify(formData)
                           });

                           const data = await res.json();

                           if (!res.ok) {
                                    throw new Error(data.message || 'Failed to submit request');
                           }

                           setIsSuccess(true);
                  } catch (err: any) {
                           console.error('Lead submission error:', err);
                           setError(err.message || 'Something went wrong. Please try again.');
                  } finally {
                           setIsSubmitting(false);
                  }
         };

         return (
                  <>
                           {/* Trigger Button */}
                           <button
                                    onClick={handleOpen}
                                    className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-full shadow-lg transition-all active:scale-95 text-lg"
                           >
                                    Get Free Quotes
                           </button>

                           {/* Modal Overlay */}
                           {isOpen && (
                                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-300">
                                             {/* Modal Content */}
                                             <div
                                                      className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300"
                                                      onClick={(e) => e.stopPropagation()}
                                             >
                                                      {/* Close Button */}
                                                      <button
                                                               onClick={() => setIsOpen(false)}
                                                               className="absolute top-4 right-4 z-10 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
                                                      >
                                                               <X size={24} />
                                                      </button>

                                                      {!isSuccess ? (
                                                               <div className="flex flex-col">
                                                                        {/* Header */}
                                                                        <div className="bg-orange-500 p-8 text-white">
                                                                                 <h2 className="text-2xl md:text-3xl font-bold mb-2">Plan Your Wedding 💍</h2>
                                                                                 <p className="text-orange-100">Get Free Quotes from Trusted Vendors in your city.</p>
                                                                        </div>

                                                                        {/* Form */}
                                                                        <form onSubmit={handleSubmit} className="p-8 space-y-5">
                                                                                 <input type="text" name="website" className="hidden" value={formData.website} onChange={handleChange} />

                                                                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                                                                          <div className="space-y-1.5">
                                                                                                   <label className="text-sm font-semibold text-slate-700 ml-1">Your Name</label>
                                                                                                   <div className="relative">
                                                                                                            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                                                                            <input
                                                                                                                     type="text"
                                                                                                                     name="name"
                                                                                                                     required
                                                                                                                     placeholder="Full Name"
                                                                                                                     value={formData.name}
                                                                                                                     onChange={handleChange}
                                                                                                                     className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-orange-500 transition-all outline-none"
                                                                                                            />
                                                                                                   </div>
                                                                                          </div>

                                                                                          <div className="space-y-1.5">
                                                                                                   <label className="text-sm font-semibold text-slate-700 ml-1">Phone Number</label>
                                                                                                   <div className="relative">
                                                                                                            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                                                                            <input
                                                                                                                     type="tel"
                                                                                                                     name="phone"
                                                                                                                     required
                                                                                                                     pattern="[6-9][0-9]{9}"
                                                                                                                     title="Please enter a valid 10-digit Indian phone number"
                                                                                                                     placeholder="WhatsApp number"
                                                                                                                     value={formData.phone}
                                                                                                                     onChange={handleChange}
                                                                                                                     className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-orange-500 transition-all outline-none"
                                                                                                            />
                                                                                                   </div>
                                                                                          </div>
                                                                                 </div>

                                                                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                                                                          <div className="space-y-1.5">
                                                                                                   <label className="text-sm font-semibold text-slate-700 ml-1">Your City</label>
                                                                                                   <div className="relative">
                                                                                                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                                                                            <input
                                                                                                                     type="text"
                                                                                                                     name="city"
                                                                                                                     required
                                                                                                                     placeholder="e.g. Ara, Patna"
                                                                                                                     value={formData.city}
                                                                                                                     onChange={handleChange}
                                                                                                                     className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-orange-500 transition-all outline-none"
                                                                                                            />
                                                                                                   </div>
                                                                                          </div>

                                                                                          <div className="space-y-1.5">
                                                                                                   <label className="text-sm font-semibold text-slate-700 ml-1">Event Date</label>
                                                                                                   <div className="relative">
                                                                                                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                                                                            <input
                                                                                                                     type="date"
                                                                                                                     name="eventDate"
                                                                                                                     required
                                                                                                                     min={new Date().toISOString().split('T')[0]}
                                                                                                                     value={formData.eventDate}
                                                                                                                     onChange={handleChange}
                                                                                                                     className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-orange-500 transition-all outline-none"
                                                                                                            />
                                                                                                   </div>
                                                                                          </div>
                                                                                 </div>

                                                                                 <div className="space-y-1.5">
                                                                                          <label className="text-sm font-semibold text-slate-700 ml-1">Service Needed</label>
                                                                                          <select
                                                                                                   name="service"
                                                                                                   required
                                                                                                   value={formData.service}
                                                                                                   onChange={handleChange}
                                                                                                   className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-orange-500 transition-all outline-none appearance-none"
                                                                                          >
                                                                                                   <option value="">Select a service</option>
                                                                                                   {siteConfig.weddingServices.map((service) => (
                                                                                                            <option key={service} value={service}>{service}</option>
                                                                                                   ))}
                                                                                          </select>
                                                                                 </div>

                                                                                 {error && (
                                                                                          <p className="text-red-500 text-sm font-medium animate-bounce">{error}</p>
                                                                                 )}

                                                                                 <button
                                                                                          type="submit"
                                                                                          disabled={isSubmitting}
                                                                                          className="w-full py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold rounded-2xl shadow-lg transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                                                                                 >
                                                                                          {isSubmitting ? (
                                                                                                   <>
                                                                                                            <Loader2 className="animate-spin mr-2" size={20} />
                                                                                                            Sending Request...
                                                                                                   </>
                                                                                          ) : (
                                                                                                   'Get Free Quotes'
                                                                                          )}
                                                                                 </button>
                                                                        </form>
                                                               </div>
                                                      ) : (
                                                               /* Success Screen */
                                                               <div className="p-10 flex flex-col items-center text-center space-y-6 animate-in zoom-in-95 duration-500">
                                                                        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
                                                                                 <CheckCircle2 size={48} />
                                                                        </div>
                                                                        <div>
                                                                                 <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">Thanks for your request! 🎉</h2>
                                                                                 <p className="text-slate-600 leading-relaxed">
                                                                                          We have shared your requirement with trusted vendors. They will contact you shortly with their best quotes.
                                                                                 </p>
                                                                        </div>

                                                                        <div className="flex flex-col w-full gap-3 pt-4">
                                                                                 <a
                                                                                          href={siteConfig.whatsappLink}
                                                                                          target="_blank"
                                                                                          className="w-full py-4 bg-[#25D366] hover:bg-[#1ebd5c] text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-2 transition-all active:scale-95"
                                                                                 >
                                                                                          <MessageCircle size={20} />
                                                                                          Chat on WhatsApp
                                                                                 </a>
                                                                                 <button
                                                                                          onClick={() => setIsOpen(false)}
                                                                                          className="w-full py-4 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-2xl transition-all active:scale-95"
                                                                                 >
                                                                                          Close
                                                                                 </button>
                                                                        </div>
                                                               </div>
                                                      )}
                                             </div>

                                             {/* Close on overlay click */}
                                             <div
                                                      className="absolute inset-0 -z-10"
                                                      onClick={() => setIsOpen(false)}
                                             />
                                    </div>
                           )}
                  </>
         );
}
