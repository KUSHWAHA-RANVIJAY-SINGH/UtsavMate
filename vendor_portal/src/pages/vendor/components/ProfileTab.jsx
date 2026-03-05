import React from 'react';
import { Image as ImageIcon, Loader2, Trash2, Car, Type } from 'lucide-react';

const ProfileTab = ({
         user,
         formData,
         setFormData,
         newService,
         setNewService,
         isUploading,
         isSaving,
         isGeneratingBio,
         handleFileUpload,
         handleRemoveImage,
         handleSaveChanges,
         handleGenerateBio,
         handleAddService,
         handleRemoveService
}) => {
         const isPremium = user?.isPremium || false;
         const isAtLimit = !isPremium && (formData.portfolioImages?.length || 0) >= 5;

         return (
                  <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-fade-in-up">
                           <div className="h-40 bg-gradient-to-r from-rose-400 to-orange-400 relative group">
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
                                    <div className="absolute -bottom-10 left-8">
                                             <div className="w-28 h-28 bg-white rounded-2xl shadow-xl p-1.5 transform group-hover:-translate-y-2 transition-transform duration-300">
                                                      <div className="w-full h-full bg-slate-50 rounded-xl flex items-center justify-center text-slate-400 border border-slate-100 overflow-hidden relative">
                                                               {formData.portfolioImages?.length > 0 ? (
                                                                        <img src={formData.portfolioImages[0]} alt="Cover" className="w-full h-full object-cover" />
                                                               ) : (
                                                                        <ImageIcon size={32} />
                                                               )}
                                                      </div>
                                             </div>
                                    </div>
                                    <button className="absolute bottom-4 right-8 bg-white/20 hover:bg-white/40 text-white px-4 py-2 rounded-lg text-sm font-medium backdrop-blur-md transition-all border border-white/30 shadow-sm flex items-center gap-2">
                                             <ImageIcon size={16} />
                                             Change Cover
                                    </button>
                           </div>

                           <div className="pt-16 px-8 pb-8">
                                    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
                                             <div>
                                                      <h2 className="text-3xl font-bold text-slate-900 tracking-tight">{formData.businessName || 'Your Business Name'}</h2>
                                                      <p className="text-slate-500 font-medium flex items-center gap-2 mt-1">
                                                               <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                                                               {formData.category || 'Service Category'}
                                                      </p>
                                             </div>
                                             <button
                                                      onClick={handleSaveChanges}
                                                      disabled={isSaving}
                                                      className="flex items-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-200/50 font-bold disabled:bg-slate-400 disabled:shadow-none active:scale-95"
                                             >
                                                      {isSaving && <Loader2 size={18} className="animate-spin" />}
                                                      {isSaving ? 'Saving...' : 'Save Changes'}
                                             </button>
                                    </div>

                                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                                             <div className="lg:col-span-7 space-y-8">
                                                      <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                                                               <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-3 mb-5">Business Details</h3>

                                                               <div className="space-y-5">
                                                                        <div>
                                                                                 <label className="block text-sm font-bold text-slate-700 mb-2">Display Name</label>
                                                                                 <input
                                                                                          type="text"
                                                                                          value={formData.businessName}
                                                                                          onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                                                                                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all outline-none shadow-sm"
                                                                                          placeholder="Enter your business name (e.g., Royal Decorators, DJ Rahul)"
                                                                                 />
                                                                        </div>

                                                                        {formData.category === 'Car & Vehicle Rent' && (
                                                                                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 animate-in fade-in slide-in-from-top-2 duration-300">
                                                                                          <div>
                                                                                                   <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                                                                                                            <Car size={16} className="text-rose-500" />
                                                                                                            Primary Vehicle Name
                                                                                                   </label>
                                                                                                   <input
                                                                                                            type="text"
                                                                                                            value={formData.primaryVehicleName || ''}
                                                                                                            onChange={(e) => setFormData({ ...formData, primaryVehicleName: e.target.value })}
                                                                                                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all outline-none shadow-sm"
                                                                                                            placeholder="e.g. Scorpio S11, Swift Dzire"
                                                                                                   />
                                                                                          </div>
                                                                                          <div>
                                                                                                   <label className="block text-sm font-bold text-slate-700 mb-2 flex items-center gap-2">
                                                                                                            <Type size={16} className="text-rose-500" />
                                                                                                            Vehicle Type
                                                                                                   </label>
                                                                                                   <select
                                                                                                            value={formData.vehicleType || 'Others'}
                                                                                                            onChange={(e) => setFormData({ ...formData, vehicleType: e.target.value })}
                                                                                                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all outline-none shadow-sm appearance-none"
                                                                                                   >
                                                                                                            <option value="SUV">SUV</option>
                                                                                                            <option value="Sedan">Sedan</option>
                                                                                                            <option value="Hatchback">Hatchback</option>
                                                                                                            <option value="Rath">Rath</option>
                                                                                                            <option value="Bus/Tempo">Bus/Tempo</option>
                                                                                                            <option value="Vintage">Vintage</option>
                                                                                                            <option value="Others">Others</option>
                                                                                                   </select>
                                                                                          </div>
                                                                                 </div>
                                                                        )}

                                                                        <div>
                                                                                 <label className="block text-sm font-bold text-slate-700 mb-2">About your services</label>
                                                                                 <textarea
                                                                                          rows="4"
                                                                                          value={formData.description}
                                                                                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                                                                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all outline-none resize-none shadow-sm"
                                                                                          placeholder="Describe what makes your service special... (2-3 sentences recommended)"
                                                                                 />
                                                                                 <button
                                                                                          type="button"
                                                                                          onClick={handleGenerateBio}
                                                                                          disabled={isGeneratingBio}
                                                                                          className="mt-3 flex items-center justify-center gap-2 w-full px-4 py-2.5 bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 text-white rounded-xl font-bold shadow-md shadow-violet-200 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed group"
                                                                                 >
                                                                                          {isGeneratingBio ? (
                                                                                                   <><Loader2 size={18} className="animate-spin" /> Writing perfectly...</>
                                                                                          ) : (
                                                                                                   <><span className="text-lg leading-none group-hover:rotate-12 transition-transform">✨</span> Auto-Write Magic Bio</>
                                                                                          )}
                                                                                 </button>
                                                                        </div>
                                                               </div>
                                                      </div>

                                                      <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                                                               <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-3 mb-5">Location & Category</h3>
                                                               <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                                                                        <div>
                                                                                 <label className="block text-sm font-bold text-slate-700 mb-2">Primary Category</label>
                                                                                 <select
                                                                                          value={formData.category}
                                                                                          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                                                                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all outline-none shadow-sm appearance-none"
                                                                                 >
                                                                                          <option value="" disabled>Select your service category</option>
                                                                                          <option value="Marriage Hall / Lawn">Marriage Hall / Lawn</option>
                                                                                          <option value="Catering">Catering</option>
                                                                                          <option value="Car & Vehicle Rent">Car & Vehicle Rent</option>
                                                                                          <option value="Gol-Gappa / Chaat Counter">Gol-Gappa / Chaat Counter</option>
                                                                                          <option value="Ice-Cream / Sweets Stall">Ice-Cream / Sweets Stall</option>
                                                                                          <option value="Decoration">Decoration</option>
                                                                                          <option value="Band / DJ / Orchestra">Band / DJ / Orchestra</option>
                                                                                          <option value="Makeup Artist">Makeup Artist</option>
                                                                                          <option value="Photography & Video">Photography & Video</option>
                                                                                 </select>
                                                                        </div>
                                                                        <div>
                                                                                 <label className="block text-sm font-bold text-slate-700 mb-2">Operating Block</label>
                                                                                 <select
                                                                                          value={formData.block}
                                                                                          onChange={(e) => setFormData({ ...formData, block: e.target.value })}
                                                                                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all outline-none shadow-sm appearance-none"
                                                                                 >
                                                                                          <option value="" disabled>Select your block</option>
                                                                                          {['Ara', 'Koilwar', 'Bihiya', 'Jagdishpur', 'Piro', 'Sahar', 'Tarari', 'Udwantnagar', 'Barhara', 'Agiaon', 'Sandesh', 'Garhani', 'Charpokhari'].map(blockName => (
                                                                                                   <option key={blockName} value={blockName}>{blockName}</option>
                                                                                          ))}
                                                                                 </select>
                                                                        </div>
                                                               </div>
                                                      </div>

                                                      <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                                                               <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-3 mb-5">Features & Amenities</h3>
                                                               {formData.category === 'Car & Vehicle Rent' ? (
                                                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-in fade-in slide-in-from-top-2 duration-300">
                                                                                 <div>
                                                                                          <label className="block text-sm font-bold text-slate-700 mb-2 text-rose-500">Seating Capacity</label>
                                                                                          <select
                                                                                                   value={formData.vehicleDetails?.seatingCapacity || '5 Seater'}
                                                                                                   onChange={(e) => setFormData({
                                                                                                            ...formData,
                                                                                                            vehicleDetails: { ...formData.vehicleDetails, seatingCapacity: e.target.value }
                                                                                                   })}
                                                                                                   className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all outline-none shadow-sm"
                                                                                          >
                                                                                                   <option value="4 Seater">4 Seater</option>
                                                                                                   <option value="5 Seater">5 Seater</option>
                                                                                                   <option value="7 Seater">7 Seater</option>
                                                                                                   <option value="8+ Seater">8+ Seater</option>
                                                                                          </select>
                                                                                 </div>
                                                                                 <div>
                                                                                          <label className="block text-sm font-bold text-slate-700 mb-2 text-rose-500">AC / Non-AC</label>
                                                                                          <select
                                                                                                   value={formData.vehicleDetails?.acAvailable || 'AC Available'}
                                                                                                   onChange={(e) => setFormData({
                                                                                                            ...formData,
                                                                                                            vehicleDetails: { ...formData.vehicleDetails, acAvailable: e.target.value }
                                                                                                   })}
                                                                                                   className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all outline-none shadow-sm"
                                                                                          >
                                                                                                   <option value="AC Available">AC Available</option>
                                                                                                   <option value="Non-AC">Non-AC</option>
                                                                                          </select>
                                                                                 </div>
                                                                                 <div>
                                                                                          <label className="block text-sm font-bold text-slate-700 mb-2 text-rose-500">Driver Included</label>
                                                                                          <select
                                                                                                   value={formData.vehicleDetails?.driverIncluded || 'Yes'}
                                                                                                   onChange={(e) => setFormData({
                                                                                                            ...formData,
                                                                                                            vehicleDetails: { ...formData.vehicleDetails, driverIncluded: e.target.value }
                                                                                                   })}
                                                                                                   className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all outline-none shadow-sm"
                                                                                          >
                                                                                                   <option value="Yes">Yes</option>
                                                                                                   <option value="No">No</option>
                                                                                          </select>
                                                                                 </div>
                                                                                 <div>
                                                                                          <label className="block text-sm font-bold text-slate-700 mb-2 text-rose-500">Decoration Policy</label>
                                                                                          <select
                                                                                                   value={formData.vehicleDetails?.decorationPolicy || "Customer's Choice"}
                                                                                                   onChange={(e) => setFormData({
                                                                                                            ...formData,
                                                                                                            vehicleDetails: { ...formData.vehicleDetails, decorationPolicy: e.target.value }
                                                                                                   })}
                                                                                                   className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all outline-none shadow-sm"
                                                                                          >
                                                                                                   <option value="Customer's Choice">Customer's Choice</option>
                                                                                                   <option value="Included">Included</option>
                                                                                                   <option value="Not Allowed">Not Allowed</option>
                                                                                          </select>
                                                                                 </div>
                                                                        </div>
                                                               ) : (
                                                                        <>
                                                                                 <div className="flex gap-2 mb-4">
                                                                                          <input
                                                                                                   type="text"
                                                                                                   value={newService}
                                                                                                   onChange={(e) => setNewService(e.target.value)}
                                                                                                   onKeyDown={(e) => {
                                                                                                            if (e.key === 'Enter') {
                                                                                                                     e.preventDefault();
                                                                                                                     handleAddService(e);
                                                                                                            }
                                                                                                   }}
                                                                                                   className="flex-1 px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all outline-none shadow-sm"
                                                                                                   placeholder="e.g., Drone Camera, AC Rooms, Fog Entry..."
                                                                                          />
                                                                                          <button
                                                                                                   type="button"
                                                                                                   onClick={handleAddService}
                                                                                                   className="px-6 py-3 bg-slate-200 text-slate-700 hover:bg-slate-300 hover:text-slate-900 rounded-xl font-bold transition-colors"
                                                                                          >
                                                                                                   Add
                                                                                          </button>
                                                                                 </div>

                                                                                 {formData.servicesProvided.length > 0 ? (
                                                                                          <div className="flex flex-wrap gap-2">
                                                                                                   {formData.servicesProvided.map((service, index) => (
                                                                                                            <span
                                                                                                                     key={index}
                                                                                                                     className="inline-flex items-center gap-2 px-4 py-2 bg-white text-slate-700 text-sm font-bold rounded-xl border border-slate-200 shadow-sm hover:border-rose-200 hover:bg-rose-50 group transition-colors"
                                                                                                            >
                                                                                                                     {service}
                                                                                                                     <button
                                                                                                                              type="button"
                                                                                                                              onClick={() => handleRemoveService(index)}
                                                                                                                              className="text-slate-400 group-hover:text-rose-500 hover:bg-rose-100 rounded-full transition-colors flex items-center justify-center p-0.5"
                                                                                                                     >
                                                                                                                              <Trash2 size={14} />
                                                                                                                     </button>
                                                                                                            </span>
                                                                                                   ))}
                                                                                          </div>
                                                                                 ) : (
                                                                                          <p className="text-sm text-slate-500 italic text-center py-4">No features added yet. Add some to stand out!</p>
                                                                                 )}
                                                                        </>
                                                               )}
                                                      </div>
                                             </div>

                                             <div className="lg:col-span-5 space-y-8">
                                                      <div className="bg-rose-50 rounded-2xl p-6 border border-rose-100">
                                                               <h3 className="text-lg font-bold text-slate-800 border-b border-rose-200/60 pb-3 mb-5">Starting Price (₹)</h3>
                                                               <div className="relative group">
                                                                        <span className="absolute inset-y-0 left-0 pl-5 flex items-center text-slate-400 font-bold group-focus-within:text-rose-500 transition-colors">₹</span>
                                                                        <input
                                                                                 type="number"
                                                                                 min="0"
                                                                                 value={formData.pricingStartingAt}
                                                                                 onChange={(e) => {
                                                                                          // Get the raw value
                                                                                          let val = e.target.value;

                                                                                          // Allow empty string to delete all digits
                                                                                          if (val === '') {
                                                                                                   setFormData({ ...formData, pricingStartingAt: '' });
                                                                                                   return;
                                                                                          }

                                                                                          // Parse as number to remove leading zeros, then back to string
                                                                                          const numVal = parseInt(val, 10);

                                                                                          // If it's a valid number and not negative
                                                                                          if (!isNaN(numVal) && numVal >= 0) {
                                                                                                   setFormData({ ...formData, pricingStartingAt: numVal });
                                                                                          }
                                                                                 }}
                                                                                 className="w-full pl-10 pr-5 py-4 bg-white border border-rose-200 rounded-xl focus:ring-2 focus:ring-rose-500 outline-none font-black text-2xl text-slate-800 shadow-sm"
                                                                                 placeholder="0"
                                                                        />
                                                               </div>
                                                               <p className={`text-xs mt-3 font-medium flex items-center gap-1 ${formData.category === 'Car & Vehicle Rent' ? 'text-amber-600' : 'text-rose-600'}`}>
                                                                        {formData.category === 'Car & Vehicle Rent' ? (
                                                                                 <><span>💡</span> Note: Please enter base rent only. Do not include fuel/toll charges here.</>
                                                                        ) : (
                                                                                 <><span>💡</span> Customers prefer vendors with clear starting prices.</>
                                                                        )}
                                                               </p>
                                                      </div>

                                                      <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                                                               <h3 className="text-lg font-bold text-slate-800 border-b border-slate-200 pb-3 mb-5 flex justify-between items-center">
                                                                        <span>Media Gallery</span>
                                                                        <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${isPremium ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-600'}`}>
                                                                                 {isPremium ? `${formData.portfolioImages?.length || 0} Uploaded` : `${formData.portfolioImages?.length || 0} / 5`}
                                                                        </span>
                                                               </h3>

                                                               <div className={`border-2 border-dashed ${isUploading ? 'border-rose-300 bg-rose-50/50' : isAtLimit ? 'border-slate-200 bg-slate-50 opacity-70 cursor-not-allowed' : 'border-slate-300 bg-white hover:border-rose-400 hover:bg-rose-50 cursor-pointer'} rounded-2xl p-8 transition-all text-center relative group mb-6`}>
                                                                        <input
                                                                                 type="file"
                                                                                 className={`absolute inset-0 w-full h-full opacity-0 z-10 ${isAtLimit ? 'cursor-not-allowed hidden' : 'cursor-pointer'}`}
                                                                                 accept="image/*,video/*"
                                                                                 disabled={isUploading || isAtLimit}
                                                                                 onChange={handleFileUpload}
                                                                        />
                                                                        <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm transition-transform ${isUploading ? 'bg-white scale-110' : isAtLimit ? 'bg-slate-200' : 'bg-rose-100 group-hover:scale-110 group-hover:bg-rose-200'}`}>
                                                                                 {isUploading ? <Loader2 className="text-rose-500 animate-spin" size={28} /> : <ImageIcon className={isAtLimit ? "text-slate-400" : "text-rose-600"} size={28} />}
                                                                        </div>
                                                                        <h4 className="font-bold text-slate-800 text-lg">
                                                                                 {isUploading ? 'Uploading magical pixels...' : isAtLimit ? 'Upload Limit Reached' : 'Add Photos or Videos'}
                                                                        </h4>
                                                                        <p className="text-sm text-slate-500 mt-1">
                                                                                 {isAtLimit ? 'Upgrade to Premium for unlimited uploads' : 'Drag and drop or click to browse'}
                                                                        </p>
                                                               </div>

                                                               {formData.portfolioImages && formData.portfolioImages.length > 0 && (
                                                                        <div className="grid grid-cols-2 gap-4">
                                                                                 {formData.portfolioImages.map((imgUrl, idx) => (
                                                                                          <div key={idx} className="relative aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 group shadow-sm">
                                                                                                   {idx === 0 && (
                                                                                                            <div className="absolute top-2 left-2 bg-amber-500 text-white text-[10px] font-bold px-2 py-1 rounded-md z-10 shadow-sm uppercase tracking-wider">Cover</div>
                                                                                                   )}
                                                                                                   <img src={imgUrl} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                                                                                                   <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                                                                            <button
                                                                                                                     onClick={() => handleRemoveImage(idx)}
                                                                                                                     className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-full transform scale-75 group-hover:scale-100 transition-all shadow-lg"
                                                                                                            >
                                                                                                                     <Trash2 size={18} />
                                                                                                            </button>
                                                                                                   </div>
                                                                                          </div>
                                                                                 ))}
                                                                        </div>
                                                               )}
                                                      </div>
                                             </div>
                                    </div>
                           </div>
                  </div>
         );
};

export default ProfileTab;
