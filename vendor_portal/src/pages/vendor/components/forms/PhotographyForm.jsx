import React from 'react';
import {
         sanitizeNonNegativeNumber,
         preventNegativeNumberKeys,
         preventWheelNumberChange
} from '../../../../utils/numberInput';

const SERVICES = [
         'Wedding Photography',
         'Pre-wedding Shoot',
         'Candid Photography',
         'Traditional Photography',
         'Cinematography (Videography)',
         'Drone Shots',
         'Album Design',
         'Same-day Edit',
         'Engagement Shoot',
         'Maternity Shoot'
];

const STYLES = ['Candid', 'Traditional', 'Artistic', 'Documentary', 'Fashion'];
const EQUIPMENT = ['DSLR Cameras', 'Mirrorless Cameras', 'Drone', 'Gimbal/Stabilizer', 'Studio Setup', 'Lighting Equipment'];
const COVERAGE = ['Full Day (12+ hours)', 'Half Day (6-8 hours)', 'Per Event Basis'];
const DELIVERABLES = [
         'High-res Photos (Digital)',
         'Printed Album',
         'Photo Book',
         'USB Drive with all photos',
         'Video Highlights (3-5 mins)',
         'Full Wedding Video',
         'Raw Footage'
];
const SECOND_PHOTOGRAPHER_OPTS = ['Available at extra cost', 'Included in package', 'Not available'];

export default function PhotographyForm({ formData, setFormData }) {

         const updateField = (section, field, value) => {
                  setFormData(prev => ({
                           ...prev,
                           [section]: {
                                    ...(prev[section] || {}),
                                    [field]: value
                           }
                  }));
         };

         const handleChange = (e) => {
                  const { name, value } = e.target;
                  setFormData(prev => ({ ...prev, [name]: value }));
         };

         const handleArrayToggle = (field, value) => {
                  const currentList = formData[field] || [];
                  const newList = currentList.includes(value)
                           ? currentList.filter(item => item !== value)
                           : [...currentList, value];
                  setFormData(prev => ({ ...prev, [field]: newList }));
         };

         const handlePackageChange = (index, field, value) => {
                  const updatedPackages = [...(formData.pricingPackages?.packages || [])];
                  if (!updatedPackages[index]) {
                           updatedPackages[index] = { name: '', description: '', price: 0, features: [] };
                  }
                  updatedPackages[index] = { ...updatedPackages[index], [field]: value };
                  updateField('pricingPackages', 'packages', updatedPackages);
         };

         const handlePackageFeatureToggle = (pkgIndex, feature) => {
                  const updatedPackages = [...(formData.pricingPackages?.packages || [])];
                  const currentFeatures = updatedPackages[pkgIndex]?.features || [];
                  const newFeatures = currentFeatures.includes(feature)
                           ? currentFeatures.filter(f => f !== feature)
                           : [...currentFeatures, feature];

                  updatedPackages[pkgIndex] = { ...updatedPackages[pkgIndex], features: newFeatures };
                  updateField('pricingPackages', 'packages', updatedPackages);
         };

         // Ensure we have 3 packages by default if none exist
         React.useEffect(() => {
                  if (!formData.pricingPackages?.packages || formData.pricingPackages.packages.length === 0) {
                           updateField('pricingPackages', 'packages', [
                                    { name: 'Silver', description: 'Essential wedding coverage', price: 25000, features: [] },
                                    { name: 'Gold', description: 'Premium coverage with albums', price: 50000, features: [] },
                                    { name: 'Platinum', description: 'Full cinematic experience', price: 85000, features: [] }
                           ]);
                  }
         }, []);

         return (
                  <div className="space-y-8 animate-in fade-in duration-300">
                           {/* Experience & Team */}
                           <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                                    <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Experience & Team</h4>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                             <div>
                                                      <label className="block text-sm font-bold text-slate-700 mb-2">Years of Experience</label>
                                                      <input
                                                               type="number"
                                                               min="0"
                                                               onWheel={preventWheelNumberChange}
                                                               onKeyDown={preventNegativeNumberKeys}
                                                               name="yearsOfExperience"
                                                               value={formData.yearsOfExperience || ''}
                                                               onChange={(e) => {
                                                                        const safe = sanitizeNonNegativeNumber(e.target.value);
                                                                        setFormData(prev => ({ ...prev, yearsOfExperience: safe === '' ? '' : parseInt(safe, 10) }));
                                                               }}
                                                               className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none"
                                                               placeholder="e.g. 5"
                                                      />
                                             </div>
                                             <div>
                                                      <label className="block text-sm font-bold text-slate-700 mb-2">Team Size</label>
                                                      <input
                                                               type="text"
                                                               name="teamSize"
                                                               value={formData.teamSize || ''}
                                                               onChange={handleChange}
                                                               className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none"
                                                               placeholder="e.g. 3 photographers + 2 editors"
                                                      />
                                             </div>
                                    </div>
                           </div>

                           {/* Services & Style */}
                           <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                                    <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Services & Photography Style</h4>

                                    <div>
                                             <label className="block text-sm font-bold text-slate-700 mb-3 text-rose-500">Services Offered</label>
                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                      {SERVICES.map(service => (
                                                               <label key={service} className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 hover:bg-rose-50 transition-colors">
                                                                        <input
                                                                                 type="checkbox"
                                                                                 checked={formData.servicesOffered?.includes(service) || false}
                                                                                 onChange={() => handleArrayToggle('servicesOffered', service)}
                                                                                 className="w-4 h-4 text-rose-500 rounded border-slate-300 focus:ring-rose-500"
                                                                        />
                                                                        <span className="text-sm font-medium text-slate-700">{service}</span>
                                                               </label>
                                                      ))}
                                             </div>
                                    </div>

                                    <div>
                                             <label className="block text-sm font-bold text-slate-700 mb-3 text-rose-500">Photography Style</label>
                                             <div className="flex flex-wrap gap-3">
                                                      {STYLES.map(style => (
                                                               <label key={style} className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 hover:bg-rose-50 transition-colors">
                                                                        <input
                                                                                 type="checkbox"
                                                                                 checked={formData.photographyStyle?.includes(style) || false}
                                                                                 onChange={() => handleArrayToggle('photographyStyle', style)}
                                                                                 className="w-4 h-4 text-rose-500 rounded border-slate-300 focus:ring-rose-500"
                                                                        />
                                                                        <span className="text-sm font-medium text-slate-700">{style}</span>
                                                               </label>
                                                      ))}
                                             </div>
                                    </div>
                           </div>

                           {/* Equipment & Coverage */}
                           <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                                    <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Equipment & Coverage</h4>

                                    <div>
                                             <label className="block text-sm font-bold text-slate-700 mb-3 text-rose-500">Equipment</label>
                                             <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                                      {EQUIPMENT.map(item => (
                                                               <label key={item} className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 hover:bg-rose-50 transition-colors">
                                                                        <input
                                                                                 type="checkbox"
                                                                                 checked={formData.equipment?.includes(item) || false}
                                                                                 onChange={() => handleArrayToggle('equipment', item)}
                                                                                 className="w-4 h-4 text-rose-500 rounded border-slate-300 focus:ring-rose-500"
                                                                        />
                                                                        <span className="text-sm font-medium text-slate-700">{item}</span>
                                                               </label>
                                                      ))}
                                             </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                             <div>
                                                      <label className="block text-sm font-bold text-slate-700 mb-2">Coverage Options</label>
                                                      <div className="space-y-2">
                                                               {COVERAGE.map(opt => (
                                                                        <label key={opt} className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 hover:bg-rose-50 transition-colors">
                                                                                 <input
                                                                                          type="checkbox"
                                                                                          checked={formData.coverageOptions?.includes(opt) || false}
                                                                                          onChange={() => handleArrayToggle('coverageOptions', opt)}
                                                                                          className="w-4 h-4 text-rose-500 rounded border-slate-300 focus:ring-rose-500"
                                                                                 />
                                                                                 <span className="text-sm font-medium text-slate-700">{opt}</span>
                                                                        </label>
                                                               ))}
                                                      </div>
                                             </div>
                                             <div>
                                                      <label className="block text-sm font-bold text-slate-700 mb-2">Second Photographer</label>
                                                      <select
                                                               name="secondPhotographer"
                                                               value={formData.secondPhotographer || 'Not available'}
                                                               onChange={handleChange}
                                                               className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none appearance-none"
                                                      >
                                                               {SECOND_PHOTOGRAPHER_OPTS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                                      </select>
                                             </div>
                                    </div>
                           </div>

                           {/* Deliverables & Turnaround */}
                           <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-5">
                                    <h4 className="font-bold text-slate-800 border-b border-slate-100 pb-2">Deliverables</h4>

                                    <div>
                                             <label className="block text-sm font-bold text-slate-700 mb-3 text-rose-500">Deliverables Provided</label>
                                             <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                      {DELIVERABLES.map(item => (
                                                               <label key={item} className="flex items-center gap-2 cursor-pointer bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 hover:bg-rose-50 transition-colors">
                                                                        <input
                                                                                 type="checkbox"
                                                                                 checked={formData.deliverables?.includes(item) || false}
                                                                                 onChange={() => handleArrayToggle('deliverables', item)}
                                                                                 className="w-4 h-4 text-rose-500 rounded border-slate-300 focus:ring-rose-500"
                                                                        />
                                                                        <span className="text-sm font-medium text-slate-700">{item}</span>
                                                               </label>
                                                      ))}
                                             </div>
                                    </div>

                                    <div>
                                             <label className="block text-sm font-bold text-slate-700 mb-2">Estimated Turnaround Time</label>
                                             <input
                                                      type="text"
                                                      name="turnaroundTime"
                                                      value={formData.turnaroundTime || ''}
                                                      onChange={handleChange}
                                                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none"
                                                      placeholder="e.g. 4-6 weeks"
                                             />
                                    </div>
                           </div>

                           {/* Pricing Packages */}
                           <div className="bg-rose-50 p-6 rounded-2xl border border-rose-100 shadow-sm space-y-6">
                                    <div className="flex justify-between items-center border-b border-rose-200 pb-3">
                                             <h4 className="font-bold text-slate-800">Pricing Packages</h4>
                                             <div className="flex items-center gap-3">
                                                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Starting Price (₹)</label>
                                                      <input
                                                               type="number"
                                                               min="0"
                                                               onWheel={preventWheelNumberChange}
                                                               onKeyDown={preventNegativeNumberKeys}
                                                               value={formData.pricingPackages?.startingPrice || formData.pricingStartingAt || ''}
                                                               onChange={(e) => {
                                                                        const safe = sanitizeNonNegativeNumber(e.target.value);
                                                                        const val = safe === '' ? '' : parseInt(safe, 10);
                                                                        updateField('pricingPackages', 'startingPrice', val);
                                                                        setFormData(prev => ({ ...prev, pricingStartingAt: val }));
                                                               }}
                                                               className="w-32 px-3 py-2 bg-white border border-rose-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none font-bold text-right"
                                                      />
                                             </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-6">
                                             {(formData.pricingPackages?.packages || []).map((pkg, idx) => (
                                                      <div key={idx} className="bg-white p-5 rounded-xl border border-rose-100 shadow-sm space-y-4">
                                                               <div className="flex flex-col md:flex-row gap-4">
                                                                        <div className="flex-1">
                                                                                 <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Package Name</label>
                                                                                 <input
                                                                                          type="text"
                                                                                          value={pkg.name}
                                                                                          onChange={(e) => handlePackageChange(idx, 'name', e.target.value)}
                                                                                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none font-bold"
                                                                                          placeholder="e.g. Silver"
                                                                                 />
                                                                        </div>
                                                                        <div className="w-full md:w-48">
                                                                                 <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Price (₹)</label>
                                                                                 <input
                                                                                          type="number"
                                                                                          min="0"
                                                                                          onWheel={preventWheelNumberChange}
                                                                                          onKeyDown={preventNegativeNumberKeys}
                                                                                          value={pkg.price !== '' && pkg.price !== undefined && Number(pkg.price) >= 0 ? pkg.price : ''}
                                                                                          onChange={(e) => {
                                                                                                   const safe = sanitizeNonNegativeNumber(e.target.value);
                                                                                                   handlePackageChange(idx, 'price', safe === '' ? '' : parseInt(safe, 10));
                                                                                          }}
                                                                                          className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none font-bold"
                                                                                          placeholder="0"
                                                                                 />
                                                                        </div>
                                                               </div>
                                                               <div>
                                                                        <label className="block text-xs font-bold text-slate-500 mb-1 uppercase tracking-wider">Description</label>
                                                                        <textarea
                                                                                 rows="2"
                                                                                 value={pkg.description}
                                                                                 onChange={(e) => handlePackageChange(idx, 'description', e.target.value)}
                                                                                 className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none resize-none"
                                                                                 placeholder="Briefly describe what's included..."
                                                                        />
                                                               </div>
                                                               <div>
                                                                        <label className="block text-xs font-bold text-slate-500 mb-2 uppercase tracking-wider">Key Features</label>
                                                                        <div className="flex flex-wrap gap-2">
                                                                                 {['1 Photographer', '2 Photographers', '1 Cinematographer', 'Candid Only', 'Full Day', 'High-res digital', 'Wedding Album'].map(feat => (
                                                                                          <button
                                                                                                   key={feat}
                                                                                                   type="button"
                                                                                                   onClick={() => handlePackageFeatureToggle(idx, feat)}
                                                                                                   className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all border ${pkg.features?.includes(feat)
                                                                                                                     ? 'bg-rose-500 text-white border-rose-500 shadow-sm'
                                                                                                                     : 'bg-white text-slate-600 border-slate-200 hover:border-rose-200'
                                                                                                            }`}
                                                                                          >
                                                                                                   {pkg.features?.includes(feat) ? '✓ ' : '+ '} {feat}
                                                                                          </button>
                                                                                 ))}
                                                                        </div>
                                                               </div>
                                                      </div>
                                             ))}
                                    </div>
                           </div>

                           {/* Portfolio Guidance */}
                           <div className="bg-amber-50 p-4 rounded-xl border border-amber-200 flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center text-white font-bold shrink-0 self-start mt-0.5">!</div>
                                    <div className="text-sm">
                                             <h5 className="font-bold text-amber-800">Portfolio Guidance</h5>
                                             <p className="text-amber-700 leading-relaxed">For Photography vendors, we strongly recommend uploading at least 10 high-quality photos. Showcase your best candid, traditional, and portrait shots to attract more leads.</p>
                                    </div>
                           </div>
                  </div>
         );
}
