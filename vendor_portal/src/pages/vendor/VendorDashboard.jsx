import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authFetch } from '../../utils/api';
import { useNavigate } from 'react-router-dom';
import {
        LayoutDashboard, User, CreditCard, LogOut, Menu, Bell, PieChart, Lock
} from 'lucide-react';

// Import newly created tab components
import OverviewTab from './components/OverviewTab';
import ProfileTab from './components/ProfileTab';
import LeadsTab from './components/LeadsTab';
import SubscriptionTab from './components/SubscriptionTab';
import SecurityTab from './components/SecurityTab';

const VendorDashboard = () => {
        const { logout, user, setUser, API_BASE } = useAuth();
        const navigate = useNavigate();
        const [sidebarOpen, setSidebarOpen] = useState(false);
        const [activeTab, setActiveTab] = useState('overview'); // Default to overview

        // --- Profile State & Handlers ---
        const [formData, setFormData] = useState({
                businessName: user?.businessName || '',
                description: user?.description || '',
                pricingStartingAt: user?.pricingStartingAt || 0,
                pricingType: user?.pricingType || 'Fixed',
                vegPlatePrice: user?.vegPlatePrice || 0,
                nonVegPlatePrice: user?.nonVegPlatePrice || 0,
                portfolioImages: user?.portfolioImages || [],
                portfolioImageAssets: user?.portfolioImageAssets || [],
                servicesProvided: user?.servicesProvided || [],
                serviceCategory: user?.serviceCategory || '',
                block: user?.block || user?.location?.block || '',
                primaryVehicleName: user?.primaryVehicleName || '',
                vehicleType: user?.vehicleType || 'Others',
                vehicleDetails: user?.vehicleDetails || {
                        seater: 4,
                        isAc: true,
                        decorationIncluded: "Customer's Choice"
                },
                hallDetails: user?.hallDetails || {
                        capacity: 500,
                        rooms: '',
                        hasParking: false,
                        foodPolicy: "In-house Only"
                },
                vehiclePricing: user?.vehiclePricing || {
                        localPackage: { price: 0, hoursIncluded: 12, kmIncluded: 50, extraKmRate: 0, extraHourRate: 0 },
                        outstation: { perKmRate: 0, minKmPerDay: 250 },
                        extras: { tollAndParkingExtra: true, driverNightChargeExtra: true }
                }
        });
        const [newService, setNewService] = useState('');
        const [isUploading, setIsUploading] = useState(false);
        const [isSaving, setIsSaving] = useState(false);
        const [isGeneratingBio, setIsGeneratingBio] = useState(false);

        useEffect(() => {
                if (user) {
                        setFormData({
                                businessName: user.businessName || '',
                                description: user.description || '',
                                pricingStartingAt: user.pricingStartingAt || 0,
                                pricingType: user.pricingType || 'Fixed',
                                vegPlatePrice: user.vegPlatePrice || 0,
                                nonVegPlatePrice: user.nonVegPlatePrice || 0,
                                portfolioImages: user.portfolioImages || [],
                                portfolioImageAssets: user.portfolioImageAssets || [],
                                servicesProvided: user.servicesProvided || [],
                                serviceCategory: user.serviceCategory || '',
                                block: user.block || user.location?.block || '',
                                primaryVehicleName: user.primaryVehicleName || '',
                                vehicleType: user.vehicleType || 'Others',
                                vehicleDetails: user.vehicleDetails || {
                                        seater: 4,
                                        isAc: true,
                                        decorationIncluded: "Customer's Choice"
                                },
                                hallDetails: user.hallDetails || {
                                        capacity: 500,
                                        rooms: '',
                                        hasParking: false,
                                        foodPolicy: "In-house Only"
                                },
                                vehiclePricing: user.vehiclePricing || {
                                        localPackage: { price: 0, hoursIncluded: 12, kmIncluded: 50, extraKmRate: 0, extraHourRate: 0 },
                                        outstation: { perKmRate: 0, minKmPerDay: 250 },
                                        extras: { tollAndParkingExtra: true, driverNightChargeExtra: true }
                                }
                        });
                }
        }, [user]);

        useEffect(() => {
                const fetchFreshProfile = async () => {
                        if (!user || user._id === 'admin') return;
                        try {
                                const res = await authFetch(`${API_BASE}/api/vendors/${user._id}`);
                                if (res.ok) {
                                        const freshUser = await res.json();
                                        // Preserve token and role when refreshing vendor profile
                                        const updatedUser = { ...freshUser, token: user.token, role: freshUser.role || user.role || 'vendor' };
                                        setUser(updatedUser);
                                        localStorage.setItem('user', JSON.stringify(updatedUser));
                                }
                        } catch (err) {
                                console.error('Error fetching fresh profile', err);
                        }
                };
                fetchFreshProfile();
        }, [user?._id, API_BASE, setUser]);

        const handleFileUpload = async (event) => {
                const file = event.target.files[0];
                if (!file) return;

                const isPremium = user?.isPremium || false;
                if (!isPremium && (formData.portfolioImages?.length || 0) >= 5) {
                        alert('Free plan is limited to 5 images. Upgrade to Premium for unlimited uploads!');
                        return;
                }

                setIsUploading(true);
                const uploadData = new FormData();
                uploadData.append('file', file);

                try {
                        const response = await authFetch(`${API_BASE}/api/upload`, {
                                method: 'POST',
                                body: uploadData,
                        });

                        if (!response.ok) throw new Error('Upload failed');

                        const data = await response.json();
                        const imageUrl = data.secure_url || data.location;
                        if (imageUrl) {
                                setFormData(prev => ({
                                        ...prev,
                                        portfolioImages: [...prev.portfolioImages, imageUrl],
                                        portfolioImageAssets: [
                                                ...(prev.portfolioImageAssets || []),
                                                ...(data.public_id ? [{ url: imageUrl, publicId: data.public_id }] : []),
                                        ],
                                }));
                        }
                } catch (error) {
                        console.error('Error uploading file:', error);
                        alert('Failed to upload image. Please try again.');
                } finally {
                        setIsUploading(false);
                }
        };

        const handleRemoveImage = (indexToRemove) => {
                setFormData(prev => {
                        const removedUrl = prev.portfolioImages[indexToRemove];
                        return {
                                ...prev,
                                portfolioImages: prev.portfolioImages.filter((_, idx) => idx !== indexToRemove),
                                portfolioImageAssets: (prev.portfolioImageAssets || []).filter(asset => asset.url !== removedUrl),
                        };
                });
        };

        const handleSaveChanges = async () => {
                setIsSaving(true);
                try {
                        const response = await authFetch(`${API_BASE}/api/vendors/${user._id}`, {
                                method: 'PUT',
                                body: JSON.stringify(formData)
                        });

                        if (!response.ok) throw new Error('Failed to save profile');

                        const updatedProfile = await response.json();
                        const updatedUser = { ...updatedProfile, token: user.token, role: updatedProfile.role || user.role || 'vendor' };
                        setUser(updatedUser);
                        localStorage.setItem('user', JSON.stringify(updatedUser));
                        alert('Profile saved successfully!');
                } catch (error) {
                        console.error('Error saving profile:', error);
                        alert('Error saving profile changes.');
                } finally {
                        setIsSaving(false);
                }
        };

        const handleGenerateBio = async () => {
                const { businessName, serviceCategory, block } = user || {};
                const nameToUse = formData.businessName || businessName;
                const catToUse = formData.serviceCategory || serviceCategory || 'Wedding Service';
                const locToUse = block || 'Bihar';

                if (!nameToUse) {
                        alert('Please enter a business name first.');
                        return;
                }

                setIsGeneratingBio(true);
                try {
                        const response = await authFetch(`${API_BASE}/api/ai/generate-bio`, {
                                method: 'POST',
                                body: JSON.stringify({ displayName: nameToUse, serviceCategory: catToUse, location: locToUse })
                        });

                        if (!response.ok) throw new Error('Failed to generate bio');

                        const data = await response.json();
                        setFormData(prev => ({ ...prev, description: data.bio }));
                } catch (error) {
                        console.error('Error generating bio:', error);
                        alert('Error generating bio. Please try again.');
                } finally {
                        setIsGeneratingBio(false);
                }
        };

        const handleAddService = (e) => {
                e.preventDefault();
                if (newService.trim() && !formData.servicesProvided.includes(newService.trim())) {
                        setFormData(prev => ({
                                ...prev,
                                servicesProvided: [...prev.servicesProvided, newService.trim()]
                        }));
                        setNewService('');
                }
        };

        const handleRemoveService = (indexToRemove) => {
                setFormData(prev => ({
                        ...prev,
                        servicesProvided: prev.servicesProvided.filter((_, idx) => idx !== indexToRemove)
                }));
        };

        // --- Leads State & Handlers ---
        const [leads, setLeads] = useState([]);
        const [isLoadingLeads, setIsLoadingLeads] = useState(false);

        useEffect(() => {
                if ((activeTab === 'leads' || activeTab === 'overview') && user?._id) {
                        fetchLeads();
                }
        }, [activeTab, user]);

        const fetchLeads = async () => {
                setIsLoadingLeads(true);
                try {
                        const response = await authFetch(`${API_BASE}/api/leads?vendorId=${user._id}`);
                        if (!response.ok) throw new Error('Failed to fetch leads');
                        const data = await response.json();
                        setLeads(data);
                } catch (error) {
                        console.error('Error fetching leads:', error);
                } finally {
                        setIsLoadingLeads(false);
                }
        };

        const updateLeadStatus = async (id, status) => {
                try {
                        const response = await authFetch(`${API_BASE}/api/leads/${id}/status`, {
                                method: 'PATCH',
                                body: JSON.stringify({ status })
                        });
                        if (!response.ok) throw new Error(`Failed to mark lead as ${status}`);
                        setLeads(leads.map(l => l._id === id ? { ...l, status } : l));
                } catch (error) {
                        console.error(`Error updating lead to ${status}:`, error);
                        alert('Failed to update lead status. Please try again.');
                }
        };

        const handleAcceptLead = (id) => updateLeadStatus(id, 'Accepted');
        const handleDeclineLead = (id) => updateLeadStatus(id, 'Declined');

        // --- Utility Handlers ---
        const handleLogout = () => {
                logout();
                navigate('/login');
        };

        // --- Sidebar UI Component ---
        const SidebarItem = ({ icon: Icon, label, id, badge }) => (
                <button
                        onClick={() => {
                                setActiveTab(id);
                                setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-200 group ${activeTab === id
                                ? 'bg-gradient-to-r from-rose-500/10 to-orange-500/10 text-rose-500 font-bold border-l-4 border-rose-500 shadow-sm'
                                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 border-l-4 border-transparent'
                                }`}
                >
                        <div className="flex items-center space-x-3">
                                <Icon size={20} className={`transition-colors ${activeTab === id ? 'text-rose-500' : 'group-hover:text-rose-400'}`} />
                                <span>{label}</span>
                        </div>
                        {badge > 0 && (
                                <span className="bg-rose-500 text-white text-xs px-2.5 py-0.5 rounded-full font-black shadow-sm shadow-rose-500/50">
                                        {badge}
                                </span>
                        )}
                </button>
        );

        return (
                <div className="flex h-screen bg-slate-100 font-sans selection:bg-rose-500 selection:text-white">
                        {/* Mobile Sidebar Overlay */}
                        {sidebarOpen && (
                                <div
                                        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-20 lg:hidden transition-opacity"
                                        onClick={() => setSidebarOpen(false)}
                                />
                        )}

                        {/* Sidebar */}
                        <aside
                                className={`fixed inset-y-0 left-0 z-30 w-72 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                                        } flex flex-col shadow-2xl lg:shadow-none lg:border-r lg:border-slate-800`}
                        >
                                <div className="p-8 pb-4">
                                        <div className="flex items-center space-x-2 mb-8">
                                                <img src="/logo.png" alt="UtsavMate" className="h-10 w-auto bg-white rounded-lg p-1 shadow-sm" />
                                        </div>

                                        <div className="bg-slate-800/50 rounded-2xl p-4 mb-2 flex items-center space-x-3 border border-slate-700/50 hover:bg-slate-800 transition-colors cursor-pointer group">
                                                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-rose-400 to-orange-400 flex items-center justify-center text-white font-black text-xl shadow-lg shadow-rose-500/20 group-hover:scale-105 transition-transform">
                                                        {(user?.businessName || user?.ownerName || 'V').charAt(0)}
                                                </div>
                                                <div className="overflow-hidden">
                                                        <h3 className="font-bold text-white truncate text-base">{user?.businessName || 'Business Name'}</h3>
                                                        <p className="text-xs text-slate-400 truncate font-medium">{user?.serviceCategory || 'Vendor Profile'}</p>
                                                </div>
                                        </div>
                                </div>

                                <nav className="flex-1 px-4 space-y-2 overflow-y-auto py-4 scrollbar-hide">
                                        <p className="px-4 text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Dashboard</p>
                                        <SidebarItem icon={PieChart} label="Overview" id="overview" />
                                        <SidebarItem icon={LayoutDashboard} label="Enquiries" id="leads" badge={Array.isArray(leads) ? leads.filter(l => l.status === 'Pending').length : 0} />

                                        <p className="px-4 text-[10px] font-black text-slate-500 uppercase tracking-widest mt-8 mb-4">Management</p>
                                        <SidebarItem icon={User} label="Profile & Store" id="profile" />
                                        <SidebarItem icon={Lock} label="Security" id="security" />
                                        <SidebarItem icon={CreditCard} label="Subscription" id="subscription" />
                                </nav>

                                <div className="p-6 border-t border-slate-800/50">
                                        <button
                                                onClick={handleLogout}
                                                className="w-full flex items-center justify-center space-x-2 px-4 py-3.5 text-slate-400 hover:bg-rose-500 hover:text-white rounded-xl transition-all font-bold shadow-sm"
                                        >
                                                <LogOut size={18} />
                                                <span>Sign Out</span>
                                        </button>
                                </div>
                        </aside>

                        {/* Main Content */}
                        <div className="flex-1 flex flex-col overflow-hidden relative">
                                {/* Top Header */}
                                <header className="bg-white/80 backdrop-blur-xl sticky top-0 z-10 border-b border-slate-200/60 h-20 flex items-center justify-between px-6 lg:px-10 shadow-sm">
                                        <div className="flex items-center">
                                                <button
                                                        onClick={() => setSidebarOpen(true)}
                                                        className="lg:hidden text-slate-500 hover:text-slate-900 mr-4 p-2 rounded-lg hover:bg-slate-100 transition-colors"
                                                >
                                                        <Menu size={24} />
                                                </button>
                                                <h2 className="text-2xl font-black text-slate-800 tracking-tight">
                                                        {activeTab === 'overview' && 'Overview'}
                                                        {activeTab === 'leads' && 'Customer Enquiries'}
                                                        {activeTab === 'profile' && 'Storefront Profile'}
                                                        {activeTab === 'security' && 'Security Settings'}
                                                        {activeTab === 'subscription' && 'Plan & Billing'}
                                                </h2>
                                        </div>

                                        <div className="flex items-center space-x-6">
                                                <button className="p-2 text-slate-400 hover:text-rose-500 transition-colors relative hover:bg-slate-50 rounded-full">
                                                        <Bell size={22} />
                                                        <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 rounded-full border border-white animate-pulse"></span>
                                                </button>
                                        </div>
                                </header>

                                {/* Dynamic Tab Content */}
                                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-10 mb-8">
                                        <div className="max-w-6xl mx-auto">
                                                {activeTab === 'overview' && <OverviewTab user={user} leads={leads} />}
                                                {activeTab === 'profile' && (
                                                        <ProfileTab
                                                                user={user}
                                                                formData={formData}
                                                                setFormData={setFormData}
                                                                newService={newService}
                                                                setNewService={setNewService}
                                                                isUploading={isUploading}
                                                                isSaving={isSaving}
                                                                isGeneratingBio={isGeneratingBio}
                                                                handleFileUpload={handleFileUpload}
                                                                handleRemoveImage={handleRemoveImage}
                                                                handleSaveChanges={handleSaveChanges}
                                                                handleGenerateBio={handleGenerateBio}
                                                                handleAddService={handleAddService}
                                                                handleRemoveService={handleRemoveService}
                                                        />
                                                )}
                                                {activeTab === 'leads' && (
                                                        <LeadsTab
                                                                leads={leads}
                                                                isLoadingLeads={isLoadingLeads}
                                                                handleAcceptLead={handleAcceptLead}
                                                                handleDeclineLead={handleDeclineLead}
                                                                updateLeadStatus={updateLeadStatus}
                                                        />
                                                )}
                                                {activeTab === 'security' && <SecurityTab />}
                                                {activeTab === 'subscription' && <SubscriptionTab user={user} />}
                                        </div>
                                </main>
                        </div>
                </div>
        );
};

export default VendorDashboard;
