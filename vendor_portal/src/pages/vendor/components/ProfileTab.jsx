import React from 'react';
import { Image as ImageIcon, Loader2, Trash2, Car, Type } from 'lucide-react';
import WeddingCardsForm from './forms/WeddingCardsForm';
import PanditForm from './forms/PanditForm';
import PhotographyForm from './forms/PhotographyForm';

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
                                                                        <img
                                                                                 src={formData.portfolioImages[0]}
                                                                                 alt="Cover"
                                                                                 className="w-full h-full object-cover"
                                                                                 onError={(e) => {
                                                                                          e.currentTarget.onerror = null;
                                                                                          e.currentTarget.src = '/vendor-placeholder.svg';
                                                                                 }}
                                                                        />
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
                                                               {formData.serviceCategory || 'Service Category'}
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

                                                                        {formData.serviceCategory === 'Car & Vehicle Rent' && (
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
                                                                                          value={formData.serviceCategory}
                                                                                          onChange={(e) => setFormData({ ...formData, serviceCategory: e.target.value })}
                                                                                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all outline-none shadow-sm appearance-none"
                                                                                 >
                                                                                          <option value="" disabled>Select your service category</option>
                                                                                          <option value="Marriage Hall / Lawn">Marriage Hall / Lawn</option>
                                                                                          <option value="Car & Vehicle Rent">Car & Vehicle Rent</option>
                                                                                          <option value="Decoration">Decoration</option>
                                                                                          <option value="Catering">Catering</option>
                                                                                          <option value="Photography & Video">Photography & Video</option>
                                                                                          <option value="Band / DJ / Orchestra">Band / DJ / Orchestra</option>
                                                                                          <option value="Makeup Artist">Makeup Artist</option>
                                                                                          <option value="Pandit & Ritual Services">Pandit & Ritual Services</option>
                                                                                          <option value="Wedding Cards & Printing">Wedding Cards & Printing</option>
                                                                                          <option value="Mehendi Artist">Mehendi Artist</option>
                                                                                          <option value="Gol-Gappa / Chaat Counter">Gol-Gappa / Chaat Counter</option>
                                                                                          <option value="Ice-Cream / Sweets Stall">Ice-Cream / Sweets Stall</option>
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
                                                               {formData.serviceCategory === 'Car & Vehicle Rent' ? (
                                                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-in fade-in slide-in-from-top-2 duration-300">
                                                                                 <div>
                                                                                          <label className="block text-sm font-bold text-slate-700 mb-2 text-rose-500">Seating Capacity</label>
                                                                                          <select
                                                                                                   value={formData.vehicleDetails?.seater || '5 Seater'}
                                                                                                   onChange={(e) => setFormData({
                                                                                                            ...formData,
                                                                                                            vehicleDetails: { ...formData.vehicleDetails, seater: e.target.value }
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
                                                                                                   value={formData.vehicleDetails?.isAc || 'AC Available'}
                                                                                                   onChange={(e) => setFormData({
                                                                                                            ...formData,
                                                                                                            vehicleDetails: { ...formData.vehicleDetails, isAc: e.target.value }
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
                                                                                                   value={formData.vehicleDetails?.decorationIncluded || "Customer's Choice"}
                                                                                                   onChange={(e) => setFormData({
                                                                                                            ...formData,
                                                                                                            vehicleDetails: { ...formData.vehicleDetails, decorationIncluded: e.target.value }
                                                                                                   })}
                                                                                                   className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all outline-none shadow-sm"
                                                                                          >
                                                                                                   <option value="Customer's Choice">Customer's Choice</option>
                                                                                                   <option value="Included">Included</option>
                                                                                                   <option value="Not Allowed">Not Allowed</option>
                                                                                          </select>
                                                                                 </div>
                                                                        </div>
                                                               ) : formData.serviceCategory === 'Marriage Hall / Lawn' ? (
                                                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 animate-in fade-in slide-in-from-top-2 duration-300">
                                                                                 <div>
                                                                                          <label className="block text-sm font-bold text-slate-700 mb-2 text-rose-500">Guest Capacity</label>
                                                                                          <select
                                                                                                   value={formData.hallDetails?.capacity || 'Upto 500 Guests'}
                                                                                                   onChange={(e) => setFormData({
                                                                                                            ...formData,
                                                                                                            hallDetails: { ...formData.hallDetails, capacity: e.target.value }
                                                                                                   })}
                                                                                                   className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all outline-none shadow-sm"
                                                                                          >
                                                                                                   <option value="Upto 500 Guests">Upto 500 Guests</option>
                                                                                                   <option value="500-1000 Guests">500-1000 Guests</option>
                                                                                                   <option value="1000+ Guests">1000+ Guests</option>
                                                                                          </select>
                                                                                 </div>
                                                                                 <div>
                                                                                          <label className="block text-sm font-bold text-slate-700 mb-2 text-rose-500">Rooms Available</label>
                                                                                          <input
                                                                                                   type="text"
                                                                                                   value={formData.hallDetails?.rooms || ''}
                                                                                                   onChange={(e) => setFormData({
                                                                                                            ...formData,
                                                                                                            hallDetails: { ...formData.hallDetails, rooms: e.target.value }
                                                                                                   })}
                                                                                                   className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all outline-none shadow-sm"
                                                                                                   placeholder="e.g., 2 AC Rooms for Bride/Groom"
                                                                                          />
                                                                                 </div>
                                                                                 <div>
                                                                                          <label className="block text-sm font-bold text-slate-700 mb-2 text-rose-500">Parking Space</label>
                                                                                          <select
                                                                                                   value={formData.hallDetails?.hasParking || 'No Parking'}
                                                                                                   onChange={(e) => setFormData({
                                                                                                            ...formData,
                                                                                                            hallDetails: { ...formData.hallDetails, hasParking: e.target.value }
                                                                                                   })}
                                                                                                   className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all outline-none shadow-sm"
                                                                                          >
                                                                                                   <option value="No Parking">No Parking</option>
                                                                                                   <option value="Upto 20 Cars">Upto 20 Cars</option>
                                                                                                   <option value="Upto 50 Cars">Upto 50 Cars</option>
                                                                                                   <option value="100+ Cars">100+ Cars</option>
                                                                                          </select>
                                                                                 </div>
                                                                                 <div>
                                                                                          <label className="block text-sm font-bold text-slate-700 mb-2 text-rose-500">Catering Policy</label>
                                                                                          <select
                                                                                                   value={formData.hallDetails?.foodPolicy || 'Outside Catering Allowed'}
                                                                                                   onChange={(e) => setFormData({
                                                                                                            ...formData,
                                                                                                            hallDetails: { ...formData.hallDetails, foodPolicy: e.target.value }
                                                                                                   })}
                                                                                                   className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all outline-none shadow-sm"
                                                                                          >
                                                                                                   <option value="Outside Catering Allowed">Outside Allowed</option>
                                                                                                   <option value="Only In-house Catering">Only In-house</option>
                                                                                                   <option value="Both Available">Both</option>
                                                                                          </select>
                                                                                 </div>
                                                                        </div>
                                                               ) : formData.serviceCategory === 'Wedding Cards & Printing' ? (
                                                                        <WeddingCardsForm formData={formData} setFormData={setFormData} />
                                                               ) : formData.serviceCategory === 'Pandit & Ritual Services' ? (
                                                                         <PanditForm formData={formData} setFormData={setFormData} />
                                                                ) : formData.serviceCategory === 'Photography & Video' ? (
                                                                         <PhotographyForm formData={formData} setFormData={setFormData} />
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
                                                      {formData.serviceCategory !== 'Wedding Cards & Printing' && formData.serviceCategory !== 'Pandit & Ritual Services' && (
                                                               <div className="bg-rose-50 rounded-2xl p-6 border border-rose-100">
                                                                        <div className="flex justify-between items-center mb-5 border-b border-rose-200/60 pb-3">
                                                                                 <h3 className="text-lg font-bold text-slate-800">
                                                                                          {formData.serviceCategory === 'Car & Vehicle Rent' ? 'Wedding Pricing Model' : formData.serviceCategory === 'Wedding Cards & Printing' ? 'Wedding Cards Pricing' : 'Starting Price (₹)'}
                                                                                 </h3>
                                                                                 {formData.serviceCategory === 'Marriage Hall / Lawn' ? (
                                                                                          <select
                                                                                                   value={formData.pricingType || 'Fixed'}
                                                                                                   onChange={(e) => setFormData({ ...formData, pricingType: e.target.value })}
                                                                                                   className="text-xs font-bold bg-rose-600 text-white rounded-full px-3 py-1.5 focus:ring-0 cursor-pointer shadow-sm border-none"
                                                                                          >
                                                                                                   <option value="Venue Rent Only">Venue Rent Only</option>
                                                                                                   <option value="Per Plate">Per Plate</option>
                                                                                                   <option value="Complete Package">Complete Package</option>
                                                                                          </select>
                                                                                 ) : formData.serviceCategory === 'Car & Vehicle Rent' && (
                                                                                          <span className="text-[10px] font-black bg-slate-800 text-white px-2 py-1 rounded-md uppercase tracking-tighter">3-Tier Model</span>
                                                                                 )}
                                                                        </div>

                                                                        {formData.serviceCategory === 'Wedding Cards & Printing' ? (
                                                                                 <div className="space-y-5 animate-in fade-in slide-in-from-top-2 duration-300">
                                                                                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                                                                   <div className="bg-white/60 p-4 rounded-xl border border-rose-100/50">
                                                                                                            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Printed Cards: Price per 100</label>
                                                                                                            <div className="relative group">
                                                                                                                     <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 font-bold group-focus-within:text-rose-500 transition-colors">₹</span>
                                                                                                                     <input
                                                                                                                              type="number" min="0"
                                                                                                                              value={formData.printedCardsDetails?.pricePer100 || ''}
                                                                                                                              onChange={(e) => setFormData({ ...formData, printedCardsDetails: { ...(formData.printedCardsDetails || {}), pricePer100: e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10)) } })}
                                                                                                                              className="w-full pl-9 pr-4 py-2 bg-white border border-rose-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none font-bold text-slate-800 shadow-sm"
                                                                                                                              placeholder="e.g. 5000"
                                                                                                                     />
                                                                                                            </div>
                                                                                                   </div>
                                                                                                   <div className="bg-white/60 p-4 rounded-xl border border-rose-100/50">
                                                                                                            <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Digital Invites: Starting Price</label>
                                                                                                            <div className="relative group">
                                                                                                                     <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 font-bold group-focus-within:text-rose-500 transition-colors">₹</span>
                                                                                                                     <input
                                                                                                                              type="number" min="0"
                                                                                                                              value={formData.digitalInvitesDetails?.startingPrice || ''}
                                                                                                                              onChange={(e) => setFormData({ ...formData, digitalInvitesDetails: { ...(formData.digitalInvitesDetails || {}), startingPrice: e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10)) } })}
                                                                                                                              className="w-full pl-9 pr-4 py-2 bg-white border border-rose-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none font-bold text-slate-800 shadow-sm"
                                                                                                                              placeholder="e.g. 1500"
                                                                                                                     />
                                                                                                            </div>
                                                                                                   </div>
                                                                                          </div>
                                                                                 </div>
                                                                        ) : formData.serviceCategory === 'Car & Vehicle Rent' ? (
                                                                                 <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-500">
                                                                                          {/* 1. Base / Starting Price */}
                                                                                          <div className="bg-white/60 p-4 rounded-xl border border-rose-100/50">
                                                                                                   <label className="block text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">1. Base/Starting Price (Show on Cards)</label>
                                                                                                   <div className="relative group">
                                                                                                            <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400 font-bold group-focus-within:text-rose-500 transition-colors">₹</span>
                                                                                                            <input
                                                                                                                     type="number" min="0"
                                                                                                                     value={formData.pricingStartingAt}
                                                                                                                     onChange={(e) => (e.target.value === '' ? setFormData({ ...formData, pricingStartingAt: '' }) : setFormData({ ...formData, pricingStartingAt: Math.max(0, Math.max(0, parseInt(e.target.value, 10))) }))}
                                                                                                                     className="w-full pl-9 pr-4 py-2.5 bg-white border border-rose-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none font-bold text-lg text-slate-800 shadow-sm"
                                                                                                                     placeholder="e.g. 5100"
                                                                                                            />
                                                                                                   </div>
                                                                                          </div>

                                                                                          {/* 2. Local Wedding Package */}
                                                                                          <div className="bg-emerald-50/50 p-4 rounded-xl border border-emerald-100">
                                                                                                   <h4 className="text-xs font-black text-emerald-700 uppercase tracking-widest mb-3 flex items-center gap-2">
                                                                                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                                                                                                            Local Wedding Package
                                                                                                   </h4>
                                                                                                   <div className="grid grid-cols-2 gap-3">
                                                                                                            <div className="col-span-2">
                                                                                                                     <div className="relative group">
                                                                                                                              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-emerald-400 font-bold group-focus-within:text-emerald-600 transition-colors">₹</span>
                                                                                                                              <input
                                                                                                                                       type="number" min="0"
                                                                                                                                       placeholder="Package Price (e.g. 7500)"
                                                                                                                                       value={formData.vehiclePricing?.localPackage?.price || ''}
                                                                                                                                       onChange={(e) => setFormData({
                                                                                                                                                ...formData,
                                                                                                                                                vehiclePricing: {
                                                                                                                                                         ...formData.vehiclePricing,
                                                                                                                                                         localPackage: { ...formData.vehiclePricing?.localPackage, price: e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10)) }
                                                                                                                                                }
                                                                                                                                       })}
                                                                                                                                       className="w-full pl-9 pr-4 py-2.5 bg-white border border-emerald-200 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-emerald-900 shadow-sm"
                                                                                                                              />
                                                                                                                     </div>
                                                                                                            </div>
                                                                                                            <div className="col-span-2 grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
                                                                                                                     <div className="col-span-1">
                                                                                                                              <label className="block text-[10px] font-black text-emerald-600 uppercase mb-1 ml-1">Hours Duty</label>
                                                                                                                              <input
                                                                                                                                       type="number" min="0"
                                                                                                                                       placeholder="12"
                                                                                                                                       value={formData.vehiclePricing?.localPackage?.hoursIncluded}
                                                                                                                                       onChange={(e) => setFormData({
                                                                                                                                                ...formData,
                                                                                                                                                vehiclePricing: {
                                                                                                                                                         ...formData.vehiclePricing,
                                                                                                                                                         localPackage: { ...formData.vehiclePricing?.localPackage, hoursIncluded: e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10)) }
                                                                                                                                                }
                                                                                                                                       })}
                                                                                                                                       className="w-full px-3 py-2.5 bg-white border border-emerald-200 rounded-lg text-sm text-center focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-slate-700"
                                                                                                                              />
                                                                                                                     </div>
                                                                                                                     <div className="col-span-1">
                                                                                                                              <label className="block text-[10px] font-black text-emerald-600 uppercase mb-1 ml-1">KM Limit</label>
                                                                                                                              <input
                                                                                                                                       type="number" min="0"
                                                                                                                                       placeholder="50"
                                                                                                                                       value={formData.vehiclePricing?.localPackage?.kmIncluded}
                                                                                                                                       onChange={(e) => setFormData({
                                                                                                                                                ...formData,
                                                                                                                                                vehiclePricing: {
                                                                                                                                                         ...formData.vehiclePricing,
                                                                                                                                                         localPackage: { ...formData.vehiclePricing?.localPackage, kmIncluded: e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10)) }
                                                                                                                                                }
                                                                                                                                       })}
                                                                                                                                       className="w-full px-3 py-2.5 bg-white border border-emerald-200 rounded-lg text-sm text-center focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-slate-700"
                                                                                                                              />
                                                                                                                     </div>
                                                                                                                     <div className="col-span-1">
                                                                                                                              <label className="block text-[10px] font-black text-emerald-600 uppercase mb-1 ml-1">Extra KM (₹)</label>
                                                                                                                              <input
                                                                                                                                       type="number" min="0"
                                                                                                                                       placeholder="18"
                                                                                                                                       value={formData.vehiclePricing?.localPackage?.extraKmRate}
                                                                                                                                       onChange={(e) => setFormData({
                                                                                                                                                ...formData,
                                                                                                                                                vehiclePricing: {
                                                                                                                                                         ...formData.vehiclePricing,
                                                                                                                                                         localPackage: { ...formData.vehiclePricing?.localPackage, extraKmRate: e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10)) }
                                                                                                                                                }
                                                                                                                                       })}
                                                                                                                                       className="w-full px-3 py-2.5 bg-white border border-emerald-200 rounded-lg text-sm text-center focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-emerald-700"
                                                                                                                              />
                                                                                                                     </div>
                                                                                                                     <div className="col-span-1">
                                                                                                                              <label className="block text-[10px] font-black text-emerald-600 uppercase mb-1 ml-1">Extra Hour (₹)</label>
                                                                                                                              <input
                                                                                                                                       type="number" min="0"
                                                                                                                                       placeholder="300"
                                                                                                                                       value={formData.vehiclePricing?.localPackage?.extraHourRate}
                                                                                                                                       onChange={(e) => setFormData({
                                                                                                                                                ...formData,
                                                                                                                                                vehiclePricing: {
                                                                                                                                                         ...formData.vehiclePricing,
                                                                                                                                                         localPackage: { ...formData.vehiclePricing?.localPackage, extraHourRate: e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10)) }
                                                                                                                                                }
                                                                                                                                       })}
                                                                                                                                       className="w-full px-3 py-2.5 bg-white border border-emerald-200 rounded-lg text-sm text-center focus:ring-2 focus:ring-emerald-500 outline-none font-bold text-emerald-700"
                                                                                                                              />
                                                                                                                     </div>
                                                                                                            </div>
                                                                                                   </div>
                                                                                          </div>

                                                                                          {/* 3. Outstation Duty */}
                                                                                          <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                                                                                                   <h4 className="text-xs font-black text-blue-700 uppercase tracking-widest mb-3 flex items-center gap-2">
                                                                                                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                                                                                                            Outstation Duty
                                                                                                   </h4>
                                                                                                   <div className="grid grid-cols-2 gap-3">
                                                                                                            <div>
                                                                                                                     <label className="block text-[9px] font-bold text-blue-600 uppercase mb-1 ml-1">Rate / KM (₹)</label>
                                                                                                                     <input
                                                                                                                              type="number" min="0"
                                                                                                                              placeholder="15"
                                                                                                                              value={formData.vehiclePricing?.outstation?.perKmRate || ''}
                                                                                                                              onChange={(e) => setFormData({
                                                                                                                                       ...formData,
                                                                                                                                       vehiclePricing: {
                                                                                                                                                ...formData.vehiclePricing,
                                                                                                                                                outstation: { ...formData.vehiclePricing?.outstation, perKmRate: e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10)) }
                                                                                                                                       }
                                                                                                                              })}
                                                                                                                              className="w-full px-3 py-2 bg-white border border-blue-200 rounded-lg font-bold text-blue-900 shadow-sm"
                                                                                                                     />
                                                                                                            </div>
                                                                                                            <div>
                                                                                                                     <label className="block text-[9px] font-bold text-blue-600 uppercase mb-1 ml-1">Min KM / Day</label>
                                                                                                                     <input
                                                                                                                              type="number" min="0"
                                                                                                                              placeholder="250"
                                                                                                                              value={formData.vehiclePricing?.outstation?.minKmPerDay}
                                                                                                                              onChange={(e) => setFormData({
                                                                                                                                       ...formData,
                                                                                                                                       vehiclePricing: {
                                                                                                                                                ...formData.vehiclePricing,
                                                                                                                                                outstation: { ...formData.vehiclePricing?.outstation, minKmPerDay: e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10)) }
                                                                                                                                       }
                                                                                                                              })}
                                                                                                                              className="w-full px-3 py-2 bg-white border border-blue-100 rounded-lg text-sm text-center"
                                                                                                                     />
                                                                                                            </div>
                                                                                                   </div>
                                                                                          </div>

                                                                                          {/* 4. Extra Charges (Toggles) */}
                                                                                          <div className="bg-slate-100/50 p-4 rounded-xl border border-slate-200">
                                                                                                   <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3">Include / Exclude Extras</h4>
                                                                                                   <div className="space-y-3">
                                                                                                            <label className="flex items-center justify-between cursor-pointer group">
                                                                                                                     <span className="text-sm font-medium text-slate-700">Toll & Parking Extra?</span>
                                                                                                                     <div className="relative">
                                                                                                                              <input
                                                                                                                                       type="checkbox"
                                                                                                                                       className="sr-only peer"
                                                                                                                                       checked={formData.vehiclePricing?.extras?.tollAndParkingExtra !== false}
                                                                                                                                       onChange={(e) => setFormData({
                                                                                                                                                ...formData,
                                                                                                                                                vehiclePricing: {
                                                                                                                                                         ...formData.vehiclePricing,
                                                                                                                                                         extras: { ...formData.vehiclePricing?.extras, tollAndParkingExtra: e.target.checked }
                                                                                                                                                }
                                                                                                                                       })}
                                                                                                                              />
                                                                                                                              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-slate-800"></div>
                                                                                                                     </div>
                                                                                                            </label>
                                                                                                            <label className="flex items-center justify-between cursor-pointer group">
                                                                                                                     <span className="text-sm font-medium text-slate-700">Driver Night Halt Extra?</span>
                                                                                                                     <div className="relative">
                                                                                                                              <input
                                                                                                                                       type="checkbox"
                                                                                                                                       className="sr-only peer"
                                                                                                                                       checked={formData.vehiclePricing?.extras?.driverNightChargeExtra !== false}
                                                                                                                                       onChange={(e) => setFormData({
                                                                                                                                                ...formData,
                                                                                                                                                vehiclePricing: {
                                                                                                                                                         ...formData.vehiclePricing,
                                                                                                                                                         extras: { ...formData.vehiclePricing?.extras, driverNightChargeExtra: e.target.checked }
                                                                                                                                                }
                                                                                                                                       })}
                                                                                                                              />
                                                                                                                              <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-slate-800"></div>
                                                                                                                     </div>
                                                                                                            </label>
                                                                                                   </div>

                                                                                                   {/* Dynamic Note */}
                                                                                                   <div className="mt-4 p-3 bg-slate-800 rounded-lg border border-slate-700 animate-in fade-in duration-300">
                                                                                                            <div className="flex gap-2">
                                                                                                                     <div className="w-4 h-4 rounded-full bg-amber-500 flex items-center justify-center text-[10px] font-black text-slate-900 mt-1 shrink-0">!</div>
                                                                                                                     <p className="text-[11px] font-bold text-slate-300 leading-relaxed italic">
                                                                                                                              {formData.vehiclePricing?.extras?.tollAndParkingExtra !== false && formData.vehiclePricing?.extras?.driverNightChargeExtra !== false
                                                                                                                                       ? "Fuel (Diesel), Toll Tax, Parking and Driver Night Allowance are extra and payable directly to the driver."
                                                                                                                                       : formData.vehiclePricing?.extras?.tollAndParkingExtra !== false
                                                                                                                                                ? "Fuel (Diesel), Toll Tax and Parking charges are extra and payable by the customer."
                                                                                                                                                : formData.vehiclePricing?.extras?.driverNightChargeExtra !== false
                                                                                                                                                         ? "Fuel (Diesel) and Driver Night Allowance are extra and payable by the customer."
                                                                                                                                                         : "Fuel (Diesel) cost will be borne by the customer. No additional charges for toll, parking or driver night halt."
                                                                                                                              }
                                                                                                                     </p>
                                                                                                            </div>
                                                                                                   </div>
                                                                                          </div>
                                                                                 </div>
                                                                        ) : formData.pricingType === 'Per Plate' ? (
                                                                                 <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                                                                          <div className="relative group">
                                                                                                   <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 px-1 flex items-center gap-1">
                                                                                                            <span className="w-2 h-2 rounded-full bg-green-500"></span> Veg Plate
                                                                                                   </label>
                                                                                                   <span className="absolute bottom-4 left-4 flex items-center text-slate-400 font-bold group-focus-within:text-green-600 transition-colors">₹</span>
                                                                                                   <input
                                                                                                            type="number"
                                                                                                            min="0"
                                                                                                            value={formData.vegPlatePrice || ''}
                                                                                                            onChange={(e) => setFormData({ ...formData, vegPlatePrice: e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10)) })}
                                                                                                            className="w-full pl-9 pr-4 py-3 bg-white border border-green-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none font-bold text-xl text-slate-800 shadow-sm"
                                                                                                            placeholder="0"
                                                                                                   />
                                                                                          </div>
                                                                                          <div className="relative group">
                                                                                                   <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 px-1 flex items-center gap-1">
                                                                                                            <span className="w-2 h-2 rounded-full bg-red-600"></span> Non-Veg
                                                                                                   </label>
                                                                                                   <span className="absolute bottom-4 left-4 flex items-center text-slate-400 font-bold group-focus-within:text-red-700 transition-colors">₹</span>
                                                                                                   <input
                                                                                                            type="number"
                                                                                                            min="0"
                                                                                                            value={formData.nonVegPlatePrice || ''}
                                                                                                            onChange={(e) => setFormData({ ...formData, nonVegPlatePrice: e.target.value === '' ? '' : Math.max(0, parseInt(e.target.value, 10)) })}
                                                                                                            className="w-full pl-9 pr-4 py-3 bg-white border border-red-200 rounded-xl focus:ring-2 focus:ring-red-500 outline-none font-bold text-xl text-slate-800 shadow-sm"
                                                                                                            placeholder="0"
                                                                                                   />
                                                                                          </div>
                                                                                 </div>
                                                                        ) : (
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
                                                                        )}
                                                                        <p className={`text-xs mt-3 font-medium flex items-center gap-1 ${formData.serviceCategory === 'Car & Vehicle Rent' ? 'text-amber-600' : 'text-rose-600'}`}>
                                                                                 {formData.serviceCategory === 'Car & Vehicle Rent' ? (
                                                                                          <><span>💡</span> Note: Transparency in pricing helps you get more bookings & avoids disputes.</>
                                                                                 ) : formData.serviceCategory === 'Marriage Hall / Lawn' ? (
                                                                                          <>
                                                                                                   <span>✨</span>
                                                                                                   {formData.pricingType === 'Venue Rent Only' && "Clarified as: Space / Venue Rent Only."}
                                                                                                   {formData.pricingType === 'Per Plate' && "Clarified as: Per Plate Catering Charge."}
                                                                                                   {formData.pricingType === 'Complete Package' && "Clarified as: Full Wedding Package."}
                                                                                                   {(!formData.pricingType || formData.pricingType === 'Fixed') && "Clarified as: Fixed Starting Price."}
                                                                                          </>
                                                                                 ) : (
                                                                                          <><span>💡</span> Customers prefer vendors with clear starting prices.</>
                                                                                 )}
                                                                        </p>
                                                               </div>
                                                      )}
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
                                                                                                   <img
                                                                                                            src={imgUrl}
                                                                                                            alt={`Gallery ${idx + 1}`}
                                                                                                            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                                                                                            onError={(e) => {
                                                                                                                     e.currentTarget.onerror = null;
                                                                                                                     e.currentTarget.src = '/vendor-placeholder.svg';
                                                                                                            }}
                                                                                                   />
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
