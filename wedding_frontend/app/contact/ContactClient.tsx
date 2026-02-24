'use client';
import React, { useState } from 'react';
import { MapPin, Mail, Phone, Clock, Send } from 'lucide-react';

export default function ContactClient() {
         const [formData, setFormData] = useState({
                  name: '',
                  email: '',
                  mobile: '',
                  message: ''
         });
         const [isSubmitting, setIsSubmitting] = useState(false);
         const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

         const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
                  const { name, value } = e.target;
                  setFormData(prev => ({ ...prev, [name]: value }));
         };

         const handleSubmit = async (e: React.FormEvent) => {
                  e.preventDefault();
                  setIsSubmitting(true);
                  setSubmitStatus('idle');

                  try {
                           const res = await fetch('http://localhost:5000/api/contact', {
                                    method: 'POST',
                                    headers: {
                                             'Content-Type': 'application/json',
                                    },
                                    body: JSON.stringify(formData),
                           });

                           if (res.ok) {
                                    setSubmitStatus('success');
                                    setFormData({ name: '', email: '', mobile: '', message: '' });
                           } else {
                                    setSubmitStatus('error');
                           }
                  } catch (error) {
                           setSubmitStatus('error');
                  } finally {
                           setIsSubmitting(false);
                  }
         };

         return (
                  <div className="min-h-screen bg-slate-50 pt-[72px] md:pt-[80px]">
                           {/* Hero Section */}
                           <section className="bg-white border-b border-slate-200 relative overflow-hidden">
                                    <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:20px_20px]" />

                                    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-center relative z-10">
                                             <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 mb-4 font-display">
                                                      Get in Touch
                                             </h1>
                                             <p className="text-xl md:text-2xl text-orange-500 font-semibold">
                                                      We would love to hear from you.
                                             </p>
                                    </div>
                           </section>

                           {/* Details & Form Section */}
                           <section className="relative z-20 -mt-10 md:-mt-12 px-4">
                                    <div className="max-w-6xl mx-auto">
                                             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
                                                      {/* Location Card */}
                                                      <div className="bg-white rounded-2xl p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col items-center text-center transform transition-transform hover:-translate-y-1">
                                                               <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-6">
                                                                        <MapPin className="text-orange-500" size={32} />
                                                               </div>
                                                               <h3 className="font-bold text-slate-900 text-xl mb-3">Office Location</h3>
                                                               <p className="text-slate-600 font-medium">Ara, Bhojpur</p>
                                                               <p className="text-slate-600 font-medium mt-1">Bihar, India</p>
                                                      </div>
                                                      {/* Phone Card */}
                                                      <div className="bg-white p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col items-center text-center transform transition-transform hover:-translate-y-1">
                                                               <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-6">
                                                                        <Phone className="text-orange-500" size={32} />
                                                               </div>
                                                               <h3 className="font-bold text-slate-900 text-xl mb-3">Phone</h3>
                                                               <p className="text-slate-600 font-medium text-lg">+91 XXXXXXXXXX</p>
                                                      </div>

                                                      {/* Email Card */}
                                                      <div className="bg-white p-8 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 flex flex-col items-center text-center transform transition-transform hover:-translate-y-1">
                                                               <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-6">
                                                                        <Mail className="text-orange-500" size={32} />
                                                               </div>
                                                               <h3 className="font-bold text-slate-900 text-xl mb-3">Email</h3>
                                                               <p className="text-slate-600 font-medium whitespace-nowrap">info@utsavmate.in</p>
                                                               <p className="text-slate-600 font-medium whitespace-nowrap mt-1">support@utsavmate.in</p>
                                                      </div>
                                             </div>

                                             {/* Contact Form & Map */}
                                             <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
                                                      <div className="flex flex-col lg:flex-row">

                                                               {/* Form Section */}
                                                               <div className="w-full lg:w-1/2 p-8 md:p-12 lg:p-16">
                                                                        <h2 className="text-3xl font-extrabold text-slate-900 mb-8">Send us a Message</h2>

                                                                        {submitStatus === 'success' && (
                                                                                 <div className="mb-6 p-4 bg-green-50 text-green-700 rounded-xl border border-green-200 font-medium">
                                                                                          Your message has been sent successfully. We will get back to you soon!
                                                                                 </div>
                                                                        )}
                                                                        {submitStatus === 'error' && (
                                                                                 <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 font-medium">
                                                                                          Oops! Something went wrong. Please try again.
                                                                                 </div>
                                                                        )}

                                                                        <form className="space-y-6" onSubmit={handleSubmit}>
                                                                                 <div>
                                                                                          <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                                                                                          <input
                                                                                                   type="text"
                                                                                                   id="name"
                                                                                                   name="name"
                                                                                                   value={formData.name}
                                                                                                   onChange={handleInputChange}
                                                                                                   required
                                                                                                   className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all font-medium text-slate-900 placeholder:text-slate-400 bg-slate-50 hover:bg-slate-100/50 focus:bg-white"
                                                                                                   placeholder="Enter your full name"
                                                                                          />
                                                                                 </div>

                                                                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                                                          <div>
                                                                                                   <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                                                                                                   <input
                                                                                                            type="email"
                                                                                                            id="email"
                                                                                                            name="email"
                                                                                                            value={formData.email}
                                                                                                            onChange={handleInputChange}
                                                                                                            required
                                                                                                            className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all font-medium text-slate-900 placeholder:text-slate-400 bg-slate-50 hover:bg-slate-100/50 focus:bg-white"
                                                                                                            placeholder="you@example.com"
                                                                                                   />
                                                                                          </div>
                                                                                          <div>
                                                                                                   <label htmlFor="phone" className="block text-sm font-bold text-slate-700 mb-2">Mobile Number</label>
                                                                                                   <input
                                                                                                            type="tel"
                                                                                                            id="phone"
                                                                                                            name="mobile"
                                                                                                            value={formData.mobile}
                                                                                                            onChange={handleInputChange}
                                                                                                            required
                                                                                                            className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all font-medium text-slate-900 placeholder:text-slate-400 bg-slate-50 hover:bg-slate-100/50 focus:bg-white"
                                                                                                            placeholder="+91"
                                                                                                   />
                                                                                          </div>
                                                                                 </div>

                                                                                 <div>
                                                                                          <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                                                                                          <textarea
                                                                                                   id="message"
                                                                                                   name="message"
                                                                                                   value={formData.message}
                                                                                                   onChange={handleInputChange}
                                                                                                   required
                                                                                                   rows={5}
                                                                                                   className="w-full px-5 py-3.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 transition-all font-medium text-slate-900 placeholder:text-slate-400 bg-slate-50 hover:bg-slate-100/50 focus:bg-white resize-none"
                                                                                                   placeholder="How can we help you?"
                                                                                          ></textarea>
                                                                                 </div>

                                                                                 <button
                                                                                          type="submit"
                                                                                          disabled={isSubmitting}
                                                                                          className="w-full sm:w-auto px-10 py-4 bg-orange-500 hover:bg-orange-600 text-white font-bold text-lg rounded-xl shadow-[0_4px_14px_0_rgba(249,115,22,0.39)] hover:shadow-[0_6px_20px_rgba(249,115,22,0.23)] transition-all duration-300 flex items-center justify-center gap-3 active:scale-95 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                                                                                 >
                                                                                          {isSubmitting ? 'Sending...' : 'Send Message'}
                                                                                          {!isSubmitting && <Send size={20} />}
                                                                                 </button>
                                                                        </form>
                                                               </div>

                                                               {/* Map Placeholder */}
                                                               <div className="w-full lg:w-1/2 bg-slate-100 min-h-[400px] lg:min-h-auto p-8 flex items-center justify-center relative border-t lg:border-t-0 lg:border-l border-slate-200">
                                                                        {/* Map dot grid background */}

                                                                        <div className="bg-white text-slate-500 font-bold tracking-widest uppercase rounded-2xl w-full h-full min-h-[400px] border border-slate-200 shadow-sm z-10 flex flex-col items-center justify-center p-4 relative overflow-hidden group">
                                                                                 <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm text-xs border border-slate-100 flex items-center gap-2">
                                                                                          <MapPin className="text-orange-500" size={14} />
                                                                                          Interactive Google Map Here
                                                                                 </div>
                                                                                 <div className="w-full h-full rounded-xl overflow-hidden mt-12 bg-slate-50">
                                                                                          <iframe
                                                                                                   title="UtsavMate Office Location"
                                                                                                   src="https://maps.google.com/maps?q=Ara,%20Bhojpur,%20Bihar&t=&z=13&ie=UTF8&iwloc=&output=embed"
                                                                                                   width="100%"
                                                                                                   height="100%"
                                                                                                   style={{ border: 0 }}
                                                                                                   allowFullScreen={true}
                                                                                                   loading="lazy"
                                                                                                   referrerPolicy="no-referrer-when-downgrade"
                                                                                                   className="w-full h-full grayscale hover:grayscale-0 transition-all duration-500 min-h-[300px]"
                                                                                          ></iframe>
                                                                                 </div>
                                                                        </div>
                                                               </div>

                                                      </div>
                                             </div>
                                    </div>
                           </section>
                  </div>
         );
}
