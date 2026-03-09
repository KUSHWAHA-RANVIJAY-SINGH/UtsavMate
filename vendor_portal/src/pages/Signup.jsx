
import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Lock, Phone, Building2, MapPin, ArrowRight, ArrowLeft, Heart, Star } from 'lucide-react';

const Signup = () => {
         const navigate = useNavigate();
         const location = useLocation();
         const [currentStep, setCurrentStep] = useState(1);
         const [formData, setFormData] = useState({
                  ownerName: location.state?.ownerName || '',
                  email: location.state?.email || '',
                  password: '',
                  whatsapp: '',
                  businessName: '',
                  category: '',
                  block: '',
                  address: '',
                  price: '',
                  pricingType: 'Fixed',
                  vegPlatePrice: '',
                  nonVegPlatePrice: '',
                  primaryVehicleName: '',
                  vehicleType: 'Others',
                  turnaroundTime: '',
                  cardTypesOffered: 'Both'
         });

         const categories = [
                  'Marriage Hall / Lawn', 'Car & Vehicle Rent', 'Decoration',
                  'Catering', 'Photography & Video', 'Band / DJ / Orchestra',
                  'Makeup Artist', 'Pandit & Ritual Services', 'Wedding Cards & Printing',
                  'Mehendi Artist', 'Gol-Gappa / Chaat Counter', 'Ice-Cream / Sweets Stall'
         ];

         const blocks = [
                  'Ara Sadar', 'Agiaon', 'Barhara', 'Bihiya', 'Charpokhari',
                  'Garhani', 'Jagdishpur', 'Koilwar', 'Piro', 'Sahar',
                  'Sandesh', 'Shahpur', 'Tarari', 'Udwantnagar'
         ];

         const handleChange = (e) => {
                  setFormData({ ...formData, [e.target.name]: e.target.value });
         };

         const handleNext = (e) => {
                  e.preventDefault();
                  if (!formData.ownerName || !formData.email || !formData.password || !formData.whatsapp) {
                           toast.error("Please fill in all required fields.");
                           return;
                  }
                  setCurrentStep(2);
         };

         const handleBack = () => setCurrentStep(1);

         const { signup } = useAuth();

         const handleSubmit = async (e) => {
                  e.preventDefault();
                  if (!formData.businessName || !formData.category || !formData.block) {
                           toast.error("Please fill in all required fields.");
                           return;
                  }
                  try {
                           await signup(formData);
                           toast.success("Registration Successful!");
                           navigate('/vendor/dashboard');
                  } catch (error) {
                           console.error("Signup failed:", error);
                           toast.error(error.message || "Failed to register. Please try again.");
                  }
         };

         return (
                  <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-blue-50 flex items-center justify-center p-4 relative overflow-hidden">
                           {/* Background Decorations */}
                           <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                                    <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                                    <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
                                    <div className="absolute bottom-[-10%] left-[20%] w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
                           </div>

                           <div className="glass max-w-4xl w-full rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row relative z-10">

                                    {/* Left Side - Hero / Info */}
                                    <div className="md:w-5/12 bg-slate-900 text-white p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
                                             <div className="absolute inset-0 bg-gradient-to-br from-slate-900 to-slate-800 z-0"></div>
                                             <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000')] bg-cover bg-center opacity-10 blend-overlay z-0"></div>

                                             <div className="relative z-10">
                                                      <div className="flex items-center space-x-2 mb-6">
                                                               <img src="/logo.png" alt="UtsavMate" className="h-12 w-auto bg-white/90 rounded-lg p-1" />
                                                      </div>
                                                      <h2 className="text-3xl font-bold leading-tight mb-4">
                                                               Grow Your Wedding Business
                                                      </h2>
                                                      <p className="text-slate-300">
                                                               Join thousands of vendors connecting with couples every day. Manage leads, showcase your work, and get booked.
                                                      </p>
                                             </div>

                                             <div className="relative z-10 mt-8 space-y-4">
                                                      <div className="flex items-center space-x-3 text-slate-300">
                                                               <div className="bg-white/10 p-2 rounded-lg">
                                                                        <Star className="text-yellow-400" size={18} />
                                                               </div>
                                                               <span className="text-sm">Verified Vendor Badge</span>
                                                      </div>
                                                      <div className="flex items-center space-x-3 text-slate-300">
                                                               <div className="bg-white/10 p-2 rounded-lg">
                                                                        <User className="text-blue-400" size={18} />
                                                               </div>
                                                               <span className="text-sm">Personal Dashboard</span>
                                                      </div>
                                             </div>
                                    </div>

                                    {/* Right Side - Form */}
                                    <div className="md:w-7/12 p-8 md:p-12 bg-white/50">
                                             <div className="mb-8">
                                                      <h1 className="text-2xl font-bold text-slate-800">
                                                               {currentStep === 1 ? 'Create Account' : 'Business Profile'}
                                                      </h1>
                                                      <p className="text-slate-500 text-sm mt-1">
                                                               {currentStep === 1 ? 'Start your journey with us' : 'Tell us about your services'}
                                                      </p>

                                                      {/* Progress Steps */}
                                                      <div className="flex items-center mt-6 space-x-2">
                                                               <div className={`h-2 flex-1 rounded-full transition-all duration-300 ${currentStep >= 1 ? 'bg-rose-500' : 'bg-slate-200'}`}></div>
                                                               <div className={`h-2 flex-1 rounded-full transition-all duration-300 ${currentStep >= 2 ? 'bg-rose-500' : 'bg-slate-200'}`}></div>
                                                      </div>
                                             </div>

                                             <form onSubmit={currentStep === 1 ? handleNext : handleSubmit} className="space-y-5">
                                                      {currentStep === 1 && (
                                                               <div className="space-y-4">
                                                                        <div>
                                                                                 <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
                                                                                 <div className="relative">
                                                                                          <User className="absolute left-3 top-3 text-slate-400 h-5 w-5" />
                                                                                          <input
                                                                                                   type="text"
                                                                                                   name="ownerName"
                                                                                                   required
                                                                                                   className="input-primary pl-10"
                                                                                                   placeholder="e.g. Rahul Sharma"
                                                                                                   value={formData.ownerName}
                                                                                                   onChange={handleChange}
                                                                                          />
                                                                                 </div>
                                                                        </div>
                                                                        <div>
                                                                                 <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
                                                                                 <div className="relative">
                                                                                          <Mail className="absolute left-3 top-3 text-slate-400 h-5 w-5" />
                                                                                          <input
                                                                                                   type="email"
                                                                                                   name="email"
                                                                                                   required
                                                                                                   className="input-primary pl-10"
                                                                                                   placeholder="name@example.com"
                                                                                                   value={formData.email}
                                                                                                   onChange={handleChange}
                                                                                          />
                                                                                 </div>
                                                                        </div>
                                                                        <div>
                                                                                 <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                                                                                 <div className="relative">
                                                                                          <Lock className="absolute left-3 top-3 text-slate-400 h-5 w-5" />
                                                                                          <input
                                                                                                   type="password"
                                                                                                   name="password"
                                                                                                   required
                                                                                                   className="input-primary pl-10"
                                                                                                   placeholder="••••••••"
                                                                                                   value={formData.password}
                                                                                                   onChange={handleChange}
                                                                                          />
                                                                                 </div>
                                                                        </div>
                                                                        <div>
                                                                                 <label className="block text-sm font-medium text-slate-700 mb-1.5">WhatsApp Number</label>
                                                                                 <div className="relative">
                                                                                          <Phone className="absolute left-3 top-3 text-slate-400 h-5 w-5" />
                                                                                          <input
                                                                                                   type="tel"
                                                                                                   name="whatsapp"
                                                                                                   required
                                                                                                   className="input-primary pl-10"
                                                                                                   placeholder="+91 98765 43210"
                                                                                                   value={formData.whatsapp}
                                                                                                   onChange={handleChange}
                                                                                          />
                                                                                 </div>
                                                                        </div>
                                                                        <button
                                                                                 type="submit"
                                                                                 className="w-full bg-slate-900 text-white py-3 rounded-lg hover:bg-slate-800 transition-all duration-200 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                                                                        >
                                                                                 <span>Continue</span>
                                                                                 <ArrowRight size={18} />
                                                                        </button>
                                                               </div>
                                                      )}

                                                      {currentStep === 2 && (
                                                               <div className="space-y-4">
                                                                        <div>
                                                                                 <label className="block text-sm font-medium text-slate-700 mb-1.5">Business Name</label>
                                                                                 <div className="relative">
                                                                                          <Building2 className="absolute left-3 top-3 text-slate-400 h-5 w-5" />
                                                                                          <input
                                                                                                   type="text"
                                                                                                   name="businessName"
                                                                                                   required
                                                                                                   className="input-primary pl-10"
                                                                                                   placeholder="e.g. Sharma Tent House"
                                                                                                   value={formData.businessName}
                                                                                                   onChange={handleChange}
                                                                                          />
                                                                                 </div>
                                                                        </div>

                                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                                                 <div>
                                                                                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Category</label>
                                                                                          <select
                                                                                                   name="category"
                                                                                                   required
                                                                                                   className="input-primary"
                                                                                                   value={formData.category}
                                                                                                   onChange={handleChange}
                                                                                          >
                                                                                                   <option value="">Select Category</option>
                                                                                                   {categories.map((cat) => (
                                                                                                            <option key={cat} value={cat}>{cat}</option>
                                                                                                   ))}
                                                                                          </select>
                                                                                 </div>
                                                                                 <div>
                                                                                          <label className="block text-sm font-medium text-slate-700 mb-1.5">Block</label>
                                                                                          <select
                                                                                                   name="block"
                                                                                                   required
                                                                                                   className="input-primary"
                                                                                                   value={formData.block}
                                                                                                   onChange={handleChange}
                                                                                          >
                                                                                                   <option value="">Select Block</option>
                                                                                                   {blocks.map((block) => (
                                                                                                            <option key={block} value={block}>{block}</option>
                                                                                                   ))}
                                                                                          </select>
                                                                                 </div>
                                                                        </div>

                                                                        {formData.category === 'Car & Vehicle Rent' && (
                                                                                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                                                                          <div>
                                                                                                   <label className="block text-sm font-medium text-slate-700 mb-1.5">Primary Vehicle Name</label>
                                                                                                   <input
                                                                                                            type="text"
                                                                                                            name="primaryVehicleName"
                                                                                                            required
                                                                                                            className="input-primary"
                                                                                                            placeholder="e.g. Scorpio S11"
                                                                                                            value={formData.primaryVehicleName}
                                                                                                            onChange={handleChange}
                                                                                                   />
                                                                                          </div>
                                                                                          <div>
                                                                                                   <label className="block text-sm font-medium text-slate-700 mb-1.5">Vehicle Type</label>
                                                                                                   <select
                                                                                                            name="vehicleType"
                                                                                                            required
                                                                                                            className="input-primary"
                                                                                                            value={formData.vehicleType}
                                                                                                            onChange={handleChange}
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

                                                                        {formData.category === 'Wedding Cards & Printing' && (
                                                                                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                                                                          <div>
                                                                                                   <label className="block text-sm font-medium text-slate-700 mb-1.5">Card Types Offered</label>
                                                                                                   <select
                                                                                                            name="cardTypesOffered"
                                                                                                            required
                                                                                                            className="input-primary"
                                                                                                            value={formData.cardTypesOffered}
                                                                                                            onChange={handleChange}
                                                                                                   >
                                                                                                            <option value="Printed">Printed Only</option>
                                                                                                            <option value="Digital">Digital Only</option>
                                                                                                            <option value="Both">Both Printed & Digital</option>
                                                                                                   </select>
                                                                                          </div>
                                                                                          <div>
                                                                                                   <label className="block text-sm font-medium text-slate-700 mb-1.5">Turnaround Time</label>
                                                                                                   <input
                                                                                                            type="text"
                                                                                                            name="turnaroundTime"
                                                                                                            required
                                                                                                            className="input-primary"
                                                                                                            placeholder="e.g. 3-5 Business Days"
                                                                                                            value={formData.turnaroundTime}
                                                                                                            onChange={handleChange}
                                                                                                   />
                                                                                          </div>
                                                                                 </div>
                                                                        )}

                                                                        {/* Price Section Revamped */}
                                                                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                                                                                 <div className="flex justify-between items-center mb-2">
                                                                                          <label className="text-sm font-semibold text-slate-700">Starting Price (₹)</label>
                                                                                          {formData.category === 'Marriage Hall / Lawn' && (
                                                                                                   <select
                                                                                                            name="pricingType"
                                                                                                            className="text-xs border-none bg-rose-100 text-rose-700 rounded-full px-2 py-1 focus:ring-0 cursor-pointer font-bold"
                                                                                                            value={formData.pricingType}
                                                                                                            onChange={handleChange}
                                                                                                   >
                                                                                                            <option value="Venue Rent Only">Venue Rent Only</option>
                                                                                                            <option value="Per Plate">Per Plate</option>
                                                                                                            <option value="Complete Package">Complete Package</option>
                                                                                                   </select>
                                                                                          )}
                                                                                 </div>
                                                                                 {formData.pricingType === 'Per Plate' ? (
                                                                                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-in fade-in slide-in-from-top-2 duration-300">
                                                                                                   <div>
                                                                                                            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                                                                                                                     <span className="w-2 h-2 rounded-full bg-green-500"></span> Veg (₹)
                                                                                                            </label>
                                                                                                            <input
                                                                                                                     type="number"
                                                                                                                     name="vegPlatePrice"
                                                                                                                     required
                                                                                                                     min="0"
                                                                                                                     className="block w-full px-3 py-2 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-lg font-medium text-slate-900"
                                                                                                                     placeholder="500"
                                                                                                                     value={formData.vegPlatePrice || ''}
                                                                                                                     onChange={handleChange}
                                                                                                            />
                                                                                                   </div>
                                                                                                   <div>
                                                                                                            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                                                                                                                     <span className="w-2 h-2 rounded-full bg-red-600"></span> Non-Veg (₹)
                                                                                                            </label>
                                                                                                            <input
                                                                                                                     type="number"
                                                                                                                     name="nonVegPlatePrice"
                                                                                                                     required
                                                                                                                     min="0"
                                                                                                                     className="block w-full px-3 py-2 border border-red-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 text-lg font-medium text-slate-900"
                                                                                                                     placeholder="800"
                                                                                                                     value={formData.nonVegPlatePrice || ''}
                                                                                                                     onChange={handleChange}
                                                                                                            />
                                                                                                   </div>
                                                                                          </div>
                                                                                 ) : (
                                                                                          <div className="relative">
                                                                                                   <span className="absolute left-3 top-2.5 text-slate-500 font-medium">₹</span>
                                                                                                   <input
                                                                                                            type="number"
                                                                                                            name="price"
                                                                                                            required
                                                                                                            min="0"
                                                                                                            className="block w-full pl-8 pr-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 text-lg font-medium text-slate-900"
                                                                                                            placeholder="5000"
                                                                                                            value={formData.price || ''}
                                                                                                            onChange={handleChange}
                                                                                                   />
                                                                                          </div>
                                                                                 )}
                                                                                 {formData.category === 'Marriage Hall / Lawn' && (
                                                                                          <p className="text-[10px] text-slate-500 mt-2 italic px-1">
                                                                                                   {formData.pricingType === 'Venue Rent Only' && "*(Only venue booking, catering extra)"}
                                                                                                   {formData.pricingType === 'Per Plate' && "*(Price per person, including food)"}
                                                                                                   {formData.pricingType === 'Complete Package' && "*(Includes venue, food & basic decor)"}
                                                                                          </p>
                                                                                 )}
                                                                        </div>

                                                                        <div>
                                                                                 <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Address</label>
                                                                                 <textarea
                                                                                          name="address"
                                                                                          rows="2"
                                                                                          className="input-primary resize-none"
                                                                                          placeholder="Shop No, Street, Village/City..."
                                                                                          value={formData.address}
                                                                                          onChange={handleChange}
                                                                                 />
                                                                        </div>

                                                                        <div className="flex space-x-3 pt-2">
                                                                                 <button
                                                                                          type="button"
                                                                                          onClick={handleBack}
                                                                                          className="flex-1 bg-white border border-slate-300 text-slate-700 py-3 rounded-lg hover:bg-slate-50 transition-colors font-medium flex items-center justify-center"
                                                                                 >
                                                                                          Back
                                                                                 </button>
                                                                                 <button
                                                                                          type="submit"
                                                                                          className="flex-1 bg-rose-600 text-white py-3 rounded-lg hover:bg-rose-700 transition-colors font-medium shadow-lg hover:shadow-rose-500/30"
                                                                                 >
                                                                                          Create Account
                                                                                 </button>
                                                                        </div>
                                                               </div>
                                                      )}
                                             </form>

                                             <div className="mt-8 text-center">
                                                      <p className="text-sm text-slate-500">
                                                               Already have an account?{' '}
                                                               <Link to="/login" className="text-rose-600 hover:text-rose-700 font-semibold">
                                                                        Log in
                                                               </Link>
                                                      </p>
                                             </div>
                                    </div>
                           </div>
                  </div>
         );
};

export default Signup;
