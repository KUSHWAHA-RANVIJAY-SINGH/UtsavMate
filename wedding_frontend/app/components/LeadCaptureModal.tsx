'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Calendar, Phone, User, Loader2, FileText, MapPin, Users } from 'lucide-react';
import { siteConfig } from '@/lib/constants';

interface LeadCaptureModalProps {
         isOpen: boolean;
         onClose: () => void;
         onSuccess: () => void;
         vendorId: string;
         vendorName: string;
         vendorCategory: string;
         actionType: 'whatsapp' | 'call';
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'https://functionwale.onrender.com';

export default function LeadCaptureModal({ isOpen, onClose, onSuccess, vendorId, vendorName, vendorCategory, actionType }: LeadCaptureModalProps) {
         const [formData, setFormData] = useState({
                  customerName: '',
                  customerPhone: '',
                  eventDate: '',
                  pickupCity: '',
                  guestCount: '',
                  estimatedQuantity: '',
                  requirements: ''
         });
         const [isSubmitting, setIsSubmitting] = useState(false);
         const [error, setError] = useState('');

         const [mounted, setMounted] = useState(false);

         useEffect(() => {
                  setMounted(true);
         }, []);

         if (!isOpen || !mounted) return null;

         const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
                  setFormData({ ...formData, [e.target.name]: e.target.value });
         };

         const handleSubmit = async (e: React.FormEvent) => {
                  e.preventDefault();
                  setIsSubmitting(true);
                  setError('');

                  try {
                           let finalMessage = `Requested contact via ${actionType} button.`;
                           if (vendorCategory === 'Car & Vehicle Rent' && formData.pickupCity) {
                                    finalMessage += `\nPickup City: ${formData.pickupCity}`;
                           }
                           if (['Marriage Hall / Lawn', 'Catering', 'Decoration'].includes(vendorCategory) && formData.guestCount) {
                                    finalMessage += `\nGuest Count: ${formData.guestCount}`;
                           }
                           if (vendorCategory === 'Wedding Cards & Printing' && formData.estimatedQuantity) {
                                    finalMessage += `\nEstimated Quantity: ${formData.estimatedQuantity}`;
                           }
                           if (formData.requirements) {
                                    finalMessage += `\nRequirements: ${formData.requirements}`;
                           }

                           // Ensure eventDate is present to satisfy backend schema
                           const defaultEventDate = new Date();
                           defaultEventDate.setDate(defaultEventDate.getDate() + 30);
                           const finalEventDate = formData.eventDate || defaultEventDate.toISOString().split('T')[0];

                           const res = await fetch(`${API_BASE}/api/leads`, {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({
                                             customerName: formData.customerName,
                                             customerPhone: formData.customerPhone,
                                             eventDate: finalEventDate,
                                             vendorId,
                                             eventLocation: 'Not Specified',
                                             message: finalMessage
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

         return createPortal(
                  <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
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

                                                      {vendorCategory !== 'Wedding Cards & Printing' && (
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
                                                      )}

                                                      {vendorCategory === 'Car & Vehicle Rent' && (
                                                               <div>
                                                                        <label className="block text-sm font-semibold text-slate-700 mb-1">Pickup City</label>
                                                                        <div className="relative">
                                                                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                                                          <MapPin size={16} className="text-slate-400" />
                                                                                 </div>
                                                                                 <input
                                                                                          type="text"
                                                                                          name="pickupCity"
                                                                                          value={formData.pickupCity}
                                                                                          onChange={handleChange}
                                                                                          placeholder="e.g. Ara, Patna"
                                                                                          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none"
                                                                                 />
                                                                        </div>
                                                               </div>
                                                      )}

                                                      {['Marriage Hall / Lawn', 'Catering', 'Decoration'].includes(vendorCategory) && (
                                                               <div>
                                                                        <label className="block text-sm font-semibold text-slate-700 mb-1">Guest Count</label>
                                                                        <div className="relative">
                                                                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                                                          <Users size={16} className="text-slate-400" />
                                                                                 </div>
                                                                                 <select
                                                                                          name="guestCount"
                                                                                          value={formData.guestCount}
                                                                                          onChange={handleChange as any}
                                                                                          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none text-slate-700 appearance-none"
                                                                                 >
                                                                                          <option value="">Select an option</option>
                                                                                          <option value="Under 100">Under 100</option>
                                                                                          <option value="100 - 300">100 - 300</option>
                                                                                          <option value="300 - 500">300 - 500</option>
                                                                                          <option value="500 - 1000">500 - 1000</option>
                                                                                          <option value="1000+">1000+</option>
                                                                                 </select>
                                                                        </div>
                                                               </div>
                                                      )}

                                                      {vendorCategory === 'Wedding Cards & Printing' && (
                                                               <div>
                                                                        <label className="block text-sm font-semibold text-slate-700 mb-1">Estimated Quantity</label>
                                                                        <div className="relative">
                                                                                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                                                          <FileText size={16} className="text-slate-400" />
                                                                                 </div>
                                                                                 <input
                                                                                          type="number"
                                                                                          name="estimatedQuantity"
                                                                                          value={formData.estimatedQuantity}
                                                                                          onChange={handleChange}
                                                                                          placeholder="e.g. 500"
                                                                                          min="50"
                                                                                          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none text-slate-700"
                                                                                 />
                                                                        </div>
                                                               </div>
                                                      )}

                                                      {!['Car & Vehicle Rent', 'Marriage Hall / Lawn', 'Catering', 'Decoration', 'Wedding Cards & Printing'].includes(vendorCategory) && (
                                                               <div>
                                                                        <label className="block text-sm font-semibold text-slate-700 mb-1">Message / Requirements</label>
                                                                        <textarea
                                                                                 name="requirements"
                                                                                 value={formData.requirements}
                                                                                 onChange={handleChange as any}
                                                                                 rows={2}
                                                                                 placeholder="Any specific requirements?"
                                                                                 className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all outline-none resize-none"
                                                                        ></textarea>
                                                               </div>
                                                      )}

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
                  </div>,
                  document.body
         );
}
