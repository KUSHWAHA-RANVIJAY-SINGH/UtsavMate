import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import {
        LayoutDashboard, User, CreditCard, LogOut, Calendar, Phone,
        Check, X, Menu, Image as ImageIcon, TrendingUp, Users, Clock,
        ChevronRight, Bell, Search, Filter, Loader2, Trash2
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const VendorDashboard = () => {
        const { logout, user, setUser, API_BASE } = useAuth();
        const navigate = useNavigate();
        const [sidebarOpen, setSidebarOpen] = useState(false);
        const [activeTab, setActiveTab] = useState('profile');

        // Form State for Profile
        const [formData, setFormData] = useState({
                businessName: user?.businessName || '',
                description: user?.description || '',
                pricingStartingAt: user?.pricingStartingAt || 0,
                portfolioImages: user?.portfolioImages || [],
                servicesProvided: user?.servicesProvided || [],
                category: user?.category || '',
                block: user?.block || ''
        });
        const [newService, setNewService] = useState('');
        const [isUploading, setIsUploading] = useState(false);
        const [isSaving, setIsSaving] = useState(false);
        const [isGeneratingBio, setIsGeneratingBio] = useState(false);

        // Sync form state if user object updates
        useEffect(() => {
                if (user) {
                        setFormData({
                                businessName: user.businessName || '',
                                description: user.description || '',
                                pricingStartingAt: user.pricingStartingAt || 0,
                                portfolioImages: user.portfolioImages || [],
                                servicesProvided: user.servicesProvided || [],
                                category: user.category || '',
                                block: user.block || ''
                        });
                }
        }, [user]);

        // Fetch fresh data from backend on mount
        useEffect(() => {
                const fetchFreshProfile = async () => {
                        if (!user || user._id === 'admin') return;
                        try {
                                const res = await fetch(`${API_BASE}/api/vendors/${user._id}`);
                                if (res.ok) {
                                        const freshUser = await res.json();
                                        setUser(freshUser);
                                        localStorage.setItem('user', JSON.stringify(freshUser));
                                }
                        } catch (err) {
                                console.error('Error fetching fresh profile', err);
                        }
                };
                fetchFreshProfile();
        }, [user?._id, API_BASE, setUser]);


        // Handlers for Upload and Save
        const handleFileUpload = async (event) => {
                const file = event.target.files[0];
                if (!file) return;

                setIsUploading(true);
                const uploadData = new FormData();
                uploadData.append('file', file);

                try {
                        const response = await fetch(`${API_BASE}/api/upload`, {
                                method: 'POST',
                                body: uploadData,
                        });

                        if (!response.ok) throw new Error('Upload failed');

                        const data = await response.json();
                        if (data.location) {
                                setFormData(prev => ({
                                        ...prev,
                                        portfolioImages: [...prev.portfolioImages, data.location]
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
                setFormData(prev => ({
                        ...prev,
                        portfolioImages: prev.portfolioImages.filter((_, idx) => idx !== indexToRemove)
                }));
        };

        const handleSaveChanges = async () => {
                setIsSaving(true);
                try {
                        const response = await fetch(`${API_BASE}/api/vendors/${user._id}`, {
                                method: 'PUT',
                                headers: {
                                        'Content-Type': 'application/json'
                                },
                                body: JSON.stringify(formData)
                        });

                        if (!response.ok) throw new Error('Failed to save profile');

                        const updatedUser = await response.json();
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
                const { businessName, category, block } = user || {};
                const nameToUse = formData.businessName || businessName;
                const catToUse = category || 'Wedding Service';
                const locToUse = block || 'Bihar';

                if (!nameToUse) {
                        alert('Please enter a business name first.');
                        return;
                }

                setIsGeneratingBio(true);
                try {
                        const response = await fetch(`${API_BASE}/api/ai/generate-bio`, {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({
                                        displayName: nameToUse,
                                        category: catToUse,
                                        location: locToUse
                                })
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

        // Dynamic Data for Leads
        const [leads, setLeads] = useState([]);
        const [isLoadingLeads, setIsLoadingLeads] = useState(false);

        // Fetch leads when dashboard loads
        useEffect(() => {
                if (activeTab === 'leads' && user?._id) {
                        fetchLeads();
                }
        }, [activeTab, user]);

        const fetchLeads = async () => {
                setIsLoadingLeads(true);
                try {
                        const response = await fetch(`${API_BASE}/api/leads?vendorId=${user._id}`);
                        if (!response.ok) throw new Error('Failed to fetch leads');
                        const data = await response.json();
                        setLeads(data);
                } catch (error) {
                        console.error('Error fetching leads:', error);
                } finally {
                        setIsLoadingLeads(false);
                }
        };

        const handleLogout = () => {
                logout();
                navigate('/login');
        };

        const updateLeadStatus = async (id, status) => {
                try {
                        const response = await fetch(`${API_BASE}/api/leads/${id}/status`, {
                                method: 'PATCH',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({ status })
                        });
                        if (!response.ok) throw new Error(`Failed to mark lead as ${status}`);

                        // Update local state
                        setLeads(leads.map(l => l._id === id ? { ...l, status } : l));
                } catch (error) {
                        console.error(`Error updating lead to ${status}:`, error);
                        alert('Failed to update lead status. Please try again.');
                }
        };

        const handleAcceptLead = (id) => updateLeadStatus(id, 'Accepted');
        const handleDeclineLead = (id) => updateLeadStatus(id, 'Declined');

        const SidebarItem = ({ icon: Icon, label, id, badge }) => (
                <button
                        onClick={() => {
                                setActiveTab(id);
                                setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-200 group ${activeTab === id
                                ? 'bg-rose-500/10 text-rose-500 font-semibold'
                                : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                                }`}
                >
                        <div className="flex items-center space-x-3">
                                <Icon size={20} className={`transition-colors ${activeTab === id ? 'text-rose-500' : 'group-hover:text-rose-400'}`} />
                                <span>{label}</span>
                        </div>
                        {badge && (
                                <span className="bg-rose-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                                        {badge}
                                </span>
                        )}
                </button>
        );

        const StatCard = ({ icon: Icon, label, value, trend, color }) => (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start justify-between hover:shadow-md transition-shadow">
                        <div>
                                <p className="text-slate-500 text-sm font-medium mb-1">{label}</p>
                                <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
                                {trend && (
                                        <p className={`text-xs mt-2 font-medium flex items-center ${trend.startsWith('+') ? 'text-green-600' : 'text-red-500'}`}>
                                                {trend.startsWith('+') ? <TrendingUp size={12} className="mr-1" /> : null}
                                                {trend}
                                        </p>
                                )}
                        </div>
                        <div className={`p-3 rounded-xl ${color}`}>
                                <Icon size={22} className="text-white" />
                        </div>
                </div>
        );

        return (
                <div className="flex h-screen bg-slate-50 font-sans">
                        {/* Mobile Sidebar Overlay */}
                        {sidebarOpen && (
                                <div
                                        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-20 lg:hidden"
                                        onClick={() => setSidebarOpen(false)}
                                />
                        )}

                        {/* Sidebar */}
                        <aside
                                className={`fixed inset-y-0 left-0 z-30 w-72 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                                        } flex flex-col shadow-2xl`}
                        >
                                <div className="p-8 pb-4">
                                        <div className="flex items-center space-x-2 mb-8">
                                                <img src="/logo.png" alt="Functionwale" className="h-10 w-auto bg-white rounded-lg p-1" />
                                        </div>

                                        <div className="bg-slate-800/50 rounded-xl p-4 mb-2 flex items-center space-x-3 border border-slate-700/50">
                                                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-rose-400 to-orange-400 flex items-center justify-center text-white font-bold text-lg">
                                                        {(user?.ownerName || 'V').charAt(0)}
                                                </div>
                                                <div className="overflow-hidden">
                                                        <h3 className="font-medium text-white truncate">{user?.businessName || 'Business Name'}</h3>
                                                        <p className="text-xs text-slate-400 truncate">{user?.email}</p>
                                                </div>
                                        </div>
                                </div>

                                <nav className="flex-1 px-4 space-y-2 overflow-y-auto py-4">
                                        <p className="px-4 text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Menu</p>
                                        <SidebarItem icon={LayoutDashboard} label="Dashboard" id="leads" badge={leads.filter(l => l.status === 'Pending').length || null} />
                                        <SidebarItem icon={User} label="Profile & Store" id="profile" />
                                        <SidebarItem icon={CreditCard} label="Subscription" id="subscription" />
                                </nav>

                                <div className="p-4 border-t border-slate-800/50">
                                        <button
                                                onClick={handleLogout}
                                                className="w-full flex items-center justify-center space-x-2 px-4 py-3 text-slate-400 hover:bg-rose-500/10 hover:text-rose-500 rounded-xl transition-colors font-medium"
                                        >
                                                <LogOut size={18} />
                                                <span>Sign Out</span>
                                        </button>
                                </div>
                        </aside>

                        {/* Main Content */}
                        <div className="flex-1 flex flex-col overflow-hidden relative">

                                {/* Top Header */}
                                <header className="bg-white/80 backdrop-blur-md sticky top-0 z-10 border-b border-slate-200/60 h-16 flex items-center justify-between px-6 lg:px-10">
                                        <div className="flex items-center">
                                                <button
                                                        onClick={() => setSidebarOpen(true)}
                                                        className="lg:hidden text-slate-600 hover:text-slate-900 mr-4"
                                                >
                                                        <Menu size={24} />
                                                </button>
                                                <h2 className="text-lg font-semibold text-slate-800">
                                                        {activeTab === 'leads' && 'Dashboard Overview'}
                                                        {activeTab === 'profile' && 'Edit Profile'}
                                                        {activeTab === 'subscription' && 'Your Plan'}
                                                </h2>
                                        </div>

                                        <div className="flex items-center space-x-4">
                                                <button className="p-2 text-slate-400 hover:text-rose-500 transition-colors relative">
                                                        <Bell size={20} />
                                                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
                                                </button>
                                        </div>
                                </header>

                                <main className="flex-1 overflow-y-auto p-6 lg:p-10 bg-slate-50">
                                        <div className="max-w-6xl mx-auto">

                                                {activeTab === 'leads' && (
                                                        <div className="space-y-8 animate-fade-in-up">
                                                                {/* Stats Section */}
                                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                                                        <StatCard
                                                                                icon={Users}
                                                                                label="Total Leads"
                                                                                value={leads.length}
                                                                                trend="+12% from last month"
                                                                                color="bg-blue-500"
                                                                        />
                                                                        <StatCard
                                                                                icon={Check}
                                                                                label="Accepted"
                                                                                value={leads.filter(l => l.status === 'Accepted').length}
                                                                                trend="+5% recent activity"
                                                                                color="bg-green-500"
                                                                        />
                                                                        <StatCard
                                                                                icon={Clock}
                                                                                label="Pending"
                                                                                value={leads.filter(l => l.status === 'Pending').length}
                                                                                trend="Action required"
                                                                                color="bg-orange-500"
                                                                        />
                                                                </div>

                                                                {/* Filters & Search */}
                                                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                                                        <h3 className="text-xl font-bold text-slate-800">Recent Enquiries</h3>
                                                                        <div className="flex space-x-3">
                                                                                <div className="relative">
                                                                                        <Search className="absolute left-3 top-2.5 text-slate-400 h-4 w-4" />
                                                                                        <input
                                                                                                type="text"
                                                                                                placeholder="Search leads..."
                                                                                                className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-500"
                                                                                        />
                                                                                </div>
                                                                                <button className="flex items-center space-x-2 px-4 py-2 border border-slate-200 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-50">
                                                                                        <Filter size={16} />
                                                                                        <span>Filter</span>
                                                                                </button>
                                                                        </div>
                                                                </div>

                                                                {/* Leads List */}
                                                                <div className="grid gap-4">
                                                                        {isLoadingLeads ? (
                                                                                <div className="flex justify-center py-10">
                                                                                        <Loader2 className="animate-spin text-rose-500" size={32} />
                                                                                </div>
                                                                        ) : leads.map((lead) => (
                                                                                <div key={lead._id} className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-all group relative overflow-hidden">
                                                                                        <div className={`absolute left-0 top-0 bottom-0 w-1 ${lead.status === 'Pending' ? 'bg-blue-500' :
                                                                                                lead.status === 'Accepted' ? 'bg-green-500' : 'bg-red-200'
                                                                                                }`}></div>

                                                                                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pl-3">
                                                                                                <div>
                                                                                                        <div className="flex items-center space-x-3 mb-1">
                                                                                                                <h3 className="text-lg font-bold text-slate-800">{lead.customerName}</h3>
                                                                                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold tracking-wide uppercase ${lead.status === 'Pending' ? 'bg-blue-50 text-blue-600 border border-blue-100' :
                                                                                                                        lead.status === 'Accepted' ? 'bg-green-50 text-green-600 border border-green-100' :
                                                                                                                                'bg-slate-100 text-slate-500'
                                                                                                                        }`}>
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
                                                                        {!isLoadingLeads && leads.length === 0 && (
                                                                                <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-slate-200">
                                                                                        <div className="bg-slate-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                                                                                <Search className="text-slate-300" size={32} />
                                                                                        </div>
                                                                                        <h3 className="text-lg font-medium text-slate-900">No leads found</h3>
                                                                                        <p className="text-slate-500 mt-1">Check back later for new customer enquiries.</p>
                                                                                </div>
                                                                        )}
                                                                </div>
                                                        </div>
                                                )}

                                                {activeTab === 'profile' && (
                                                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden animate-fade-in-up">
                                                                <div className="h-32 bg-gradient-to-r from-rose-400 to-orange-400 relative">
                                                                        <div className="absolute -bottom-8 left-8">
                                                                                <div className="w-24 h-24 bg-white rounded-xl shadow-lg p-1">
                                                                                        <div className="w-full h-full bg-slate-100 rounded-lg flex items-center justify-center text-slate-400">
                                                                                                <ImageIcon size={32} />
                                                                                        </div>
                                                                                </div>
                                                                        </div>
                                                                        <button className="absolute bottom-4 right-8 bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-medium backdrop-blur-sm transition-colors border border-white/30">
                                                                                Change Cover
                                                                        </button>
                                                                </div>

                                                                <div className="pt-12 px-8 pb-8">
                                                                        <div className="flex justify-between items-start mb-8">
                                                                                <div>
                                                                                        <h2 className="text-2xl font-bold text-slate-900">{user?.businessName || 'Your Business Name'}</h2>
                                                                                        <p className="text-slate-500">{user?.category || 'Service Category'}</p>
                                                                                </div>
                                                                                <button
                                                                                        onClick={handleSaveChanges}
                                                                                        disabled={isSaving}
                                                                                        className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-lg hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200 font-medium disabled:bg-slate-500"
                                                                                >
                                                                                        {isSaving && <Loader2 size={18} className="animate-spin" />}
                                                                                        {isSaving ? 'Saving...' : 'Save Changes'}
                                                                                </button>
                                                                        </div>

                                                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                                                <div className="space-y-6">
                                                                                        <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-2">Business Details</h3>
                                                                                        <div>
                                                                                                <label className="block text-sm font-semibold text-slate-700 mb-2">Display Name</label>
                                                                                                <input
                                                                                                        type="text"
                                                                                                        value={formData.businessName}
                                                                                                        onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                                                                                                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all outline-none"
                                                                                                        placeholder="Enter your business name"
                                                                                                />
                                                                                        </div>
                                                                                        <div>
                                                                                                <label className="block text-sm font-semibold text-slate-700 mb-2">About your services</label>
                                                                                                <textarea
                                                                                                        rows="4"
                                                                                                        value={formData.description}
                                                                                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                                                                                        className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all outline-none resize-none"
                                                                                                        placeholder="e.g., Hum Ara ke sabse purane DJ hain... (Write 2-3 lines about your business)"
                                                                                                />
                                                                                                <button
                                                                                                        type="button"
                                                                                                        onClick={handleGenerateBio}
                                                                                                        disabled={isGeneratingBio}
                                                                                                        className="mt-3 flex items-center justify-center gap-2 w-full px-4 py-2 bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 text-white rounded-lg font-medium shadow-sm shadow-violet-200 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                                                                                                >
                                                                                                        {isGeneratingBio ? (
                                                                                                                <><Loader2 size={16} className="animate-spin" /> Writing...</>
                                                                                                        ) : (
                                                                                                                <><span className="text-lg leading-none">⚡</span> Auto-Write with AI</>
                                                                                                        )}
                                                                                                </button>
                                                                                        </div>

                                                                                        <div>
                                                                                                <label className="block text-sm font-semibold text-slate-700 mb-2">Services & Features</label>
                                                                                                <div className="flex gap-2">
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
                                                                                                                className="flex-1 px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all outline-none"
                                                                                                                placeholder="e.g., Cold Pyro, JBL DJ System... (Press Enter to add)"
                                                                                                        />
                                                                                                        <button
                                                                                                                type="button"
                                                                                                                onClick={handleAddService}
                                                                                                                className="px-4 py-2 bg-slate-900 text-white rounded-lg font-medium hover:bg-slate-800 transition-colors"
                                                                                                        >
                                                                                                                Add
                                                                                                        </button>
                                                                                                </div>

                                                                                                {formData.servicesProvided.length > 0 && (
                                                                                                        <div className="flex flex-wrap gap-2 mt-3">
                                                                                                                {formData.servicesProvided.map((service, index) => (
                                                                                                                        <span key={index} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 text-slate-700 text-sm font-medium rounded-full border border-slate-200">
                                                                                                                                {service}
                                                                                                                                <button
                                                                                                                                        type="button"
                                                                                                                                        onClick={() => handleRemoveService(index)}
                                                                                                                                        className="text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors flex items-center justify-center p-0.5"
                                                                                                                                >
                                                                                                                                        <X size={14} />
                                                                                                                                </button>
                                                                                                                        </span>
                                                                                                                ))}
                                                                                                        </div>
                                                                                                )}
                                                                                        </div>

                                                                                        <div className="grid grid-cols-2 gap-4">
                                                                                                <div>
                                                                                                        <label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
                                                                                                        <select
                                                                                                                value={formData.category}
                                                                                                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                                                                                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all outline-none"
                                                                                                        >
                                                                                                                <option value="" disabled>Select your service category</option>
                                                                                                                <option value="Marriage Hall / Lawn">Marriage Hall / Lawn</option>
                                                                                                                <option value="Catering">Catering</option>
                                                                                                                <option value="Gol-Gappa / Chaat Counter">Gol-Gappa / Chaat Counter</option>
                                                                                                                <option value="Ice-Cream / Sweets Stall">Ice-Cream / Sweets Stall</option>
                                                                                                                <option value="Decoration">Decoration</option>
                                                                                                                <option value="Band / DJ / Orchestra">Band / DJ / Orchestra</option>
                                                                                                                <option value="Makeup Artist">Makeup Artist</option>
                                                                                                                <option value="Photography & Video">Photography & Video</option>
                                                                                                                <option value="Clothes on Rent">Clothes on Rent</option>
                                                                                                        </select>
                                                                                                </div>
                                                                                                <div>
                                                                                                        <label className="block text-sm font-semibold text-slate-700 mb-2">Location Block</label>
                                                                                                        <select
                                                                                                                value={formData.block}
                                                                                                                onChange={(e) => setFormData({ ...formData, block: e.target.value })}
                                                                                                                className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:bg-white transition-all outline-none"
                                                                                                        >
                                                                                                                <option value="" disabled>Select your block</option>
                                                                                                                {['Ara', 'Koilwar', 'Bihiya', 'Jagdishpur', 'Piro', 'Sahar', 'Tarari', 'Udwantnagar', 'Barhara', 'Agiaon', 'Sandesh', 'Garhani', 'Charpokhari'].map(blockName => (
                                                                                                                        <option key={blockName} value={blockName}>{blockName}</option>
                                                                                                                ))}
                                                                                                        </select>
                                                                                                </div>
                                                                                        </div>
                                                                                </div>

                                                                                <div className="space-y-6">
                                                                                        <h3 className="text-lg font-bold text-slate-800 border-b border-slate-100 pb-2">Pricing & Media</h3>

                                                                                        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                                                                                                <label className="block text-sm font-semibold text-slate-700 mb-3">Starting Price (₹)</label>
                                                                                                <div className="relative">
                                                                                                        <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-500 font-bold">₹</span>
                                                                                                        <input
                                                                                                                type="number"
                                                                                                                value={formData.pricingStartingAt}
                                                                                                                onChange={(e) => setFormData({ ...formData, pricingStartingAt: Number(e.target.value) })}
                                                                                                                className="w-full pl-8 pr-4 py-3 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-rose-500 outline-none font-bold text-lg text-slate-800"
                                                                                                                placeholder="Enter starting price"
                                                                                                        />
                                                                                                </div>
                                                                                        </div>

                                                                                        <div>
                                                                                                <label className="block text-sm font-semibold text-slate-700 mb-3">Portfolio Gallery</label>

                                                                                                {/* Image Previews */}
                                                                                                {formData.portfolioImages && formData.portfolioImages.length > 0 && (
                                                                                                        <div className="grid grid-cols-3 gap-3 mb-4">
                                                                                                                {formData.portfolioImages.map((imgUrl, idx) => (
                                                                                                                        <div key={idx} className="relative aspect-square rounded-lg overflow-hidden border border-slate-200 group">
                                                                                                                                <img src={imgUrl} alt="Portfolio" className="w-full h-full object-cover" />
                                                                                                                                <button
                                                                                                                                        onClick={() => handleRemoveImage(idx)}
                                                                                                                                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
                                                                                                                                >
                                                                                                                                        <Trash2 size={14} />
                                                                                                                                </button>
                                                                                                                        </div>
                                                                                                                ))}
                                                                                                        </div>
                                                                                                )}

                                                                                                <div className={`border-2 border-dashed border-slate-300 rounded-xl p-8 hover:border-rose-400 hover:bg-rose-50 transition-all ${isUploading ? 'bg-rose-50 opacity-50 cursor-not-allowed' : 'cursor-pointer bg-slate-50'} relative group text-center`}>
                                                                                                        <input
                                                                                                                type="file"
                                                                                                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                                                                                accept="image/*,video/*"
                                                                                                                disabled={isUploading}
                                                                                                                onChange={handleFileUpload}
                                                                                                        />
                                                                                                        <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-3 shadow-sm group-hover:scale-110 transition-transform">
                                                                                                                {isUploading ? <Loader2 className="text-rose-500 animate-spin" size={24} /> : <ImageIcon className="text-rose-500" size={24} />}
                                                                                                        </div>
                                                                                                        <h4 className="font-medium text-slate-800">{isUploading ? 'Uploading...' : 'Click to upload'}</h4>
                                                                                                        <p className="text-xs text-slate-400 mt-1">Images or Videos (Max 10s)</p>
                                                                                                        <p className="text-xs text-amber-500 mt-2 font-medium bg-amber-50 inline-block px-2 py-1 rounded">Hint: 1st image becomes cover photo (Recommended size: 1920x400 px landscape)</p>
                                                                                                </div>
                                                                                        </div>
                                                                                </div>
                                                                        </div>
                                                                </div>
                                                        </div>
                                                )}

                                                {activeTab === 'subscription' && (
                                                        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center animate-fade-in-up">
                                                                <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-6 text-rose-500">
                                                                        <CreditCard size={40} />
                                                                </div>
                                                                <h2 className="text-2xl font-bold text-slate-900 mb-2">Subscription Plans</h2>
                                                                <p className="text-slate-500 max-w-md mx-auto mb-8">Upgrade your account to get more leads and features. Plans coming soon.</p>
                                                                <button className="bg-slate-900 text-white px-6 py-2.5 rounded-lg opacity-50 cursor-not-allowed">
                                                                        View Plans
                                                                </button>
                                                        </div>
                                                )}
                                        </div>
                                </main>
                        </div>
                </div>
        );
};

export default VendorDashboard;
