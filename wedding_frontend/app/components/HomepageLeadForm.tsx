'use client';

import React, { useState, useEffect } from 'react';
import { siteConfig } from '@/lib/constants';

interface Service {
         name: string;
         icon: string;
         popular?: boolean;
}

const SERVICES: Service[] = [
         { name: "Marriage Hall / Lawn", icon: "🏛️", popular: true },
         { name: "Catering", icon: "🍽️", popular: true },
         { name: "Decoration", icon: "🎊", popular: true },
         { name: "Photography & Video", icon: "📸", popular: true },
         { name: "Makeup Artist", icon: "💄", popular: true },
         { name: "Band / DJ / Orchestra", icon: "🎧" },
         { name: "Car & Vehicle Rent", icon: "🚗" },
         { name: "Gol-Gappa / Chaat Counter", icon: "🍡" },
         { name: "Ice-Cream / Sweets Stall", icon: "🍦" },
         { name: "Pandit & Ritual Services", icon: "🕉️" },
         { name: "Mehendi Artist", icon: "🌿" },
         { name: "Wedding Cards & Printing", icon: "💌" },
];

const API_BASE = siteConfig.API_BASE;

export default function HomepageLeadForm() {
         const [formData, setFormData] = useState({
                  name: '',
                  phone: '',
                  service: '',
                  eventDate: '',
         });

         const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
         const [errorMsg, setErrorMsg] = useState('');

         const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
                  const { name, value } = e.target;
                  setFormData((prev) => ({ ...prev, [name]: value }));
         };

         const handleServiceSelect = (serviceName: string) => {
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

                           // Reset success message after 5 seconds
                           setTimeout(() => setStatus('idle'), 5000);

                  } catch (err: any) {
                           console.error('Lead submission error:', err);
                           setStatus('error');
                           setErrorMsg(err.message || 'Failed to submit. Please try again.');
                  }
         };

         return (
                  <section className="w-full bg-white py-12 md:py-20" id="plan-wedding">
                           <div className="max-w-7xl mx-auto px-4">
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

                                             {/* Left Column: Form */}
                                             <div className="bg-white rounded-2xl shadow-xl border border-orange-100 p-6 md:p-10">
                                                      <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
                                                               Plan Your Wedding 💍
                                                      </h2>
                                                      <p className="text-slate-500 mb-8">
                                                               Get Free Quotes from Trusted Vendors
                                                      </p>

                                                      {status === 'success' ? (
                                                               <div className="bg-green-50 border border-green-200 rounded-xl p-8 text-center animate-in fade-in zoom-in duration-300">
                                                                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                                                                 <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                                                                 </svg>
                                                                        </div>
                                                                        <h3 className="text-xl font-bold text-green-800 mb-2">Thanks!</h3>
                                                                        <p className="text-green-700">5 vendors will contact you shortly</p>
                                                                        <button
                                                                                 onClick={() => setStatus('idle')}
                                                                                 className="mt-6 text-sm font-semibold text-green-600 hover:text-green-700 underline"
                                                                        >
                                                                                 Send another request
                                                                        </button>
                                                               </div>
                                                      ) : (
                                                               <form onSubmit={handleSubmit} className="space-y-4">
                                                                        <div>
                                                                                 <label htmlFor="name" className="sr-only">Full Name</label>
                                                                                 <input
                                                                                          type="text"
                                                                                          id="name"
                                                                                          name="name"
                                                                                          placeholder="Full Name"
                                                                                          required
                                                                                          value={formData.name}
                                                                                          onChange={handleInputChange}
                                                                                          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                                                                                 />
                                                                        </div>

                                                                        <div>
                                                                                 <label htmlFor="phone" className="sr-only">Phone / WhatsApp</label>
                                                                                 <input
                                                                                          type="tel"
                                                                                          id="phone"
                                                                                          name="phone"
                                                                                          placeholder="Phone / WhatsApp"
                                                                                          required
                                                                                          pattern="[6-9][0-9]{9}"
                                                                                          title="Please enter a valid 10-digit Indian phone number"
                                                                                          value={formData.phone}
                                                                                          onChange={handleInputChange}
                                                                                          className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                                                                                 />
                                                                                 <p className="text-[10px] text-slate-400 mt-1 ml-1">
                                                                                          We'll share details with vendors
                                                                                 </p>
                                                                        </div>

                                                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                                                 <div>
                                                                                          <label htmlFor="service" className="sr-only">Service Needed</label>
                                                                                          <select
                                                                                                   id="service"
                                                                                                   name="service"
                                                                                                   required
                                                                                                   value={formData.service}
                                                                                                   onChange={handleInputChange}
                                                                                                   className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all bg-white appearance-none"
                                                                                          >
                                                                                                   <option value="" disabled>Select Service</option>
                                                                                                   {SERVICES.map((s) => (
                                                                                                            <option key={s.name} value={s.name}>{s.name}</option>
                                                                                                   ))}
                                                                                          </select>
                                                                                 </div>

                                                                                 <div>
                                                                                          <label htmlFor="eventDate" className="sr-only">Event Date</label>
                                                                                          <input
                                                                                                   type="date"
                                                                                                   id="eventDate"
                                                                                                   name="eventDate"
                                                                                                   required
                                                                                                   min={new Date().toISOString().split('T')[0]}
                                                                                                   value={formData.eventDate}
                                                                                                   onChange={handleInputChange}
                                                                                                   className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-200 outline-none transition-all"
                                                                                          />
                                                                                 </div>
                                                                        </div>

                                                                        {status === 'error' && (
                                                                                 <p className="text-sm text-red-500 font-medium">
                                                                                          ⚠️ {errorMsg}
                                                                                 </p>
                                                                        )}

                                                                        <button
                                                                                 type="submit"
                                                                                 disabled={status === 'loading'}
                                                                                 className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-xl transition-all transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                                                        >
                                                                                 {status === 'loading' ? (
                                                                                          <>
                                                                                                   <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                                                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                                                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                                                                   </svg>
                                                                                                   PROCESSING...
                                                                                          </>
                                                                                 ) : (
                                                                                          "GET FREE QUOTES →"
                                                                                 )}
                                                                        </button>

                                                                        <p className="text-xs text-center text-slate-500 font-medium">
                                                                                 ✅ Free · No obligation · Takes 2 minutes
                                                                        </p>
                                                               </form>
                                                      )}
                                             </div>

                                             {/* Right Column: Services Grid */}
                                             <div>
                                                      <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                                                               Popular Wedding Services
                                                               <span className="hidden md:inline-block px-2 py-1 bg-orange-100 text-orange-600 text-[10px] uppercase tracking-wider rounded-md font-bold">
                                                                        Direct Connect
                                                               </span>
                                                      </h3>

                                                      <div className="grid grid-cols-2 gap-3 md:gap-4">
                                                               {SERVICES.map((service) => (
                                                                        <button
                                                                                 key={service.name}
                                                                                 onClick={() => handleServiceSelect(service.name)}
                                                                                 className={`relative group flex flex-col items-center justify-center p-4 md:p-6 rounded-xl border-2 transition-all duration-200 text-center
                    ${formData.service === service.name
                                                                                                   ? 'border-orange-500 bg-orange-50/50 shadow-md ring-2 ring-orange-200 ring-offset-2'
                                                                                                   : 'border-slate-100 bg-white hover:border-orange-200 hover:shadow-md'
                                                                                          }`}
                                                                        >
                                                                                 {service.popular && (
                                                                                          <span className="absolute top-2 right-2 flex h-2 w-2">
                                                                                                   <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                                                                                                   <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                                                                                          </span>
                                                                                 )}

                                                                                 <div className={`text-3xl md:text-4xl mb-3 transition-transform group-hover:scale-110 duration-200`}>
                                                                                          {service.icon}
                                                                                 </div>
                                                                                 <span className={`text-xs md:text-sm font-bold leading-tight ${formData.service === service.name ? 'text-orange-700' : 'text-slate-700'}`}>
                                                                                          {service.name}
                                                                                 </span>

                                                                                 {service.popular && (
                                                                                          <span className="mt-2 text-[8px] md:text-[9px] uppercase tracking-tighter font-black text-orange-500 bg-white px-1.5 py-0.5 rounded border border-orange-100">
                                                                                                   Popular
                                                                                          </span>
                                                                                 )}
                                                                        </button>
                                                               ))}
                                                      </div>

                                                      <div className="mt-8 p-4 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                                                               <div className="flex items-start gap-3">
                                                                        <div className="text-2xl mt-1">💡</div>
                                                                        <p className="text-sm text-slate-600 leading-relaxed">
                                                                                 <span className="font-bold text-slate-800">Pro Tip:</span> Select a service from the grid to quickly fill the form. We'll match you with the best verified vendors in Bhojpur.
                                                                        </p>
                                                               </div>
                                                      </div>
                                             </div>

                                    </div>
                           </div>
                  </section>
         );
}
