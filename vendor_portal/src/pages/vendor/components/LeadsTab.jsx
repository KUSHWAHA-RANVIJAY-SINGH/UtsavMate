import React from 'react';
import { Search, Filter, Loader2, Phone, User, Calendar, MapPin, Search as SearchIcon } from 'lucide-react';

const LeadsTab = ({ leads, isLoadingLeads, handleAcceptLead, handleDeclineLead, updateLeadStatus }) => {
         const maskEmail = (email) => {
                  if (!email) return '*****';
                  const [user, domain] = email.split('@');
                  if (!domain) return '*****';
                  return user.substring(0, 2) + '****@' + domain;
         };

         return (
                  <div className="space-y-8 animate-fade-in-up">
                           {/* Filters & Search */}
                           <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                                    <h3 className="text-xl font-bold text-slate-800 px-2 lg:px-4">All Enquiries</h3>
                                    <div className="flex space-x-3">
                                             <div className="relative flex-1 md:w-64">
                                                      <Search className="absolute left-3 top-3 text-slate-400 h-4 w-4" />
                                                      <input
                                                               type="text"
                                                               placeholder="Search by name or email..."
                                                               className="w-full pl-9 pr-4 py-2.5 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all shadow-sm bg-slate-50 focus:bg-white"
                                                      />
                                             </div>
                                             <button className="flex items-center space-x-2 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors shadow-sm">
                                                      <Filter size={16} />
                                                      <span className="hidden sm:inline">Filter</span>
                                             </button>
                                    </div>
                           </div>

                           {/* Leads List */}
                           <div className="grid gap-4">
                                    {isLoadingLeads ? (
                                             <div className="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm">
                                                      <Loader2 className="animate-spin text-rose-500 mb-4" size={40} />
                                                      <p className="text-slate-500 font-medium">Loading your enquiries...</p>
                                             </div>
                                    ) : (Array.isArray(leads) ? leads : []).map((lead) => (
                                             <div key={lead._id} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md hover:border-slate-200 transition-all group relative overflow-hidden flex flex-col md:flex-row gap-6">

                                                      {/* Status Indicator Bar */}
                                                      <div className={`absolute left-0 top-0 bottom-0 w-1.5 transition-colors ${lead.status === 'Pending' ? 'bg-blue-500' :
                                                               lead.status === 'Accepted' ? 'bg-emerald-500' :
                                                                        lead.status === 'Completed' ? 'bg-purple-500' :
                                                                                 'bg-rose-500' // Declined
                                                               }`}></div>

                                                      <div className="flex-1 pl-2">
                                                               <div className="flex items-center space-x-3 mb-2">
                                                                        <h3 className="text-xl font-bold text-slate-900">{lead.customerName}</h3>
                                                                        <span className={`px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase shadow-sm border ${lead.status === 'Pending' ? 'bg-blue-50 text-blue-600 border-blue-100' :
                                                                                 lead.status === 'Accepted' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                                                          lead.status === 'Completed' ? 'bg-purple-50 text-purple-700 border-purple-100' :
                                                                                                   'bg-rose-50 text-rose-700 border-rose-100' // Declined
                                                                                 }`}>
                                                                                 {lead.status}
                                                                        </span>
                                                               </div>

                                                               <div className="bg-slate-50 rounded-xl p-4 text-slate-600 text-sm border border-slate-100 mb-4 leading-relaxed group-hover:bg-white group-hover:border-slate-200 transition-colors">
                                                                        <div className="flex items-center space-x-2 text-rose-500 font-bold mb-2">
                                                                                 <MapPin size={14} />
                                                                                 <span className="uppercase text-[10px] tracking-widest text-slate-400 font-black">Event Location:</span>
                                                                                 <span className="text-rose-600">{lead.eventLocation || 'Location Not Specified'}</span>
                                                                        </div>

                                                                        <span className="font-semibold text-slate-400 block mb-1 text-xs uppercase tracking-wider">Message</span>
                                                                        "{lead.message || 'No additional message provided.'}"
                                                               </div>

                                                               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
                                                                        <div className="flex items-center text-slate-600 bg-white p-2.5 rounded-lg border border-slate-100 shadow-sm">
                                                                                 <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mr-3 text-slate-500">
                                                                                          <Phone size={14} />
                                                                                 </div>
                                                                                 <span className="font-medium">
                                                                                          {lead.status === 'Pending'
                                                                                                   ? (lead.customerPhone ? lead.customerPhone.substring(0, 5) + '*****' : '*****')
                                                                                                   : lead.customerPhone
                                                                                          }
                                                                                 </span>
                                                                        </div>

                                                                        <div className="flex items-center text-slate-600 bg-white p-2.5 rounded-lg border border-slate-100 shadow-sm truncate">
                                                                                 <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mr-3 text-slate-500 shrink-0">
                                                                                          <User size={14} />
                                                                                 </div>
                                                                                 <span className="font-medium truncate">
                                                                                          {lead.status === 'Pending'
                                                                                                   ? maskEmail(lead.customerEmail)
                                                                                                   : lead.customerEmail || 'N/A'
                                                                                          }
                                                                                 </span>
                                                                        </div>

                                                                        <div className="flex items-center text-slate-600 bg-white p-2.5 rounded-lg border border-slate-100 shadow-sm">
                                                                                 <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center mr-3 text-rose-500">
                                                                                          <Calendar size={14} />
                                                                                 </div>
                                                                                 <span className="font-bold text-slate-800">{new Date(lead.eventDate).toLocaleDateString()}</span>
                                                                        </div>
                                                               </div>
                                                      </div>

                                                      {/* Actions Area with Status Dropdown */}
                                                      <div className="flex flex-col justify-center border-t md:border-t-0 md:border-l border-slate-100 pt-5 md:pt-0 md:pl-6 md:w-56 gap-3">
                                                               <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Update Status</label>
                                                               <select
                                                                        value={lead.status}
                                                                        onChange={(e) => {
                                                                                 const val = e.target.value;
                                                                                 if (val === 'Accepted') handleAcceptLead(lead._id);
                                                                                 else if (val === 'Declined') handleDeclineLead(lead._id);
                                                                                 else updateLeadStatus(lead._id, val);
                                                                        }}
                                                                        className={`w-full px-4 py-3 rounded-xl border-2 text-sm font-bold shadow-sm transition-all outline-none appearance-none cursor-pointer ${lead.status === 'Pending' ? 'border-blue-200 bg-blue-50 text-blue-700 hover:border-blue-300' :
                                                                                 lead.status === 'Accepted' ? 'border-emerald-200 bg-emerald-50 text-emerald-700 hover:border-emerald-300' :
                                                                                          lead.status === 'Completed' ? 'border-purple-200 bg-purple-50 text-purple-700 hover:border-purple-300' :
                                                                                                   'border-rose-200 bg-rose-50 text-rose-700 hover:border-rose-300' // Declined
                                                                                 }`}
                                                               >
                                                                        {lead.status === 'Pending' && <option value="Pending">Pending</option>}
                                                                        <option value="Accepted">Accepted</option>
                                                                        <option value="Completed">Completed</option>
                                                                        <option value="Declined">Declined</option>
                                                               </select>
                                                               <p className="text-[10px] text-slate-400 text-center mt-1">Status changes save automatically</p>
                                                      </div>

                                             </div>
                                    ))}

                                    {!isLoadingLeads && leads.length === 0 && (
                                             <div className="text-center py-24 bg-white rounded-3xl border-2 border-dashed border-slate-200 shadow-sm relative overflow-hidden">
                                                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-rose-50 rounded-full blur-3xl opacity-50"></div>
                                                      <div className="relative z-10">
                                                               <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-slate-100 border border-slate-50">
                                                                        <SearchIcon className="text-rose-400" size={32} />
                                                               </div>
                                                               <h3 className="text-2xl font-bold text-slate-800 mb-2">No leads found yet</h3>
                                                               <p className="text-slate-500 max-w-sm mx-auto">Enhance your profile and add more gallery images to attract customers. Check back later!</p>
                                                      </div>
                                             </div>
                                    )}
                           </div>
                  </div>
         );
};

export default LeadsTab;
