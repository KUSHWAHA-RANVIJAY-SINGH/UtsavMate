const fs = require('fs');
const filePath = '/home/ranvijay/Project/Wedding_platfrom/vendor_portal/src/pages/vendor/VendorDashboard.jsx';
let content = fs.readFileSync(filePath, 'utf8');

// The replacement logic
content = content.replace(/{leads\.map\(\(lead\) => \([\s\S]*?(?={leads\.length === 0 && \()/m, 
`{isLoadingLeads ? (
                                                                                           <div className="flex justify-center py-10">
                                                                                                    <Loader2 className="animate-spin text-rose-500" size={32} />
                                                                                           </div>
                                                                                  ) : leads.map((lead) => (
                                                                                           <div key={lead._id} className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-all group relative overflow-hidden">
                                                                                                    <div className={\`absolute left-0 top-0 bottom-0 w-1 \${lead.status === 'Pending' ? 'bg-blue-500' :
                                                                                                             lead.status === 'Accepted' ? 'bg-green-500' : 'bg-red-200'
                                                                                                             }\`}></div>

                                                                                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pl-3">
                                                                                                             <div>
                                                                                                                      <div className="flex items-center space-x-3 mb-1">
                                                                                                                               <h3 className="text-lg font-bold text-slate-800">{lead.customerName}</h3>
                                                                                                                               <span className={\`px-2.5 py-0.5 rounded-full text-xs font-bold tracking-wide uppercase \${lead.status === 'Pending' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                                                                                                                                        lead.status === 'Accepted' ? 'bg-green-50 text-green-600 border border-green-100' :
                                                                                                                                                 'bg-slate-100 text-slate-500'
                                                                                                                                        }\`}>
                                                                                                                                        {lead.status}
                                                                                                                               </span>
                                                                                                                      </div>
                                                                                                                      <p className="text-slate-500 font-medium text-sm max-w-lg mb-2 truncate">
                                                                                                                               {lead.message || 'No additional message provided.'}
                                                                                                                      </p>

                                                                                                                      <div className="flex items-center space-x-6 mt-3 text-sm text-slate-400">
                                                                                                                               <div className="flex items-center">
                                                                                                                                        <Phone size={14} className="mr-1.5" />
                                                                                                                                        {lead.customerPhone}
                                                                                                                               </div>
                                                                                                                               {lead.customerEmail && (
                                                                                                                                        <div className="flex items-center">
                                                                                                                                                 <User size={14} className="mr-1.5" />
                                                                                                                                                 {lead.customerEmail}
                                                                                                                                        </div>
                                                                                                                               )}
                                                                                                                               <div className="flex items-center">
                                                                                                                                        <Calendar size={14} className="mr-1.5" />
                                                                                                                                        {new Date(lead.eventDate).toLocaleDateString()}
                                                                                                                               </div>
                                                                                                                      </div>
                                                                                                             </div>

                                                                                                             {lead.status === 'Pending' && (
                                                                                                                      <div className="flex space-x-3 w-full md:w-auto">
                                                                                                                               <button
                                                                                                                                        onClick={() => handleAcceptLead(lead._id)}
                                                                                                                                        className="flex-1 md:flex-none flex items-center justify-center space-x-2 bg-slate-900 text-white px-5 py-2.5 rounded-lg hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 active:scale-95"
                                                                                                                               >
                                                                                                                                        <Check size={18} />
                                                                                                                                        <span>Accept</span>
                                                                                                                               </button>
                                                                                                                               <button
                                                                                                                                        onClick={() => handleDeclineLead(lead._id)}
                                                                                                                                        className="flex-1 md:flex-none flex items-center justify-center space-x-2 bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-lg hover:bg-rose-50 hover:text-rose-600 hover:border-rose-100 transition-all active:scale-95"
                                                                                                                               >
                                                                                                                                        <X size={18} />
                                                                                                                                        <span>Decline</span>
                                                                                                                               </button>
                                                                                                                      </div>
                                                                                                             )}
                                                                                                             {lead.status === 'Accepted' && (
                                                                                                                      <button className="text-green-600 font-medium text-sm flex items-center px-4 py-2 bg-green-50 rounded-lg cursor-default">
                                                                                                                               <Check size={16} className="mr-2" /> Accepted
                                                                                                                      </button>
                                                                                                             )}
                                                                                                             {lead.status === 'Declined' && (
                                                                                                                      <button className="text-red-500 font-medium text-sm flex items-center px-4 py-2 bg-red-50 rounded-lg cursor-default">
                                                                                                                               <X size={16} className="mr-2" /> Declined
                                                                                                                      </button>
                                                                                                             )}
                                                                                                    </div>
                                                                                           </div>
                                                                                  ))}
                                                                                  `);

content = content.replace('{leads.length === 0', '{!isLoadingLeads && leads.length === 0');

fs.writeFileSync(filePath, content);
console.log('File updated successfully.');
