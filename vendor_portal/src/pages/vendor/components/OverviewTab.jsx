import React from 'react';
import { Users, Check, Clock, TrendingUp } from 'lucide-react';

const OverviewTab = ({ user, leads }) => {
         // Calculate profile completion
         const calculateCompletion = () => {
                  let score = 0;
                  const fields = [
                           user?.businessName,
                           user?.serviceCategory,
                           user?.block,
                           user?.description,
                           user?.pricingStartingAt,
                           user?.portfolioImages?.length > 0,
                           user?.servicesProvided?.length > 0
                  ];

                  fields.forEach(field => {
                           if (field && field !== '' && field !== 0) score += 1;
                  });

                  return Math.round((score / fields.length) * 100) || 0;
         };

         const completionPercent = calculateCompletion();
         const recentLeads = Array.isArray(leads) ? leads.filter(l => l && (l.status === 'Pending' || l.status === 'Negotiating')).slice(0, 3) : [];

         const StatCard = ({ icon: Icon, label, value, trend, color, gradient }) => (
                  <div className={`p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start justify-between relative overflow-hidden group hover:shadow-md transition-all duration-300 bg-white`}>
                           <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${gradient} rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity translate-x-1/2 -translate-y-1/2`}></div>
                           <div className="relative z-10">
                                    <p className="text-slate-500 text-sm font-medium mb-1">{label}</p>
                                    <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
                                    {trend && (
                                             <p className={`text-xs mt-2 font-medium flex items-center ${trend.startsWith('+') ? 'text-emerald-500' : 'text-rose-500'}`}>
                                                      {trend.startsWith('+') ? <TrendingUp size={12} className="mr-1" /> : null}
                                                      {trend}
                                             </p>
                                    )}
                           </div>
                           <div className={`p-3 rounded-xl bg-gradient-to-br ${color} relative z-10 shadow-sm`}>
                                    <Icon size={24} className="text-white" />
                           </div>
                  </div>
         );

         return (
                  <div className="space-y-8 animate-fade-in-up">
                           {/* Welcome & Profile Completion */}
                           <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-slate-100 relative overflow-hidden">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-400 to-orange-400"></div>
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                             <div>
                                                      <h2 className="text-2xl font-bold text-slate-900 mb-1">
                                                               Welcome back, {user?.ownerName || user?.businessName || 'Partner'}!
                                                      </h2>
                                                      <p className="text-slate-500 text-sm">Here's what's happening with your business today.</p>
                                             </div>

                                             <div className="bg-slate-50 rounded-xl p-4 w-full md:w-72 border border-slate-100">
                                                      <div className="flex justify-between items-center mb-2">
                                                               <span className="text-sm font-semibold text-slate-700">Profile Completion</span>
                                                               <span className="text-sm font-bold text-rose-500">{completionPercent}%</span>
                                                      </div>
                                                      <div className="w-full bg-slate-200 rounded-full h-2 mb-2 overflow-hidden">
                                                               <div
                                                                        className="bg-gradient-to-r from-rose-400 to-orange-400 h-2 rounded-full transition-all duration-1000 ease-out"
                                                                        style={{ width: `${completionPercent}%` }}
                                                               ></div>
                                                      </div>
                                                      {completionPercent < 100 && (
                                                               <p className="text-xs text-slate-500">Complete your profile to get more leads!</p>
                                                      )}
                                                      {completionPercent === 100 && (
                                                               <p className="text-xs text-emerald-500 font-medium flex items-center gap-1">
                                                                        <Check size={14} /> Great job! Profile is complete.
                                                               </p>
                                                      )}
                                             </div>
                                    </div>
                           </div>

                           {/* Stats Grid */}
                           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    <StatCard
                                             icon={Users}
                                             label="Total Leads"
                                             value={leads.length}
                                             trend="+12% from last month"
                                             color="from-blue-500 to-indigo-600"
                                             gradient="from-blue-400 to-indigo-400"
                                    />
                                    <StatCard
                                             icon={Check}
                                             label="Closed / Accepted"
                                             value={leads.filter(l => l.status === 'Accepted' || l.status === 'Closed').length}
                                             trend="Successful Bookings"
                                             color="from-emerald-400 to-green-600"
                                             gradient="from-emerald-300 to-green-400"
                                    />
                                    <StatCard
                                             icon={Clock}
                                             label="Pending / Negotiating"
                                             value={leads.filter(l => l.status === 'Pending' || l.status === 'Negotiating').length}
                                             trend="Action required"
                                             color="from-orange-400 to-rose-500"
                                             gradient="from-orange-300 to-rose-400"
                                    />
                           </div>

                           {/* Recent Pending Leads Preview */}
                           {recentLeads.length > 0 && (
                                    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                                             <div className="flex items-center justify-between mb-6">
                                                      <h3 className="text-lg font-bold text-slate-800">Action Required</h3>
                                                      <button className="text-rose-500 text-sm font-medium hover:text-rose-600 transition-colors">
                                                               View All Actions
                                                      </button>
                                             </div>
                                             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                                                      {recentLeads.map(lead => (
                                                               <div key={lead._id} className="p-4 rounded-xl border border-slate-100 bg-slate-50 hover:border-rose-200 transition-colors">
                                                                        <div className="flex justify-between items-start mb-2">
                                                                                 <h4 className="font-bold text-slate-800 line-clamp-1">{lead.customerName}</h4>
                                                                                 <span className="w-2 h-2 rounded-full bg-blue-500 mt-1.5 animate-pulse"></span>
                                                                        </div>
                                                                        <p className="text-xs text-slate-500 mb-3">{new Date(lead.eventDate).toLocaleDateString()}</p>
                                                                        <div className="text-xs font-medium text-slate-600 bg-white p-2 rounded-lg border border-slate-100 line-clamp-2">
                                                                                 "{lead.message || 'No additional details provided'}"
                                                                        </div>
                                                               </div>
                                                      ))}
                                             </div>
                                    </div>
                           )}
                  </div>
         );
};

export default OverviewTab;
