'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/lib/constants';
import { Helmet } from 'react-helmet-async';

const API_BASE = siteConfig.API_BASE;

export default function PlanWeddingPage() {
         const [formData, setFormData] = useState({
                  name: '',
                  phone: '',
                  service: '',
                  eventDate: '',
         });

         const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
         const [errorMsg, setErrorMsg] = useState('');

         // Top 5 popular services for quick select
         const popularServices = [
                  { name: "Marriage Hall / Lawn", icon: "🏛️" },
                  { name: "Catering", icon: "🍽️" },
                  { name: "Decoration", icon: "🎊" },
                  { name: "Photography & Video", icon: "📸" },
                  { name: "Makeup Artist", icon: "💄" },
         ];

         const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
                  const { name, value } = e.target;
                  setFormData((prev) => ({ ...prev, [name]: value }));
         };

         const setQuickService = (serviceName: string) => {
                  setFormData((prev) => ({ ...prev, service: serviceName }));
         };

         const handleSubmit = async (e: React.FormEvent) => {
                  e.preventDefault();
                  setStatus('loading');
                  setErrorMsg('');

                  try {
                           const response = await fetch(`${API_BASE}/api/global-leads`, {
                                    method: 'POST',
                                    headers: {
                                             'Content-Type': 'application/json',
                                    },
                                    body: JSON.stringify({
                                             ...formData,
                                             city: 'Ara/Bhojpur', // Default city as per plan
                                    }),
                           });

                           const data = await response.json();

                           if (!response.ok) {
                                    throw new Error(data.message || 'Something went wrong');
                           }

                           setStatus('success');
                           setFormData({
                                    name: '',
                                    phone: '',
                                    service: '',
                                    eventDate: '',
                           });

                  } catch (err: unknown) {
                           console.error('Lead submission error:', err);
                           setStatus('error');
                           setErrorMsg(err.message || 'Failed to submit. Please try again.');
                  }
         };

         return (
                  <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 flex flex-col items-center">
                           <Helmet>
                                    <title>Plan Your Wedding in Ara | UtsavMate - Free Quotes</title>
                                    <meta name="description" content="Get free quotes from verified wedding vendors in Ara and Bhojpur. Share your requirements and let our experts help you plan your dream wedding." />
                           </Helmet>

                           <div className="w-full max-w-2xl mb-8">
                                    <Link href="/" className="inline-flex items-center text-slate-500 hover:text-orange-600 transition-colors font-medium">
                                             <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                             </svg>
                                             Back to Home
                                    </Link>
                           </div>

                           <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
                                    <div className="bg-gradient-to-r from-orange-500 to-red-500 p-8 sm:p-12 text-center">
                                             <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-3">
                                                      Plan Your Dream Wedding 💍
                                             </h1>
                                             <p className="text-orange-50 text-lg">
                                                      Get free quotes from Ara &amp; Bhojpur&apos;s top vendors
                                             </p>
                                    </div>

                                    <div className="p-8 sm:p-12">
                                             {status === 'success' ? (
                                                      <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center animate-in zoom-in duration-500">
                                                               <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                                                        <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                                        </svg>
                                                               </div>
                                                               <h3 className="text-2xl font-bold text-green-800 mb-3">Request Sent Successfully! 🎉</h3>
                                                               <p className="text-green-700 text-lg mb-8">Up to 5 verified vendors will contact you shortly with their best quotes.</p>

                                                               <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                                                        <button
                                                                                 onClick={() => setStatus('idle')}
                                                                                 className="px-6 py-3 bg-white text-green-700 font-semibold rounded-xl border border-green-300 hover:bg-green-50 transition-colors"
                                                                        >
                                                                                 Plan Another Service
                                                                        </button>
                                                                        <Link
                                                                                 href="/vendors"
                                                                                 className="px-6 py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors shadow-md"
                                                                        >
                                                                                 Browse Vendors
                                                                        </Link>
                                                               </div>
                                                      </div>
                                             ) : (
                                                      <>
                                                               {/* Quick Select */}
                                                               <div className="mb-8">
                                                                        <label className="block text-sm font-semibold text-slate-700 mb-3">Quick Select Service:</label>
                                                                        <div className="flex flex-wrap gap-2">
                                                                                 {popularServices.map((service) => (
                                                                                          <button
                                                                                                   key={service.name}
                                                                                                   type="button"
                                                                                                   onClick={() => setQuickService(service.name)}
                                                                                                   className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all ${formData.service === service.name
                                                                                                            ? 'bg-orange-100 text-orange-700 border-2 border-orange-500 shadow-sm'
                                                                                                            : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                                                                                                            }`}
                                                                                          >
                                                                                                   <span className="text-lg">{service.icon}</span>
                                                                                                   {service.name}
                                                                                          </button>
                                                                                 ))}
                                                                        </div>
                                                               </div>

                                                               <form onSubmit={handleSubmit} className="space-y-6">
                                                                        <div>
                                                                                 <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">Full Name <span className="text-red-500">*</span></label>
                                                                                 <input
                                                                                          type="text"
                                                                                          id="name"
                                                                                          name="name"
                                                                                          placeholder="e.g. Rahul Kumar"
                                                                                          required
                                                                                          value={formData.name}
                                                                                          onChange={handleInputChange}
                                                                                          className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                                                                                 />
                                                                        </div>

                                                                        <div>
                                                                                 <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-2">WhatsApp Number <span className="text-red-500">*</span></label>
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
                                                                                          className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                                                                                 />
                                                                                 <p className="text-xs text-slate-500 mt-2 font-medium flex items-center gap-1.5">
                                                                                          <svg className="w-4 h-4 text-emerald-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" /></svg>
                                                                                          Your number is safe. We only share it with matched vendors.
                                                                                 </p>
                                                                        </div>

                                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                                                                 <div>
                                                                                          <label htmlFor="service" className="block text-sm font-semibold text-slate-700 mb-2">Service Needed <span className="text-red-500">*</span></label>
                                                                                          <select
                                                                                                   id="service"
                                                                                                   name="service"
                                                                                                   required
                                                                                                   value={formData.service}
                                                                                                   onChange={handleInputChange}
                                                                                                   className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all appearance-none"
                                                                                          >
                                                                                                   <option value="" disabled>Select from all services</option>
                                                                                                   {siteConfig.weddingServices.map((s) => (
                                                                                                            <option key={s} value={s}>{s}</option>
                                                                                                   ))}
                                                                                          </select>
                                                                                 </div>

                                                                                 <div>
                                                                                          <label htmlFor="eventDate" className="block text-sm font-semibold text-slate-700 mb-2">Event Date <span className="text-red-500">*</span></label>
                                                                                          <input
                                                                                                   type="date"
                                                                                                   id="eventDate"
                                                                                                   name="eventDate"
                                                                                                   required
                                                                                                   min={new Date().toISOString().split('T')[0]}
                                                                                                   value={formData.eventDate}
                                                                                                   onChange={handleInputChange}
                                                                                                   className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all text-slate-700"
                                                                                          />
                                                                                 </div>
                                                                        </div>

                                                                        {status === 'error' && (
                                                                                 <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl flex items-start gap-3">
                                                                                          <svg className="w-5 h-5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                                                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                                                                          </svg>
                                                                                          <p className="text-sm font-medium">{errorMsg}</p>
                                                                                 </div>
                                                                        )}

                                                                        <div className="pt-4">
                                                                                 <button
                                                                                          type="submit"
                                                                                          disabled={status === 'loading'}
                                                                                          className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-4 rounded-xl shadow-[0_8px_20px_-6px_rgba(249,115,22,0.5)] hover:shadow-[0_12px_24px_-8px_rgba(249,115,22,0.6)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center gap-2 text-lg"
                                                                                 >
                                                                                          {status === 'loading' ? (
                                                                                                   <>
                                                                                                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                                                                                     <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                                                                                     <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                                                                            </svg>
                                                                                                            PROCESSING PLEASE WAIT...
                                                                                                   </>
                                                                                          ) : (
                                                                                                   "GET FREE QUOTES &rarr;"
                                                                                          )}
                                                                                 </button>
                                                                                 <p className="text-center text-sm text-slate-500 mt-4 font-medium flex items-center justify-center gap-2">
                                                                                          <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                                                                                          100% Free · No obligation · Takes 2 minutes
                                                                                 </p>
                                                                        </div>
                                                               </form>
                                                      </>
                                             )}
                                    </div>
                           </div>

                           {/* Footer Trust Elements */}
                           <div className="mt-12 flex flex-wrap justify-center gap-6 text-slate-400 max-w-2xl px-4 pb-12">
                                    <div className="flex items-center gap-2">
                                             <span className="text-xl">🏆</span>
                                             <span className="text-sm font-medium">Bhojpur&apos;s #1 Wedding Platform</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                             <span className="text-xl">🛡️</span>
                                             <span className="text-sm font-medium">Verified Local Vendors</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                             <span className="text-xl">💰</span>
                                             <span className="text-sm font-medium">Best Price Guarantee</span>
                                    </div>
                           </div>
                  </div>
         );
}
