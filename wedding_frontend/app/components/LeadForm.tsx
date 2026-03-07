// app/components/LeadForm.tsx – Quote request form for customers
'use client';
import { useState, FormEvent } from 'react';
import { siteConfig } from '@/lib/constants';

interface LeadFormProps {
         vendorId: string;
         vendorName: string;
         isHighTicket?: boolean;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? 'https://functionwale.onrender.com';

export default function LeadForm({ vendorId, vendorName, isHighTicket }: LeadFormProps) {
         const [form, setForm] = useState({
                  customerName: '',
                  customerPhone: '',
                  customerEmail: '',
                  eventDate: '',
                  eventLocation: '',
                  message: '',
         });
         const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
         const [errorMsg, setErrorMsg] = useState('');

         const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
                  setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

         const handleSubmit = async (e: FormEvent) => {
                  e.preventDefault();
                  setStatus('loading');
                  setErrorMsg('');
                  try {
                           const payload = {
                                    customerName: form.customerName,
                                    customerPhone: form.customerPhone,
                                    customerEmail: form.customerEmail,
                                    eventDate: form.eventDate,
                                    eventLocation: form.eventLocation,
                                    message: form.message,
                                    vendorId
                           };

                           const res = await fetch(`${API_BASE}/api/leads`, {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify(payload),
                           });
                           if (!res.ok) {
                                    const data = await res.json();
                                    throw new Error(data.message ?? 'Failed to send request');
                           }
                           setStatus('success');
                           setForm({ customerName: '', customerPhone: '', customerEmail: '', eventDate: '', eventLocation: '', message: '' });
                  } catch (err: unknown) {
                           setStatus('error');
                           setErrorMsg(err instanceof Error ? err.message : 'Something went wrong');
                  }
         };

         return (
                  <div className={`card p-6 border ${isHighTicket ? 'border-amber-400 bg-amber-50/30' : 'border-[#E8C96A]/30'}`}>
                           <h3 className="text-xl font-bold mb-1" style={{ fontFamily: 'Playfair Display, serif', color: 'var(--navy)' }}>
                                    {isHighTicket ? '📅 Request Availability' : '💬 Get a Free Quote'}
                           </h3>
                           <p className="text-sm text-gray-600 mb-5">
                                    {isHighTicket
                                             ? `Secure your booking for ${vendorName}`
                                             : <>Send an enquiry to <span className="font-semibold text-[#C9A84C]">{vendorName}</span></>
                                    }
                           </p>

                           {status === 'success' ? (
                                    <div className="rounded-xl bg-green-50 border border-green-200 p-5 text-center">
                                             <div className="text-3xl mb-2">✅</div>
                                             <p className="font-semibold text-green-800">Request Sent!</p>
                                             <p className="text-sm text-green-700 mt-1">The vendor will contact you shortly.</p>
                                             <button
                                                      onClick={() => setStatus('idle')}
                                                      className="mt-4 text-xs text-green-600 underline"
                                             >
                                                      Send another
                                             </button>
                                    </div>
                           ) : (
                                    <form onSubmit={handleSubmit} className="space-y-3">
                                             <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                      <div>
                                                               <label className="text-xs font-medium text-gray-600 mb-1 block">Your Name *</label>
                                                               <input
                                                                        className="form-input"
                                                                        placeholder="Ravi Kumar"
                                                                        name="customerName"
                                                                        value={form.customerName}
                                                                        onChange={handleChange}
                                                                        required
                                                               />
                                                      </div>
                                                      <div>
                                                               <label className="text-xs font-medium text-gray-600 mb-1 block">Phone *</label>
                                                               <input
                                                                        className="form-input"
                                                                        placeholder={`e.g. ${siteConfig.supportPhone}`}
                                                                        name="customerPhone"
                                                                        type="tel"
                                                                        value={form.customerPhone}
                                                                        onChange={handleChange}
                                                                        required
                                                                        pattern="[0-9]{10}"
                                                                        maxLength={10}
                                                                        minLength={10}
                                                                        title="Please enter exactly 10 digits"
                                                               />
                                                      </div>
                                             </div>

                                             <div>
                                                      <label className="text-xs font-medium text-gray-600 mb-1 block">Email</label>
                                                      <input
                                                               className="form-input"
                                                               placeholder="ravi@example.com"
                                                               name="customerEmail"
                                                               type="email"
                                                               value={form.customerEmail}
                                                               onChange={handleChange}
                                                               suppressHydrationWarning
                                                      />
                                             </div>

                                             <div>
                                                      <label className="text-xs font-medium text-gray-600 mb-1 block">Event Date *</label>
                                                      <input
                                                               className="form-input"
                                                               name="eventDate"
                                                               type="date"
                                                               value={form.eventDate}
                                                               onChange={handleChange}
                                                               required
                                                               min={new Date().toISOString().split('T')[0]}
                                                               suppressHydrationWarning
                                                      />
                                             </div>

                                             <div>
                                                      <label className="text-xs font-medium text-gray-600 mb-1 block">📍 Event / Pickup Location *</label>
                                                      <input
                                                               className="form-input"
                                                               name="eventLocation"
                                                               placeholder="e.g. Ara, Bihar"
                                                               value={form.eventLocation}
                                                               onChange={handleChange}
                                                               required
                                                      />
                                             </div>

                                             <div>
                                                      <label className="text-xs font-medium text-gray-600 mb-1 block">Message</label>
                                                      <textarea
                                                               className="form-input resize-none"
                                                               rows={3}
                                                               placeholder="Tell the vendor about your requirements..."
                                                               name="message"
                                                               value={form.message}
                                                               onChange={handleChange}
                                                      />
                                             </div>

                                             {status === 'error' && (
                                                      <p className="text-xs text-red-500">⚠️ {errorMsg}</p>
                                             )}

                                             <button
                                                      type="submit"
                                                      disabled={status === 'loading'}
                                                      className={`${isHighTicket ? 'bg-amber-600 hover:bg-amber-700 text-white' : 'btn-gold'} w-full text-base font-bold py-3 rounded-xl shadow-md hover:shadow-lg transition-all`}
                                             >
                                                      {status === 'loading' ? '⏳ Sending...' : (isHighTicket ? 'Request Availability' : 'Get Free Quotes')}
                                             </button>

                                             <p className="text-xs text-center text-gray-500 mt-4">
                                                      {isHighTicket
                                                               ? '🔒 Bookings are securely managed by UtsavMate'
                                                               : '🔒 Your contact info is shared only with this vendor'
                                                      }
                                             </p>
                                    </form>
                           )}
                  </div>
         );
}
