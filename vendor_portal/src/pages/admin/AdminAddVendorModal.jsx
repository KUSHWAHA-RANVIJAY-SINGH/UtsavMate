import React, { useState } from 'react';
import { X, Copy, CheckCircle, Store, User, Phone, MapPin, Tag } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminAddVendorModal = ({ isOpen, onClose, onVendorAdded, API_BASE }) => {
         const [formData, setFormData] = useState({
                  businessName: '',
                  ownerName: '',
                  phone: '',
                  serviceCategory: '',
                  locationBlock: '',
                  decorationTypes: [],
                  eventsCovered: [],
                  experienceYears: ''
         });
         const [isSubmitting, setIsSubmitting] = useState(false);
         const [successData, setSuccessData] = useState(null);

         const categories = [
                  'Marriage Hall / Lawn',
                  'Car & Vehicle Rent',
                  'Decoration',
                  'Catering',
                  'Photography & Video',
                  'Band / DJ / Orchestra',
                  'Makeup Artist',
                  'Pandit & Ritual Services',
                  'Wedding Cards & Printing',
                  'Mehendi Artist',
                  'Gol-Gappa / Chaat Counter',
                  'Ice-Cream / Sweets Stall',
                  'Others'
         ];

         if (!isOpen) return null;

         const handleClose = () => {
                  setFormData({
                           businessName: '',
                           ownerName: '',
                           phone: '',
                           serviceCategory: '',
                           locationBlock: '',
                           decorationTypes: [],
                           eventsCovered: [],
                           experienceYears: ''
                  });
                  setSuccessData(null);
                  onClose();
         };

         const handleSubmit = async (e) => {
                  e.preventDefault();
                  setIsSubmitting(true);
                  try {
                           const res = await fetch(`${API_BASE}/api/vendors/admin-create`, {
                                    method: 'POST',
                                    headers: { 'Content-Type': 'application/json' },
                                    body: JSON.stringify(formData)
                           });
                           const data = await res.json();
                           if (data.success) {
                                    setSuccessData({
                                             email: data.generatedEmail,
                                             password: data.rawPassword
                                    });
                                    toast.success('Vendor added successfully!');
                                    if (onVendorAdded) onVendorAdded();
                           } else {
                                    toast.error(data.message || 'Failed to add vendor');
                           }
                  } catch (error) {
                           console.error('Error adding vendor:', error);
                           toast.error('Server error. Please try again.');
                  } finally {
                           setIsSubmitting(false);
                  }
         };

         const copyToClipboard = () => {
                  const text = `🚀 Vendor Account Created!\n\nEmail: ${successData.email}\nPassword: ${successData.password}\n\nLogin at: https://vendor.utsavmate.in/login`;
                  navigator.clipboard.writeText(text);
                  toast.success('Credentials copied to clipboard!');
         };

         return (
                  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
                           <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                                    {/* Header */}
                                    <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0">
                                             <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                                                      <Store className="text-blue-600" size={24} />
                                                      Add New Vendor
                                             </h2>
                                             <button onClick={handleClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                                                      <X size={20} className="text-slate-500" />
                                             </button>
                                    </div>

                                    <div className="p-6">
                                             {!successData ? (
                                                      <form onSubmit={handleSubmit} className="space-y-4">
                                                               <div>
                                                                        <label className="block text-sm font-semibold text-slate-700 mb-1">Business Name</label>
                                                                        <div className="relative">
                                                                                 <Store className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                                                 <input
                                                                                          required
                                                                                          type="text"
                                                                                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400 text-sm"
                                                                                          placeholder="E.g. Sharma Tent House"
                                                                                          value={formData.businessName}
                                                                                          onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                                                                                 />
                                                                        </div>
                                                               </div>

                                                               <div>
                                                                        <label className="block text-sm font-semibold text-slate-700 mb-1">Owner Name</label>
                                                                        <div className="relative">
                                                                                 <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                                                 <input
                                                                                          required
                                                                                          type="text"
                                                                                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400 text-sm"
                                                                                          placeholder="Owner Full Name"
                                                                                          value={formData.ownerName}
                                                                                          onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                                                                                 />
                                                                        </div>
                                                               </div>

                                                               <div>
                                                                        <label className="block text-sm font-semibold text-slate-700 mb-1">Phone / WhatsApp</label>
                                                                        <div className="relative">
                                                                                 <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                                                 <input
                                                                                          required
                                                                                          type="tel"
                                                                                          className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400 text-sm"
                                                                                          placeholder="10 digit number"
                                                                                          value={formData.phone}
                                                                                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                                                 />
                                                                        </div>
                                                               </div>

                                                               <div className="grid grid-cols-2 gap-4">
                                                                        <div>
                                                                                 <label className="block text-sm font-semibold text-slate-700 mb-1">Category</label>
                                                                                 <div className="relative">
                                                                                          <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                                                                                          <select
                                                                                                   required
                                                                                                   className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all appearance-none text-sm bg-white"
                                                                                                   value={formData.serviceCategory}
                                                                                                   onChange={(e) => setFormData({ ...formData, serviceCategory: e.target.value })}
                                                                                          >
                                                                                                   <option value="">Select</option>
                                                                                                   {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                                                                          </select>
                                                                                 </div>
                                                                        </div>
                                                                        <div>
                                                                                 <label className="block text-sm font-semibold text-slate-700 mb-1">City / Block</label>
                                                                                 <div className="relative">
                                                                                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                                                                          <input
                                                                                                   required
                                                                                                   type="text"
                                                                                                   className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all placeholder:text-slate-400 text-sm"
                                                                                                   placeholder="E.g. Ara"
                                                                                                   value={formData.locationBlock}
                                                                                                   onChange={(e) => setFormData({ ...formData, locationBlock: e.target.value })}
                                                                                          />
                                                                                 </div>
                                                                        </div>
                                                               </div>

                                                               {formData.serviceCategory === 'Decoration' && (
                                                                        <div className="p-4 bg-pink-50 rounded-xl border border-pink-100 space-y-4 animate-in fade-in slide-in-from-top-1">
                                                                                 <div>
                                                                                          <label className="block text-[10px] font-bold text-pink-700 uppercase mb-2">Decoration Types</label>
                                                                                          <div className="flex flex-wrap gap-2">
                                                                                                   {['Floral', 'Theme Based', 'Lighting & Truss', 'Balloon Decor', 'Traditional', 'Modern/Minimalist'].map(type => (
                                                                                                            <label key={type} className="flex items-center gap-1.5 bg-white px-2 py-1 rounded-full border border-pink-100 cursor-pointer hover:border-pink-200">
                                                                                                                     <input
                                                                                                                              type="checkbox"
                                                                                                                              checked={formData.decorationTypes?.includes(type)}
                                                                                                                              onChange={(e) => {
                                                                                                                                       const prev = formData.decorationTypes || [];
                                                                                                                                       const next = e.target.checked ? [...prev, type] : prev.filter(t => t !== type);
                                                                                                                                       setFormData({ ...formData, decorationTypes: next });
                                                                                                                              }}
                                                                                                                              className="w-3 h-3 rounded text-pink-600 focus:ring-pink-500"
                                                                                                                     />
                                                                                                                     <span className="text-[10px] font-medium text-slate-700">{type}</span>
                                                                                                            </label>
                                                                                                   ))}
                                                                                          </div>
                                                                                 </div>
                                                                                 <div>
                                                                                          <label className="block text-[10px] font-bold text-pink-700 uppercase mb-2">Events Covered</label>
                                                                                          <div className="flex flex-wrap gap-2">
                                                                                                   {['Wedding', 'Reception', 'Haldi & Mehendi', 'Sangeet', 'Corporate Events', 'Birthdays'].map(event => (
                                                                                                            <label key={event} className="flex items-center gap-1.5 bg-white px-2 py-1 rounded-full border border-pink-100 cursor-pointer hover:border-pink-200">
                                                                                                                     <input
                                                                                                                              type="checkbox"
                                                                                                                              checked={formData.eventsCovered?.includes(event)}
                                                                                                                              onChange={(e) => {
                                                                                                                                       const prev = formData.eventsCovered || [];
                                                                                                                                       const next = e.target.checked ? [...prev, event] : prev.filter(ev => ev !== event);
                                                                                                                                       setFormData({ ...formData, eventsCovered: next });
                                                                                                                              }}
                                                                                                                              className="w-3 h-3 rounded text-pink-600 focus:ring-pink-500"
                                                                                                                     />
                                                                                                                     <span className="text-[10px] font-medium text-slate-700">{event}</span>
                                                                                                            </label>
                                                                                                   ))}
                                                                                          </div>
                                                                                 </div>
                                                                                 <div>
                                                                                          <label className="block text-[10px] font-bold text-pink-700 uppercase mb-1">Experience Years</label>
                                                                                          <input
                                                                                                   type="number"
                                                                                                   className="w-full px-3 py-1.5 border border-pink-100 rounded-lg outline-none text-xs"
                                                                                                   placeholder="e.g. 5"
                                                                                                   value={formData.experienceYears}
                                                                                                   onChange={(e) => setFormData({ ...formData, experienceYears: e.target.value })}
                                                                                          />
                                                                                 </div>
                                                                        </div>
                                                               )}

                                                               <button
                                                                        type="submit"
                                                                        disabled={isSubmitting}
                                                                        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100 flex items-center justify-center gap-2 mt-4"
                                                               >
                                                                        {isSubmitting ? (
                                                                                 <>
                                                                                          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                                                                          Creating Account...
                                                                                 </>
                                                                        ) : (
                                                                                 'Save & Verify Vendor'
                                                                        )}
                                                               </button>
                                                      </form>
                                             ) : (
                                                      <div className="space-y-6 text-center py-4">
                                                               <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                                                                        <CheckCircle size={40} />
                                                               </div>
                                                               <div>
                                                                        <h3 className="text-xl font-bold text-slate-900">Vendor Added Successfully!</h3>
                                                                        <p className="text-slate-500 text-sm mt-1">Credentials generated for login:</p>
                                                               </div>

                                                               <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left space-y-3">
                                                                        <div>
                                                                                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Login Email</p>
                                                                                 <p className="font-mono text-slate-800 break-all">{successData.email}</p>
                                                                        </div>
                                                                        <div>
                                                                                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Password</p>
                                                                                 <p className="font-mono text-slate-800">{successData.password}</p>
                                                                        </div>
                                                               </div>

                                                               <button
                                                                        onClick={copyToClipboard}
                                                                        className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2"
                                                               >
                                                                        <Copy size={18} />
                                                                        Copy Credentials
                                                               </button>

                                                               <button
                                                                        onClick={handleClose}
                                                                        className="text-slate-500 font-semibold hover:text-slate-700 transition-colors text-sm"
                                                               >
                                                                        Close Modal
                                                               </button>
                                                      </div>
                                             )}
                                    </div>
                           </div>
                  </div>
         );
};

export default AdminAddVendorModal;
