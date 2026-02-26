import React from 'react';
import { CreditCard, CheckCircle2, Zap } from 'lucide-react';

const SubscriptionTab = ({ user }) => {
         const isPremium = user?.isPremium || false;

         return (
                  <div className="space-y-8 animate-fade-in-up">
                           {/* Header */}
                           <div className="text-center max-w-2xl mx-auto py-8">
                                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-100 text-rose-600 font-bold text-sm mb-6">
                                             <Zap size={16} className="fill-current" />
                                             <span>Supercharge Your Business</span>
                                    </div>
                                    <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">Simple, transparent pricing</h2>
                                    <p className="text-lg text-slate-500 font-medium">Choose a plan that fits your needs. Upgrade anytime to unlock premium features and get more verified leads.</p>
                           </div>

                           {/* Pricing Cards */}
                           <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto px-4">

                                    {/* Basic Plan */}
                                    <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-sm relative overflow-hidden group hover:border-slate-300 transition-all flex flex-col">
                                             <div className="mb-8">
                                                      <h3 className="text-2xl font-bold text-slate-800 mb-2">Basic Starter</h3>
                                                      <p className="text-slate-500 font-medium h-12">Perfect for new vendors getting started on our platform.</p>
                                             </div>

                                             <div className="mb-8">
                                                      <span className="text-5xl font-black text-slate-900">Free</span>
                                                      <span className="text-slate-500 font-medium">/ forever</span>
                                             </div>

                                             <ul className="space-y-4 mb-8 flex-1">
                                                      {[
                                                               "Standard public profile",
                                                               "Up to 5 gallery images",
                                                               "Receive standard leads",
                                                               "Basic dashboard analytics"
                                                      ].map((feature, i) => (
                                                               <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                                                                        <CheckCircle2 size={20} className="text-slate-400" />
                                                                        <span>{feature}</span>
                                                               </li>
                                                      ))}
                                             </ul>

                                             <button
                                                      className={`w-full py-4 rounded-xl font-bold transition-colors ${isPremium
                                                               ? 'bg-slate-50 text-slate-400 border border-slate-200 hover:bg-slate-100 hover:text-slate-600'
                                                               : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                                               }`}
                                             >
                                                      {isPremium ? 'Downgrade to Basic' : 'Current Plan'}
                                             </button>
                                    </div>

                                    {/* Premium Plan */}
                                    <div className={`bg-slate-900 rounded-3xl p-8 border ${isPremium ? 'border-green-500' : 'border-slate-800'} shadow-2xl relative overflow-hidden group flex flex-col transform md:-translate-y-4`}>
                                             <div className="absolute top-0 right-0 p-3">
                                                      <div className={`text-white text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-lg ${isPremium ? 'bg-green-500' : 'bg-gradient-to-r from-rose-400 to-orange-400'}`}>
                                                               {isPremium ? 'Active Plan' : 'Most Popular'}
                                                      </div>
                                             </div>
                                             <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-rose-500 rounded-full blur-[80px] opacity-20"></div>

                                             <div className="mb-8 relative z-10">
                                                      <h3 className="text-2xl font-bold text-white mb-2">Premium Partner</h3>
                                                      <p className="text-slate-400 font-medium h-12">Maximize your visibility and dominate your category.</p>
                                             </div>

                                             <div className="mb-8 relative z-10">
                                                      <span className="text-5xl font-black text-white">₹999</span>
                                                      <span className="text-slate-400 font-medium">/ month</span>
                                             </div>

                                             <ul className="space-y-4 mb-8 flex-1 relative z-10">
                                                      {[
                                                               "Everything in Basic, plus:",
                                                               "Unlimited gallery images & videos",
                                                               "Priority listing in search results",
                                                               "Verified trust badge on profile",
                                                               "Direct customer WhatsApp contact",
                                                               "Advanced analytics & insights"
                                                      ].map((feature, i) => (
                                                               <li key={i} className={`flex items-center gap-3 ${i === 0 ? 'text-slate-400 font-semibold mb-6' : 'text-slate-200 font-medium'}`}>
                                                                        {i !== 0 && <CheckCircle2 size={20} className={isPremium ? "text-green-400" : "text-rose-400"} />}
                                                                        <span>{feature}</span>
                                                               </li>
                                                      ))}
                                             </ul>

                                             {isPremium ? (
                                                      <div className="w-full py-4 rounded-xl bg-green-500/10 text-green-400 font-bold text-center border border-green-500/30 relative z-10 flex items-center justify-center gap-2">
                                                               <CheckCircle2 size={20} />
                                                               Current Active Plan
                                                      </div>
                                             ) : (
                                                      <button className="w-full py-4 rounded-xl bg-gradient-to-r from-rose-500 to-orange-500 text-white font-bold hover:from-rose-600 hover:to-orange-600 transition-all shadow-lg shadow-rose-500/25 active:scale-95 relative z-10">
                                                               Upgrade to Premium
                                                      </button>
                                             )}
                                    </div>

                           </div>

                           {/* FAQ or Trust indicators could go here */}
                           <div className="mt-16 text-center text-slate-500 font-medium max-w-md mx-auto">
                                    <p className="flex items-center justify-center gap-2 bg-slate-100 p-4 rounded-2xl border border-slate-200">
                                             <CreditCard size={20} className="text-slate-400" />
                                             Secure payment processing via Razorpay
                                    </p>
                           </div>
                  </div>
         );
};

export default SubscriptionTab;
