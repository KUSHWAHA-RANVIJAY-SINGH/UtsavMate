'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Calendar, Phone, User, Loader2, CheckCircle2, MessageSquare, BookOpen } from 'lucide-react';
import { siteConfig } from '@/lib/constants';

interface PanditLeadModalProps {
         isOpen: boolean;
         onClose: () => void;
         vendorId: string;
         vendorName: string;
         vendorPhone: string;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'https://functionwale.onrender.com';

const RITUALS = [
         'Wedding Puja (Vivah)', 'Griha Pravesh', 'Satyanarayan Puja', 'Mundan Sanskar', 'Engagement (Sagai)', 'Other'
];

export default function PanditLeadModal({ isOpen, onClose, vendorId, vendorName, vendorPhone }: PanditLeadModalProps) {
         const [formData, setFormData] = useState({
                  customerName: '',
                  customerPhone: '',
                  eventDate: '',
                  ritualNeeded: 'Wedding Puja (Vivah)',
                  message: ''
         });
         const [isSubmitting, setIsSubmitting] = useState(false);
         const [error, setError] = useState('');
         const [isSuccess, setIsSuccess] = useState(false);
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
                           const res = await fetch(`${API_BASE}/api/leads`, {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify({
                                             vendorId,
                                             customerName: formData.customerName,
                                             customerPhone: formData.customerPhone,
                                             eventDate: formData.eventDate,
                                             ritualNeeded: formData.ritualNeeded,
                                             message: formData.message || `Interested in ${formData.ritualNeeded}`,
                                             eventLocation: 'Not Specified' // Default as it's now optional in DB but controller might expect it if not updated
                                    })
                           });

                           const data = await res.json();

                           if (!res.ok) {
                                    throw new Error(data.message || 'Failed to submit request');
                           }

                           setIsSuccess(true);
                           // Auto open dialer on mobile
                           if (/Android|iPhone/i.test(navigator.userAgent)) {
                                    window.location.href = `tel:${vendorPhone}`;
                           }
                  } catch (err: unknown) {
                           setError(err instanceof Error ? err.message : 'An error occurred. Please try again.');
                           setIsSubmitting(false);
                  }
         };

         const handleCopyNumber = () => {
                  navigator.clipboard.writeText(vendorPhone);
                  alert('Phone number copied to clipboard!');
         };

         const renderSuccessState = () => {
                  return (
                           <div className="text-center p-6 space-y-6">
                                    <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 text-emerald-500">
                                             <CheckCircle2 size={40} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-slate-900">Details Shared!</h3>
                                    <p className="text-slate-500">
                                             Your request for <strong>{formData.ritualNeeded}</strong> has been sent to <strong>{vendorName}</strong>.
                                    </p>

                                    <div className="bg-orange-50 p-6 rounded-2xl border border-orange-100 space-y-4">
                                             <div>
                                                      <p className="text-xs text-orange-800 font-bold uppercase mb-1">Direct Phone Number</p>
                                                      <p className="text-3xl font-extrabold tracking-wider text-slate-900">{vendorPhone}</p>
                                             </div>
                                    </div>

                                    <div className="space-y-3 pt-4">
                                             <a
                                                      href={`tel:${vendorPhone}`}
                                                      className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
                                             >
                                                      <Phone size={20} />
                                                      CONTINUE TO CALL
                                             </a>
                                             <button
                                                      onClick={handleCopyNumber}
                                                      className="w-full bg-white text-slate-600 font-bold py-4 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors"
                                             >
                                                      Copy Phone Number
                                             </button>
                                             <button
                                                      onClick={onClose}
                                                      className="w-full text-slate-400 font-medium py-2 hover:text-slate-600 transition-colors text-sm"
                                             >
                                                      Close
                                             </button>
                                    </div>

                                    <p className="text-[10px] text-slate-400 italic">
                                             "Your details will be shared with Pandit Ji only for this booking"
                                    </p>
                           </div>
                  );
         };

         return createPortal(
                  <div className="fixed inset-0 z-[99999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
                           <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-y-auto max-h-[95vh] animate-in fade-in zoom-in-95 duration-200">
                                    {/* Header */}
                                    <div className="bg-gradient-to-r from-orange-600 to-orange-500 p-6 text-white relative">
                                             <button
                                                      onClick={onClose}
                                                      className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2 transition-colors"
                                             >
                                                      <X size={20} />
                                             </button>
                                             <h2 className="text-2xl font-display font-bold mb-1">Connect with Pandit Ji</h2>
                                             {!isSuccess && (
                                                      <p className="text-orange-50 text-sm opacity-90">
                                                               Fill details to see <strong className="text-white">{vendorName}</strong>'s number.
                                                      </p>
                                             )}
                                    </div>

                                    {/* Content (Form or Success) */}
                                    {isSuccess ? (
                                             renderSuccessState()
                                    ) : (
                                             <div className="p-6">
                                                      <form onSubmit={handleSubmit} className="space-y-5">
                                                               <div className="space-y-4">
                                                                        <div>
                                                                                 <label className="block text-sm font-bold text-slate-700 mb-1">Full Name</label>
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
                                                                                                   placeholder="e.g. Rahul Sharma"
                                                                                                   className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all outline-none"
                                                                                          />
                                                                                 </div>
                                                                        </div>

                                                                        <div>
                                                                                 <label className="block text-sm font-bold text-slate-700 mb-1">Phone Number</label>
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
                                                                                                   placeholder="10 digit mobile number"
                                                                                                   className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all outline-none"
                                                                                          />
                                                                                 </div>
                                                                        </div>

                                                                        <div className="grid grid-cols-1 gap-4">
                                                                                 <div>
                                                                                          <label className="block text-sm font-bold text-slate-700 mb-1">Ceremony Date</label>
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
                                                                                                            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all outline-none text-slate-700"
                                                                                                   />
                                                                                          </div>
                                                                                 </div>
                                                                        </div>

                                                                        <div>
                                                                                 <label className="block text-sm font-bold text-slate-700 mb-1">Ritual Needed</label>
                                                                                 <div className="relative">
                                                                                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                                                                   <BookOpen size={16} className="text-slate-400" />
                                                                                          </div>
                                                                                          <select
                                                                                                   name="ritualNeeded"
                                                                                                   value={formData.ritualNeeded}
                                                                                                   onChange={handleChange}
                                                                                                   className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all outline-none text-slate-700 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cpath%20d%3D%22M6%209L12%2015L18%209%22%20stroke%3D%22%2394A3B8%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:right_12px_center]"
                                                                                          >
                                                                                                   {RITUALS.map(ritual => (
                                                                                                            <option key={ritual} value={ritual}>{ritual}</option>
                                                                                                   ))}
                                                                                          </select>
                                                                                 </div>
                                                                        </div>
                                                               </div>

                                                               {error && (
                                                                        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-lg border border-red-100 font-medium">
                                                                                 {error}
                                                                        </div>
                                                               )}

                                                               <div className="pt-2">
                                                                        <button
                                                                                 type="submit"
                                                                                 disabled={isSubmitting}
                                                                                 className="w-full py-4 bg-orange-600 hover:bg-orange-700 text-white font-bold rounded-xl shadow-lg shadow-orange-500/30 transition-all flex items-center justify-center gap-2"
                                                                        >
                                                                                 {isSubmitting ? (
                                                                                          <>
                                                                                                   <Loader2 size={18} className="animate-spin" />
                                                                                                   SENDING...
                                                                                          </>
                                                                                 ) : (
                                                                                          'CONTINUE TO CALL'
                                                                                 )}
                                                                        </button>
                                                                        <p className="text-[10px] text-center text-slate-400 mt-4 italic">
                                                                                 "Your details will be shared with Pandit Ji only for this booking"
                                                                        </p>
                                                               </div>
                                                      </form>
                                             </div>
                                    )}
                           </div>
                  </div>,
                  document.body
         );
}
