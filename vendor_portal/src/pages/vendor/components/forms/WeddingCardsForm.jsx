import React from 'react';

const PAPER_OPTIONS = ['Matt', 'Glossy', 'Handmade', 'Textured', 'Recycled'];
const SIZE_OPTIONS = ['5x7', '6x8', '7x9', 'Custom'];
const FORMATS_OFFERED = ['MP4', 'GIF', 'SVG', 'PDF', 'Animated Video'];
const ADDITIONAL_SERVICES = ['Envelope Printing', 'Address Printing', 'Return Gifts', 'Shipping Available', 'Rush Orders Available'];

export default function WeddingCardsForm({ formData, setFormData }) {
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

         // Set array toggles (cardTypesOffered)
         const handleCardTypeToggle = (type) => {
                  const currentTypes = formData.cardTypesOffered || [];
                  const newTypes = currentTypes.includes(type)
                           ? currentTypes.filter(t => t !== type)
                           : [...currentTypes, type];
                  setFormData(prev => ({ ...prev, cardTypesOffered: newTypes }));
         };

         // Nested Array Toggles
         const handleNestedArrayToggle = (section, field, value) => {
                  const currentList = formData[section]?.[field] || [];
                  const newList = currentList.includes(value)
                           ? currentList.filter(item => item !== value)
                           : [...currentList, value];
                  updateField(section, field, newList);
         };

         // Top level Array Toggles
         const handleTopArrayToggle = (field, value) => {
                  const currentList = formData[field] || [];
                  const newList = currentList.includes(value)
                           ? currentList.filter(item => item !== value)
                           : [...currentList, value];
                  setFormData(prev => ({ ...prev, [field]: newList }));
         };

         const offersPrinted = formData.cardTypesOffered?.includes('printed') || formData.cardTypesOffered?.includes('both');
         const offersDigital = formData.cardTypesOffered?.includes('digital') || formData.cardTypesOffered?.includes('both');

         return (
                  <div className="space-y-8 animate-in fade-in duration-300">
                           {/* Core Types */}
                           <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-3 text-rose-500">Service Types Offered (Required)</label>
                                    <div className="flex flex-wrap gap-4">
                                             {['printed', 'digital', 'both'].map((type) => (
                                                      <label key={type} className="flex items-center gap-2 cursor-pointer">
                                                               <input
                                                                        type="checkbox"
                                                                        checked={formData.cardTypesOffered?.includes(type) || false}
                                                                        onChange={() => handleCardTypeToggle(type)}
                                                                        className="w-4 h-4 text-rose-500 rounded border-slate-300 focus:ring-rose-500"
                                                               />
                                                               <span className="text-sm font-medium text-slate-700 capitalize">{type} Cards</span>
                                                      </label>
                                             ))}
                                    </div>
                           </div>

                           {/* Printed Cards Details */}
                           {offersPrinted && (
                                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                                             <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Printed Cards Details</h4>
                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                                      <div>
                                                               <label className="block text-sm font-bold text-slate-700 mb-2">Min Order Quantity</label>
                                                               <input
                                                                        type="number"
                                                                        min="1"
                                                                        value={formData.printedCardsDetails?.minOrderQuantity || ''}
                                                                        onChange={(e) => updateField('printedCardsDetails', 'minOrderQuantity', Number(e.target.value))}
                                                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none"
                                                                        placeholder="e.g. 100"
                                                               />
                                                      </div>
                                                      <div>
                                                               <label className="block text-sm font-bold text-slate-700 mb-2">Price per 100 Cards (₹)</label>
                                                               <input
                                                                        type="number"
                                                                        min="0"
                                                                        value={formData.printedCardsDetails?.pricePer100 || ''}
                                                                        onChange={(e) => updateField('printedCardsDetails', 'pricePer100', Number(e.target.value))}
                                                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none"
                                                                        placeholder="e.g. 1500"
                                                               />
                                                      </div>
                                             </div>

                                             <div>
                                                      <label className="block text-sm font-bold text-slate-700 mb-2">Paper Options</label>
                                                      <div className="flex flex-wrap gap-3">
                                                               {PAPER_OPTIONS.map(paper => (
                                                                        <label key={paper} className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
                                                                                 <input
                                                                                          type="checkbox"
                                                                                          checked={formData.printedCardsDetails?.paperOptions?.includes(paper) || false}
                                                                                          onChange={() => handleNestedArrayToggle('printedCardsDetails', 'paperOptions', paper)}
                                                                                          className="w-4 h-4 text-rose-500 rounded border-slate-300"
                                                                                 />
                                                                                 <span className="text-sm font-medium text-slate-700">{paper}</span>
                                                                        </label>
                                                               ))}
                                                      </div>
                                             </div>

                                             <div>
                                                      <label className="block text-sm font-bold text-slate-700 mb-2">Size Options</label>
                                                      <div className="flex flex-wrap gap-3">
                                                               {SIZE_OPTIONS.map(size => (
                                                                        <label key={size} className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
                                                                                 <input
                                                                                          type="checkbox"
                                                                                          checked={formData.printedCardsDetails?.sizeOptions?.includes(size) || false}
                                                                                          onChange={() => handleNestedArrayToggle('printedCardsDetails', 'sizeOptions', size)}
                                                                                          className="w-4 h-4 text-rose-500 rounded border-slate-300"
                                                                                 />
                                                                                 <span className="text-sm font-medium text-slate-700">{size}</span>
                                                                        </label>
                                                               ))}
                                                      </div>
                                             </div>
                                    </div>
                           )}

                           {/* Digital Invite Details */}
                           {offersDigital && (
                                    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                                             <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Digital Invitations Details</h4>
                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-4">
                                                      <div>
                                                               <label className="block text-sm font-bold text-slate-700 mb-2">Starting Price (₹)</label>
                                                               <input
                                                                        type="number"
                                                                        min="0"
                                                                        value={formData.digitalInvitesDetails?.startingPrice || ''}
                                                                        onChange={(e) => updateField('digitalInvitesDetails', 'startingPrice', Number(e.target.value))}
                                                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none"
                                                                        placeholder="e.g. 500"
                                                               />
                                                      </div>
                                                      <div className="flex items-end pb-2">
                                                               <label className="flex items-center gap-2 cursor-pointer">
                                                                        <input
                                                                                 type="checkbox"
                                                                                 checked={formData.digitalInvitesDetails?.customDesignAvailable || false}
                                                                                 onChange={(e) => updateField('digitalInvitesDetails', 'customDesignAvailable', e.target.checked)}
                                                                                 className="w-5 h-5 text-rose-500 rounded border-slate-300"
                                                                        />
                                                                        <span className="text-sm font-bold text-slate-700">Custom Design Available</span>
                                                               </label>
                                                      </div>
                                             </div>

                                             <div>
                                                      <label className="block text-sm font-bold text-slate-700 mb-2">Formats Offered</label>
                                                      <div className="flex flex-wrap gap-3">
                                                               {FORMATS_OFFERED.map(format => (
                                                                        <label key={format} className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
                                                                                 <input
                                                                                          type="checkbox"
                                                                                          checked={formData.digitalInvitesDetails?.formatsOffered?.includes(format) || false}
                                                                                          onChange={() => handleNestedArrayToggle('digitalInvitesDetails', 'formatsOffered', format)}
                                                                                          className="w-4 h-4 text-rose-500 rounded border-slate-300"
                                                                                 />
                                                                                 <span className="text-sm font-medium text-slate-700">{format}</span>
                                                                        </label>
                                                               ))}
                                                      </div>
                                             </div>
                                    </div>
                           )}

                           {/* Additional Services & Timings */}
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                             <label className="block text-sm font-bold text-slate-700 mb-2">Turnaround Time</label>
                                             <input
                                                      type="text"
                                                      name="turnaroundTime"
                                                      value={formData.turnaroundTime || ''}
                                                      onChange={handleChange}
                                                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none shadow-sm"
                                                      placeholder="e.g. 5-7 days"
                                             />
                                    </div>
                                    <div>
                                             <label className="block text-sm font-bold text-slate-700 mb-2">Response Time</label>
                                             <input
                                                      type="text"
                                                      name="responseTime"
                                                      value={formData.responseTime || ''}
                                                      onChange={handleChange}
                                                      className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none shadow-sm"
                                                      placeholder="e.g. Within 24 hours"
                                             />
                                    </div>
                           </div>

                           <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-3">Additional Services</label>
                                    <div className="flex flex-wrap gap-3">
                                             {ADDITIONAL_SERVICES.map(service => (
                                                      <label key={service} className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
                                                               <input
                                                                        type="checkbox"
                                                                        checked={formData.additionalServices?.includes(service) || false}
                                                                        onChange={() => handleTopArrayToggle('additionalServices', service)}
                                                                        className="w-4 h-4 text-rose-500 rounded border-slate-300 focus:ring-rose-500"
                                                               />
                                                               <span className="text-sm font-medium text-slate-700">{service}</span>
                                                      </label>
                                             ))}
                                    </div>
                           </div>
                  </div>
         );
}
