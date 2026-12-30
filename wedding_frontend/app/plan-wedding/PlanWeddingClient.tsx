'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Check, MessageCircle, PhoneCall, ShieldCheck, Sparkles, ArrowLeft } from 'lucide-react';
import { BHOJPUR_BLOCKS, CATEGORIES, siteConfig } from '@/lib/constants';

const API_BASE = siteConfig.API_BASE;

const SERVICE_CHIPS = CATEGORIES.map((cat) => ({ name: cat.name, icon: cat.emoji }));

const AREA_OPTIONS = [...BHOJPUR_BLOCKS, 'Other'];
const BUDGET_OPTIONS = ['Under ₹50k', '₹50k–₹2L', '₹2L–₹5L', '₹5L+'];

const HOW_IT_WORKS_STEPS = [
         {
                  step: '01',
                  title: 'Share Requirements',
                  desc: 'Select the services you need, preferred Ara/Bhojpur area, and approximate budget.',
         },
         {
                  step: '02',
                  title: 'Get Matched',
                  desc: 'Our local concierge matches you with available, high-rated vendors in your area.',
         },
         {
                  step: '03',
                  title: 'Book Directly',
                  desc: 'Compare transparent quotes and book directly with zero hidden commission.',
         },
];

export default function PlanWeddingClient() {
         const [selectedServices, setSelectedServices] = useState<string[]>([]);
         const [minDate, setMinDate] = useState('');
         const [formData, setFormData] = useState({
                  name: '',
                  phone: '',
                  area: '',
                  budget: '',
                  eventDate: '',
         });
         const [dateNotFixed, setDateNotFixed] = useState(false);

         const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
         const [errorMsg, setErrorMsg] = useState('');

         useEffect(() => {
                  const now = new Date();
                  const localIsoDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
                  setMinDate(localIsoDate);

                  const serviceParam = new URLSearchParams(window.location.search).get('service');
                  if (serviceParam && SERVICE_CHIPS.some((c) => c.name === serviceParam)) {
                           setSelectedServices((prev) => (prev.includes(serviceParam) ? prev : [...prev, serviceParam]));
                  }
         }, []);

         const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
                  const { name, value } = e.target;
                  setFormData((prev) => ({ ...prev, [name]: value }));
         };

         const toggleService = (serviceName: string) => {
                  setSelectedServices((prev) =>
                           prev.includes(serviceName)
                                    ? prev.filter((s) => s !== serviceName)
                                    : [...prev, serviceName]
                  );
         };

         const handleDateNotFixedToggle = (checked: boolean) => {
                  setDateNotFixed(checked);
                  if (checked) {
                           setFormData((prev) => ({ ...prev, eventDate: '' }));
                  }
         };

         const handleSubmit = async (e: React.FormEvent) => {
                  e.preventDefault();
                  setErrorMsg('');

                  if (selectedServices.length === 0) {
                           setStatus('error');
                           setErrorMsg('Please select at least one wedding service.');
                           return;
                  }

                  setStatus('loading');

                  const resolvedCity = formData.area ? `${formData.area}, Ara/Bhojpur` : 'Ara/Bhojpur';
                  const basePayload = {
                           name: formData.name.trim(),
                           phone: formData.phone.trim(),
                           service: selectedServices.join(', '),
                           services: selectedServices,
                           area: formData.area || undefined,
                           budget: formData.budget || undefined,
                           city: resolvedCity,
                           eventDate: dateNotFixed ? null : formData.eventDate,
                           dateNotFixed,
                           source: 'plan_wedding_page',
                  };

                  try {
                           let response = await fetch(`${API_BASE}/api/global-leads`, {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify(basePayload),
                           });

                           let data = await response.json();

                           // Graceful compatibility if backend still requires a non-null Date
                           if (!response.ok && dateNotFixed && response.status === 400 && /event date/i.test(data.message || '')) {
                                    const flexibleDate = new Date();
                                    flexibleDate.setMonth(flexibleDate.getMonth() + 6);
                                    response = await fetch(`${API_BASE}/api/global-leads`, {
                                             method: 'POST',
                                             headers: { 'Content-Type': 'application/json' },
                                             body: JSON.stringify({
                                                      ...basePayload,
                                                      eventDate: flexibleDate.toISOString().split('T')[0],
                                             }),
                                    });
                                    data = await response.json();
                           }

                           if (!response.ok) {
                                    throw new Error(data.message || 'Something went wrong');
                           }

                           setStatus('success');
                           setSelectedServices([]);
                           setDateNotFixed(false);
                           setFormData({
                                    name: '',
                                    phone: '',
                                    area: '',
                                    budget: '',
                                    eventDate: '',
                           });
                  } catch (err: unknown) {
                           console.error('Lead submission error:', err);
                           setStatus('error');
                           setErrorMsg(err instanceof Error ? err.message : 'Failed to submit. Please try again.');
                  }
         };

         const whatsappHelpHref = `https://wa.me/91${siteConfig.supportPhone}?text=${encodeURIComponent(
                  'Hi UtsavMate, I want free quotes and vendor suggestions for my wedding in Ara/Bhojpur.'
         )}`;

         return (
                  <div className="min-h-screen bg-slate-50 pt-8 pb-28 lg:py-12 px-4 sm:px-6 lg:px-8">
                           <div className="max-w-6xl mx-auto">
                                    <div className="mb-6">
                                             <Link
                                                      href="/"
                                                      className="inline-flex items-center gap-2 text-slate-600 hover:text-amber-600 transition-colors font-medium text-sm"
                                             >
                                                      <ArrowLeft size={16} />
                                                      Back to Home
                                             </Link>
                                    </div>

                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                                             {/* Left Column (5 cols on desktop): How It Works + Trust + Direct WhatsApp */}
                                             <aside className="lg:col-span-5 space-y-6">
                                                      <div className="bg-gradient-to-br from-[#0F172A] via-[#162038] to-[#1E293B] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-amber-500/20">
                                                               <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-wider mb-4">
                                                                        <Sparkles size={12} /> Free Concierge Matching
                                                               </span>
                                                               <h1 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight mb-2">
                                                                        Plan Your Wedding in Ara &amp; Bhojpur
                                                               </h1>
                                                               <p className="text-slate-300 text-sm leading-relaxed mb-6">
                                                                        Tell us what you need once, and receive direct quotes from trusted local vendors—without calling 20 numbers.
                                                               </p>

                                                               <div className="pt-5 border-t border-white/10">
                                                                        <h2 className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-4">
                                                                                 How It Works
                                                                        </h2>
                                                                        <div className="space-y-4">
                                                                                 {HOW_IT_WORKS_STEPS.map((item) => (
                                                                                          <div key={item.step} className="flex items-start gap-3.5">
                                                                                                   <div className="w-8 h-8 rounded-xl bg-amber-400/15 border border-amber-400/35 text-amber-300 font-bold text-xs flex items-center justify-center shrink-0">
                                                                                                            {item.step}
                                                                                                   </div>
                                                                                                   <div>
                                                                                                            <h3 className="font-semibold text-white text-sm font-sans">
                                                                                                                     {item.title}
                                                                                                            </h3>
                                                                                                            <p className="text-slate-300 text-xs leading-relaxed mt-0.5">
                                                                                                                     {item.desc}
                                                                                                            </p>
                                                                                                   </div>
                                                                                          </div>
                                                                                 ))}
                                                                        </div>
                                                               </div>
                                                      </div>

                                                      {/* Trust Badges */}
                                                      <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm space-y-3">
                                                               {[
                                                                        { title: 'Verified Local Vendors', desc: 'Checked across Ara, Koilwar, Jagdishpur & nearby blocks' },
                                                                        { title: '100% Free Quotes', desc: 'Zero booking fee or platform commission for families' },
                                                                        { title: 'Privacy Protected', desc: 'Your number is shared only with relevant matched vendors' },
                                                               ].map((trust) => (
                                                                        <div key={trust.title} className="flex items-start gap-3">
                                                                                 <ShieldCheck size={18} className="text-emerald-600 shrink-0 mt-0.5" />
                                                                                 <div>
                                                                                          <p className="text-sm font-semibold text-slate-900">{trust.title}</p>
                                                                                          <p className="text-xs text-slate-500">{trust.desc}</p>
                                                                                 </div>
                                                                        </div>
                                                               ))}
                                                      </div>

                                                      {/* Direct WhatsApp Help Card */}
                                                      <div className="bg-emerald-50/80 border border-emerald-200 rounded-2xl p-5 sm:p-6 shadow-sm">
                                                               <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 mb-1">
                                                                        Prefer Talking Directly?
                                                               </p>
                                                               <h2 className="font-display text-lg font-bold text-slate-900 mb-1">
                                                                        WhatsApp Wedding Help Desk
                                                               </h2>
                                                               <p className="text-xs text-slate-600 mb-4">
                                                                        Message or call our local coordinator at <span className="font-semibold text-slate-900">{siteConfig.supportPhoneDisplay}</span> for instant recommendations.
                                                               </p>
                                                               <div className="flex flex-col sm:flex-row gap-2.5">
                                                                        <a
                                                                                 href={whatsappHelpHref}
                                                                                 target="_blank"
                                                                                 rel="noopener noreferrer"
                                                                                 className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold text-sm shadow-sm transition-colors"
                                                                        >
                                                                                 <MessageCircle size={16} />
                                                                                 Chat on WhatsApp
                                                                        </a>
                                                                        <a
                                                                                 href={`tel:${siteConfig.supportPhone}`}
                                                                                 className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-emerald-300 text-emerald-800 hover:bg-emerald-100/60 font-semibold text-sm transition-colors"
                                                                        >
                                                                                 <PhoneCall size={15} />
                                                                                 Call
                                                                        </a>
                                                               </div>
                                                      </div>
                                             </aside>

                                             {/* Right Column (7 cols on desktop): Lead Form Card */}
                                             <div className="lg:col-span-7 bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
                                                      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950 px-6 py-7 sm:px-10 sm:py-8">
                                                               <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-1.5">
                                                                        Get Free Wedding Quotes
                                                               </h2>
                                                               <p className="text-slate-200 text-sm sm:text-base">
                                                                        Takes under 2 minutes. Select all the services you need.
                                                               </p>
                                                      </div>

                                                      <div className="p-6 sm:p-10">
                                                               {status === 'success' ? (
                                                                        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center">
                                                                                 <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-5">
                                                                                          <Check className="w-8 h-8 text-emerald-600" strokeWidth={3} />
                                                                                 </div>
                                                                                 <h3 className="text-2xl font-bold text-emerald-900 mb-2">
                                                                                          Request Sent Successfully!
                                                                                 </h3>
                                                                                 <p className="text-emerald-800 text-base mb-6">
                                                                                          Our matched Ara &amp; Bhojpur vendors will reach out shortly with their best quotes.
                                                                                 </p>
                                                                                 <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                                                                          <button
                                                                                                   type="button"
                                                                                                   onClick={() => setStatus('idle')}
                                                                                                   className="px-6 py-3 bg-white text-emerald-700 font-semibold rounded-xl border border-emerald-300 hover:bg-emerald-50 transition-colors"
                                                                                          >
                                                                                                   Submit Another Request
                                                                                          </button>
                                                                                          <Link
                                                                                                   href="/vendors"
                                                                                                   className="px-6 py-3 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition-colors shadow-sm"
                                                                                          >
                                                                                                   Browse Vendors
                                                                                          </Link>
                                                                                 </div>
                                                                        </div>
                                                               ) : (
                                                                        <form onSubmit={handleSubmit} className="space-y-6">
                                                                                 {/* Multi-Select Service Chips */}
                                                                                 <div>
                                                                                          <div className="flex items-center justify-between gap-2 mb-3">
                                                                                                   <label className="block text-sm font-semibold text-slate-800">
                                                                                                            Select Services Needed <span className="text-red-500">*</span>
                                                                                                   </label>
                                                                                                   <span className="text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full">
                                                                                                            {selectedServices.length > 0
                                                                                                                     ? `${selectedServices.length} selected`
                                                                                                                     : 'Multi-select'}
                                                                                                   </span>
                                                                                          </div>
                                                                                          <div className="flex flex-wrap gap-2">
                                                                                                   {SERVICE_CHIPS.map((service) => {
                                                                                                            const isSelected = selectedServices.includes(service.name);
                                                                                                            return (
                                                                                                                     <button
                                                                                                                              key={service.name}
                                                                                                                              type="button"
                                                                                                                              aria-pressed={isSelected}
                                                                                                                              onClick={() => toggleService(service.name)}
                                                                                                                              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                                                                                                                                       isSelected
                                                                                                                                                ? 'bg-slate-900 text-amber-200 border border-amber-500 shadow-sm'
                                                                                                                                                : 'bg-slate-50 text-slate-700 border border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                                                                                                                              }`}
                                                                                                                     >
                                                                                                                              <span>{service.icon}</span>
                                                                                                                              <span>{service.name}</span>
                                                                                                                              {isSelected && <Check size={14} className="text-amber-400" />}
                                                                                                                     </button>
                                                                                                            );
                                                                                                   })}
                                                                                          </div>
                                                                                 </div>

                                                                                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                                                                          <div>
                                                                                                   <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">
                                                                                                            Full Name <span className="text-red-500">*</span>
                                                                                                   </label>
                                                                                                   <input
                                                                                                            type="text"
                                                                                                            id="name"
                                                                                                            name="name"
                                                                                                            placeholder="e.g. Rahul Kumar"
                                                                                                            required
                                                                                                            value={formData.name}
                                                                                                            onChange={handleInputChange}
                                                                                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all text-sm sm:text-base"
                                                                                                   />
                                                                                          </div>

                                                                                          <div>
                                                                                                   <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-2">
                                                                                                            WhatsApp Number <span className="text-red-500">*</span>
                                                                                                   </label>
                                                                                                   <input
                                                                                                            type="tel"
                                                                                                            id="phone"
                                                                                                            name="phone"
                                                                                                            placeholder="10-digit mobile number"
                                                                                                            required
                                                                                                            pattern="[6-9][0-9]{9}"
                                                                                                            title="Please enter a valid 10-digit Indian phone number"
                                                                                                            value={formData.phone}
                                                                                                            onChange={handleInputChange}
                                                                                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all text-sm sm:text-base"
                                                                                                   />
                                                                                          </div>
                                                                                 </div>

                                                                                 {/* Area / Block & Approx Budget (Optional) */}
                                                                                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                                                                          <div>
                                                                                                   <label htmlFor="area" className="block text-sm font-semibold text-slate-700 mb-2">
                                                                                                            Area / Block <span className="text-xs font-normal text-slate-400">(Optional)</span>
                                                                                                   </label>
                                                                                                   <select
                                                                                                            id="area"
                                                                                                            name="area"
                                                                                                            value={formData.area}
                                                                                                            onChange={handleInputChange}
                                                                                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all text-sm sm:text-base text-slate-700"
                                                                                                   >
                                                                                                            <option value="">Select Area / Block</option>
                                                                                                            {AREA_OPTIONS.map((area) => (
                                                                                                                     <option key={area} value={area}>
                                                                                                                              {area}
                                                                                                                     </option>
                                                                                                            ))}
                                                                                                   </select>
                                                                                          </div>

                                                                                          <div>
                                                                                                   <label htmlFor="budget" className="block text-sm font-semibold text-slate-700 mb-2">
                                                                                                            Approx Budget <span className="text-xs font-normal text-slate-400">(Optional)</span>
                                                                                                   </label>
                                                                                                   <select
                                                                                                            id="budget"
                                                                                                            name="budget"
                                                                                                            value={formData.budget}
                                                                                                            onChange={handleInputChange}
                                                                                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200 outline-none transition-all text-sm sm:text-base text-slate-700"
                                                                                                   >
                                                                                                            <option value="">Select Budget Range</option>
                                                                                                            {BUDGET_OPTIONS.map((b) => (
                                                                                                                     <option key={b} value={b}>
                                                                                                                              {b}
                                                                                                                     </option>
                                                                                                            ))}
                                                                                                   </select>
                                                                                          </div>
                                                                                 </div>

                                                                                 {/* Event Date + "Date not fixed yet" UX */}
                                                                                 <div>
                                                                                          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                                                                                   <label htmlFor="eventDate" className="block text-sm font-semibold text-slate-700">
                                                                                                            Event Date {!dateNotFixed && <span className="text-red-500">*</span>}
                                                                                                   </label>
                                                                                                   <label
                                                                                                            htmlFor="dateNotFixed"
                                                                                                            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-600 cursor-pointer select-none"
                                                                                                   >
                                                                                                            <input
                                                                                                                     type="checkbox"
                                                                                                                     id="dateNotFixed"
                                                                                                                     checked={dateNotFixed}
                                                                                                                     onChange={(e) => handleDateNotFixedToggle(e.target.checked)}
                                                                                                                     className="w-4 h-4 rounded border-slate-300 text-amber-600 focus:ring-amber-500 cursor-pointer"
                                                                                                            />
                                                                                                            Date not fixed yet
                                                                                                   </label>
                                                                                          </div>
                                                                                          <input
                                                                                                   type="date"
                                                                                                   id="eventDate"
                                                                                                   name="eventDate"
                                                                                                   disabled={dateNotFixed}
                                                                                                   required={!dateNotFixed}
                                                                                                   min={minDate || undefined}
                                                                                                   value={formData.eventDate}
                                                                                                   onChange={handleInputChange}
                                                                                                   className={`w-full px-4 py-3 border rounded-xl outline-none transition-all text-sm sm:text-base ${
                                                                                                            dateNotFixed
                                                                                                                     ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                                                                                                                     : 'bg-slate-50 border-slate-200 text-slate-700 focus:bg-white focus:border-amber-500 focus:ring-2 focus:ring-amber-200'
                                                                                                   }`}
                                                                                          />
                                                                                 </div>

                                                                                 {status === 'error' && (
                                                                                          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl flex items-start gap-2.5 text-sm font-medium">
                                                                                                   <span>⚠️</span>
                                                                                                   <p>{errorMsg}</p>
                                                                                          </div>
                                                                                 )}

                                                                                 <div className="pt-2">
                                                                                          <button
                                                                                                   type="submit"
                                                                                                   disabled={status === 'loading'}
                                                                                                   className="w-full btn-gold py-4 rounded-xl text-base sm:text-lg disabled:opacity-70 disabled:cursor-not-allowed"
                                                                                          >
                                                                                                   {status === 'loading' ? 'SUBMITTING REQUEST...' : 'GET FREE QUOTES →'}
                                                                                          </button>
                                                                                          <p className="text-center text-xs sm:text-sm text-slate-500 mt-3 font-medium">
                                                                                                   100% Free · No obligation · Direct quotes on WhatsApp &amp; call
                                                                                          </p>
                                                                                 </div>
                                                                        </form>
                                                               )}
                                                      </div>
                                             </div>
                                    </div>
                           </div>
                  </div>
         );
}
