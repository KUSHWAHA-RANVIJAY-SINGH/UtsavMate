import React from 'react';

const LANGUAGES = ['Hindi', 'Sanskrit', 'English', 'Bhojpuri', 'Maithili'];
const RITUALS = [
         'Wedding Puja (Vivah)',
         'Griha Pravesh (House Warming)',
         'Mundan (First Hair Cut)',
         'Satyanarayan Katha',
         'Rudrabhishek',
         'Havan/Yagya',
         'Engagement Ceremony',
         'Tilak Ceremony',
         'Namkaran (Naming Ceremony)',
         'Other Vedic Rituals'
];
const VED_SHAKHAS = ['Rigveda', 'Yajurveda', 'Samveda', 'Atharvaveda', 'None'];
const AVAILABILITY_OPTIONS = ['Full Time', 'Weekends Only', 'Evenings Only', 'Flexible'];
const SERVICE_AREAS = ['Ara City', 'Bhojpur District', 'Nearby Villages', 'Will travel to other cities'];
const SAMAGRI_OPTIONS = ['I provide all samagri', 'Family needs to arrange', 'Partially provided'];

export default function PanditForm({ formData, setFormData }) {
         // Helper to handle nested object updates safely
         const updateField = (section, field, value) => {
                  setFormData(prev => ({
                           ...prev,
                           [section]: {
                                    ...(prev[section] || {}),
                                    [field]: value
                           }
                  }));
         };

         // Helper for simple top-level fields
         const handleChange = (e) => {
                  const { name, value } = e.target;
                  setFormData(prev => ({ ...prev, [name]: value }));
         };

         // Top level Array Toggles
         const handleTopArrayToggle = (field, value) => {
                  const currentList = formData[field] || [];
                  const newList = currentList.includes(value)
                           ? currentList.filter(item => item !== value)
                           : [...currentList, value];
                  setFormData(prev => ({ ...prev, [field]: newList }));
         };

         return (
                  <div className="space-y-8 animate-in fade-in duration-300">
                           {/* Pandit Details */}
                           <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                                    <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Pandit Details</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                             <div>
                                                      <label className="block text-sm font-bold text-slate-700 mb-2">Years of Experience</label>
                                                      <input
                                                               type="number"
                                                               min="0"
                                                               name="experience"
                                                               value={formData.experience || ''}
                                                               onChange={(e) => setFormData(prev => ({ ...prev, experience: e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10)) }))}
                                                               className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none"
                                                               placeholder="e.g. 10"
                                                      />
                                             </div>
                                             <div>
                                                      <label className="block text-sm font-bold text-slate-700 mb-2">Ved / Shakha</label>
                                                      <select
                                                               name="vedShakha"
                                                               value={formData.vedShakha || 'None'}
                                                               onChange={handleChange}
                                                               className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none appearance-none"
                                                      >
                                                               {VED_SHAKHAS.map(ved => <option key={ved} value={ved}>{ved}</option>)}
                                                      </select>
                                             </div>
                                    </div>

                                    <div>
                                             <label className="block text-sm font-bold text-slate-700 mb-2">Languages Spoken</label>
                                             <div className="flex flex-wrap gap-3">
                                                      {LANGUAGES.map(lang => (
                                                               <label key={lang} className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
                                                                        <input
                                                                                 type="checkbox"
                                                                                 checked={formData.languages?.includes(lang) || false}
                                                                                 onChange={() => handleTopArrayToggle('languages', lang)}
                                                                                 className="w-4 h-4 text-rose-500 rounded border-slate-300 focus:ring-rose-500"
                                                                        />
                                                                        <span className="text-sm font-medium text-slate-700">{lang}</span>
                                                               </label>
                                                      ))}
                                             </div>
                                    </div>
                           </div>

                           {/* Rituals & Services */}
                           <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                                    <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Rituals & Expertise</h4>
                                    <div>
                                             <label className="block text-sm font-bold text-slate-700 mb-3 text-rose-500">Select rituals you perform</label>
                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                      {RITUALS.map(ritual => (
                                                               <label key={ritual} className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
                                                                        <input
                                                                                 type="checkbox"
                                                                                 checked={formData.rituals?.includes(ritual) || false}
                                                                                 onChange={() => handleTopArrayToggle('rituals', ritual)}
                                                                                 className="w-4 h-4 text-rose-500 rounded border-slate-300 focus:ring-rose-500"
                                                                        />
                                                                        <span className="text-sm font-medium text-slate-700">{ritual}</span>
                                                               </label>
                                                      ))}
                                             </div>
                                    </div>
                                    <div>
                                             <label className="block text-sm font-bold text-slate-700 mb-2">Samagri Arrangement</label>
                                             <select
                                                      name="samagriArrangement"
                                                      value={formData.samagriArrangement || 'Family needs to arrange'}
                                                      onChange={handleChange}
                                                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none appearance-none"
                                             >
                                                      {SAMAGRI_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                             </select>
                                    </div>
                           </div>

                           {/* Availability & Travel */}
                           <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                                    <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Availability & Travel</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                             <div>
                                                      <label className="block text-sm font-bold text-slate-700 mb-2">Availability</label>
                                                      <select
                                                               name="availability"
                                                               value={formData.availability || 'Flexible'}
                                                               onChange={handleChange}
                                                               className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none appearance-none"
                                                      >
                                                               {AVAILABILITY_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                                      </select>
                                             </div>
                                             <div>
                                                      <label className="block text-sm font-bold text-slate-700 mb-2">Travel Charges</label>
                                                      <input
                                                               type="text"
                                                               name="travelCharges"
                                                               value={formData.travelCharges || ''}
                                                               onChange={handleChange}
                                                               className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none"
                                                               placeholder="e.g. Negotiable or ₹50/km"
                                                      />
                                             </div>
                                    </div>
                                    <div>
                                             <label className="block text-sm font-bold text-slate-700 mb-2">Service Area</label>
                                             <div className="flex flex-wrap gap-3">
                                                      {SERVICE_AREAS.map(area => (
                                                               <label key={area} className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
                                                                        <input
                                                                                 type="checkbox"
                                                                                 checked={formData.serviceArea?.includes(area) || false}
                                                                                 onChange={() => handleTopArrayToggle('serviceArea', area)}
                                                                                 className="w-4 h-4 text-rose-500 rounded border-slate-300 focus:ring-rose-500"
                                                                        />
                                                                        <span className="text-sm font-medium text-slate-700">{area}</span>
                                                               </label>
                                                      ))}
                                             </div>
                                    </div>
                                    <div>
                                             <label className="block text-sm font-bold text-slate-700 mb-2">Certifications / Degrees</label>
                                             <input
                                                      type="text"
                                                      name="certifications"
                                                      value={formData.certifications || ''}
                                                      onChange={handleChange}
                                                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none"
                                                      placeholder="e.g. Vidyapeeth Diploma, Acharya Degree"
                                             />
                                    </div>
                           </div>

                           {/* Fee Structure */}
                           <div className="bg-rose-50 p-5 rounded-2xl border border-rose-100 shadow-sm space-y-5">
                                    <h4 className="font-bold text-slate-800 border-b border-rose-200 pb-2">Fee Structure Estimates</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                             <div>
                                                      <label className="block text-sm font-bold text-slate-700 mb-2">Starting Price (₹)</label>
                                                      <input
                                                               type="number"
                                                               min="0"
                                                               value={formData.feeStructure?.startingPrice || formData.pricingStartingAt || ''}
                                                               onChange={(e) => {
                                                                        const val = e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10));
                                                                        updateField('feeStructure', 'startingPrice', val);
                                                                        // Also update generic pricingStartingAt to keep it standard for generic cards
                                                                        setFormData(prev => ({ ...prev, pricingStartingAt: val }));
                                                               }}
                                                               className="w-full px-4 py-3 bg-white border border-rose-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none font-bold"
                                                               placeholder="e.g. 1100"
                                                      />
                                             </div>
                                             <div>
                                                      <label className="block text-sm font-bold text-slate-700 mb-2">Wedding Puja Range</label>
                                                      <input
                                                               type="text"
                                                               value={formData.feeStructure?.weddingPujaRange || ''}
                                                               onChange={(e) => updateField('feeStructure', 'weddingPujaRange', e.target.value)}
                                                               className="w-full px-4 py-3 bg-white border border-rose-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none"
                                                               placeholder="e.g. ₹5100 - ₹11000"
                                                      />
                                             </div>
                                             <div>
                                                      <label className="block text-sm font-bold text-slate-700 mb-2">Griha Pravesh Range</label>
                                                      <input
                                                               type="text"
                                                               value={formData.feeStructure?.grihaPraveshRange || ''}
                                                               onChange={(e) => updateField('feeStructure', 'grihaPraveshRange', e.target.value)}
                                                               className="w-full px-4 py-3 bg-white border border-rose-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none"
                                                               placeholder="e.g. ₹2100 - ₹5100"
                                                      />
                                             </div>
                                             <div>
                                                      <label className="block text-sm font-bold text-slate-700 mb-2">Other Rituals</label>
                                                      <input
                                                               type="text"
                                                               value={formData.feeStructure?.otherRituals || ''}
                                                               onChange={(e) => updateField('feeStructure', 'otherRituals', e.target.value)}
                                                               className="w-full px-4 py-3 bg-white border border-rose-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none"
                                                               placeholder="e.g. As per ceremony requirements"
                                                      />
                                             </div>
                                    </div>
                           </div>
                  </div>
         );
}
