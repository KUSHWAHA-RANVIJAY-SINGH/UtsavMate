import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useAuth } from '../../context/AuthContext';
import { authFetch } from '../../utils/api';
import {
        sanitizeNonNegativeNumber,
        preventNegativeNumberKeys,
        preventWheelNumberChange
} from '../../utils/numberInput';
import {
        LayoutDashboard,
        Users,
        FileText,
        LogOut,
        CheckCircle,
        XCircle,
        Menu,
        X,
        MessageSquare,
        Trash2,
        Mail,
        Archive,
        RefreshCw,
        Search,
        Eye,
        Edit2,
        Filter,
        Upload,
        Plus,
        Image as ImageIcon,
        Wand2,
        Loader2,
        Car,
        MessageCircle,
        Lock
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import CustomerReceiptModal from './CustomerReceiptModal';
import VendorDutySlipModal from './VendorDutySlipModal';
import AdminAddVendorModal from './AdminAddVendorModal';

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
const SERVICE_AREAS_PANDIT = ['Ara City', 'Bhojpur District', 'Nearby Villages', 'Will travel to other cities'];
const SAMAGRI_OPTIONS = ['I provide all samagri', 'Family needs to arrange', 'Partially provided'];

const DECORATION_TYPES = ['Floral', 'Theme Based', 'Lighting & Truss', 'Balloon Decor', 'Traditional', 'Modern/Minimalist'];
const DECORATION_EVENTS = ['Wedding', 'Reception', 'Haldi & Mehendi', 'Sangeet', 'Corporate Events', 'Birthdays'];

// Photography Constants
const SERVICES_PHOTO = [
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
const STYLES_PHOTO = ['Candid', 'Traditional', 'Artistic', 'Documentary', 'Fashion'];
const EQUIPMENT_PHOTO = ['DSLR Cameras', 'Mirrorless Cameras', 'Drone', 'Gimbal/Stabilizer', 'Studio Setup', 'Lighting Equipment'];
const COVERAGE_PHOTO = ['Full Day (12+ hours)', 'Half Day (6-8 hours)', 'Per Event Basis'];
const DELIVERABLES_PHOTO = [
	'High-res Photos (Digital)',
	'Printed Album',
	'Photo Book',
	'USB Drive with all photos',
	'Video Highlights (3-5 mins)',
	'Full Wedding Video',
	'Raw Footage'
];
const SECOND_PHOTOGRAPHER_OPTS = ['Available at extra cost', 'Included in package', 'Not available'];

// Wedding Cards Constants
const PAPER_OPTIONS = ['Matt', 'Glossy', 'Handmade', 'Textured', 'Recycled'];
const SIZE_OPTIONS = ['5x7', '6x8', '7x9', 'Custom'];
const FORMATS_OFFERED = ['MP4', 'GIF', 'SVG', 'PDF', 'Animated Video'];
const ADDITIONAL_SERVICES = ['Envelope Printing', 'Address Printing', 'Return Gifts', 'Shipping Available', 'Rush Orders Available'];


const AdminDashboard = () => {
        const { logout, API_BASE } = useAuth();
        const navigate = useNavigate();
        const [sidebarOpen, setSidebarOpen] = useState(false);
        const [activeTab, setActiveTab] = useState('dashboard');
        const [vendors, setVendors] = useState([]);
        const [archivedVendors, setArchivedVendors] = useState([]);
        const [leads, setLeads] = useState([]);
        const [reviews, setReviews] = useState([]);
        const [messages, setMessages] = useState([]);
        const [globalLeads, setGlobalLeads] = useState([]);
        const [isLoading, setIsLoading] = useState(true);
        const [lastLeadUpdate, setLastLeadUpdate] = useState(null);

        // Search & Filter state
        const [searchQuery, setSearchQuery] = useState('');
        const [statusFilter, setStatusFilter] = useState('All');

        // Lead specific filter state
        const [leadSearchQuery, setLeadSearchQuery] = useState('');
        const [leadStatusFilter, setLeadStatusFilter] = useState('All');
        const [leadSortOrder, setLeadSortOrder] = useState('newest');

        // Edit & View state
        const [editingVendor, setEditingVendor] = useState(null);
        const [viewingVendor, setViewingVendor] = useState(null);
        const [receiptModalOpen, setReceiptModalOpen] = useState(false);
        const [selectedReceiptLead, setSelectedReceiptLead] = useState(null);
        const [vendorSlipModalOpen, setVendorSlipModalOpen] = useState(false);
        const [selectedSlipLead, setSelectedSlipLead] = useState(null);
        const [adminNewPassword, setAdminNewPassword] = useState('');
        const [isResettingPassword, setIsResettingPassword] = useState(false);

        // Ledger Modal state
        const [ledgerModalOpen, setLedgerModalOpen] = useState(false);
        const [ledgerTargetLeadId, setLedgerTargetLeadId] = useState(null);
        const [ledgerFormData, setLedgerFormData] = useState({
                totalAmount: '',
                tokenAdvancePaid: '',
                commissionKept: '',
                paymentUtrNumber: ''
        });

        const [addVendorModalOpen, setAddVendorModalOpen] = useState(false);

        const [editFormData, setEditFormData] = useState({
                businessName: '',
                ownerName: '',
                phone: '',
                serviceCategory: '',
                isPremium: false,
                premiumExpiry: '',
                offlineAmountPaid: '',
                description: '',
                pricingStartingAt: '',
                primaryVehicleName: '',
                vehicleType: 'Others',
                vehicleDetails: {
                        seatingCapacity: '5 Seater',
                        acAvailable: 'AC Available',
                        driverIncluded: 'Yes',
                        decorationPolicy: "Customer's Choice"
                },
                vehiclePricing: {
                        localPackage: { price: '', hoursIncluded: 12, kmIncluded: 50 },
                        outstation: { perKmRate: '', minKmPerDay: 250 },
                        extras: { tollAndParkingExtra: true, driverNightChargeExtra: true }
                },
                // Pandit specific fields
                experience: '',
                languages: [],
                rituals: [],
                vedShakha: 'None',
                availability: 'Flexible',
                serviceArea: [],
                travelCharges: '',
                samagriArrangement: 'Family needs to arrange',
                feeStructure: {
                        startingPrice: '',
                        weddingPujaRange: '',
                        grihaPraveshRange: '',
                        otherRituals: ''
                },
                certifications: ''
        });
        const [isSaving, setIsSaving] = useState(false);
        const [isGeneratingBio, setIsGeneratingBio] = useState(false);

        // Advanced Image Handling State
        const [selectedFiles, setSelectedFiles] = useState([]);
        const [imagePreviews, setImagePreviews] = useState([]);
        const [existingGallery, setExistingGallery] = useState([]);
        const fileInputRef = useRef(null);

        const handleFileSelect = (e) => {
                const files = Array.from(e.target.files);
                addFiles(files);
        };

        const addFiles = (files) => {
                const newFiles = files.filter(file => file.type.startsWith('image/'));
                if (newFiles.length === 0) return;

                setSelectedFiles(prev => [...prev, ...newFiles]);

                const newPreviews = newFiles.map(file => URL.createObjectURL(file));
                setImagePreviews(prev => [...prev, ...newPreviews]);
        };

        const removeNewImage = (index) => {
                setSelectedFiles(prev => prev.filter((_, i) => i !== index));
                setImagePreviews(prev => {
                        URL.revokeObjectURL(prev[index]);
                        return prev.filter((_, i) => i !== index);
                });
        };

        const removeExistingImage = (url) => {
                setExistingGallery(prev => prev.filter(item => item !== url));
        };

        const handleDragOver = (e) => {
                e.preventDefault();
                e.stopPropagation();
        };

        const handleDrop = (e) => {
                e.preventDefault();
                e.stopPropagation();
                const files = Array.from(e.dataTransfer.files);
                addFiles(files);
        };

        // Derived state for Leads Filtering
        const filteredAndSortedLeads = useMemo(() => {
                let result = [...leads];

                // Search filter
                if (leadSearchQuery) {
                        const query = leadSearchQuery.toLowerCase();
                        result = result.filter(lead =>
                                lead.customerName?.toLowerCase().includes(query) ||
                                lead.customerPhone?.includes(query) ||
                                lead.vendorId?.businessName?.toLowerCase().includes(query)
                        );
                }

                // Status filter
                if (leadStatusFilter !== 'All') {
                        result = result.filter(lead => lead.status === leadStatusFilter);
                }

                // Sorting
                result.sort((a, b) => {
                        const dateA = new Date(a.createdAt);
                        const dateB = new Date(b.createdAt);
                        return leadSortOrder === 'newest' ? dateB - dateA : dateA - dateB;
                });

                return result;
        }, [leads, leadSearchQuery, leadStatusFilter, leadSortOrder]);

        useEffect(() => {
                fetchDashboardData();
        }, []);

        // Conditional Polling for Leads
        useEffect(() => {
                const pollLeads = async () => {
                        // Only poll if we are on the leads tab or dashboard (to avoid unnecessary calls)
                        if (activeTab !== 'leads' && activeTab !== 'dashboard') return;
                        if (!lastLeadUpdate) return;

                        try {
                                const res = await authFetch(`${API_BASE}/api/leads/all?lastUpdatedAt=${lastLeadUpdate}`);
                                const data = await res.json();

                                if (data.hasUpdates) {
                                        setLeads(data.leads);
                                        setLastLeadUpdate(data.latestUpdate);
                                        console.log('Admin Dashboard: Leads updated via conditional polling');
                                }
                        } catch (error) {
                                console.error('Error polling leads:', error);
                        }
                };

                const interval = setInterval(pollLeads, 10000); // 10 seconds
                return () => clearInterval(interval);
        }, [activeTab, lastLeadUpdate, API_BASE]);

        const fetchDashboardData = async () => {
                setIsLoading(true);
                try {
                        const [vendorsRes, archivedRes, leadsRes, reviewsRes, messagesRes, globalLeadsRes] = await Promise.all([
                                authFetch(`${API_BASE}/api/vendors?limit=1000&isDeleted=false`),
                                authFetch(`${API_BASE}/api/vendors?limit=1000&isDeleted=true`),
                                authFetch(`${API_BASE}/api/leads/all`),
                                authFetch(`${API_BASE}/api/reviews/all`),
                                authFetch(`${API_BASE}/api/contact/all`),
                                authFetch(`${API_BASE}/api/global-leads/admin-all`)
                        ]);

                        if ([vendorsRes, archivedRes, leadsRes, reviewsRes, messagesRes, globalLeadsRes].some((r) => r.status === 401 || r.status === 403)) {
                                toast.error('Session expired or unauthorized. Please sign in again.');
                                logout();
                                navigate('/login');
                                return;
                        }

                        const vendorsData = await vendorsRes.json();
                        const archivedData = await archivedRes.json();
                        const leadsResponse = await leadsRes.json();
                        const reviewsData = await reviewsRes.json();
                        const messagesData = await messagesRes.json();
                        const globalLeadsData = await globalLeadsRes.json();

                        setVendors(Array.isArray(vendorsData.vendors) ? vendorsData.vendors : []);
                        setArchivedVendors(Array.isArray(archivedData.vendors) ? archivedData.vendors : []);

                        if (leadsResponse.hasUpdates) {
                                setLeads(Array.isArray(leadsResponse.leads) ? leadsResponse.leads : []);
                                setLastLeadUpdate(leadsResponse.latestUpdate);
                        }

                        setReviews(Array.isArray(reviewsData) ? reviewsData : []);
                        setMessages(Array.isArray(messagesData.data) ? messagesData.data : []);
                        setGlobalLeads(Array.isArray(globalLeadsData.leads) ? globalLeadsData.leads : []);
                } catch (error) {
                        console.error('Error fetching admin data:', error);
                } finally {
                        setIsLoading(false);
                }
        };

        const handleLogout = () => {
                logout();
                navigate('/login');
        };

        const handleVendorVerification = async (vendorId, status) => {
                try {
                        const res = await authFetch(`${API_BASE}/api/vendors/${vendorId}`, {
                                method: 'PUT',
                                body: JSON.stringify({ isVerified: status })
                        });

                        if (res.ok) {
                                setVendors(vendors.map(v => v._id === vendorId ? { ...v, isVerified: status } : v));
                                toast.success(status ? 'Vendor verified successfully' : 'Vendor moved to pending');
                        } else {
                                toast.error('Failed to update verification status');
                        }
                } catch (error) {
                        console.error('Failed to update vendor verification status', error);
                        toast.error('Failed to update verification status');
                }
        };

        const handleReviewApproval = async (reviewId, status) => {
                try {
                        const res = await authFetch(`${API_BASE}/api/reviews/${reviewId}/status`, {
                                method: 'PATCH',
                                body: JSON.stringify({ isApproved: status })
                        });
                        if (res.ok) {
                                setReviews(reviews.map(r => r._id === reviewId ? { ...r, isApproved: status } : r));
                        }
                } catch (error) {
                        console.error('Failed to update review status', error);
                }
        };

        const handleDeleteReview = async (reviewId) => {
                if (!window.confirm('Are you sure you want to permanently delete this review?')) return;
                try {
                        const res = await authFetch(`${API_BASE}/api/reviews/${reviewId}`, { method: 'DELETE' });
                        if (res.ok) {
                                setReviews(reviews.filter(r => r._id !== reviewId));
                        }
                } catch (error) {
                        console.error('Failed to delete review', error);
                }
        };

        const handleSoftDelete = async (vendorId) => {
                toast((t) => (
                        <div className="flex flex-col gap-3">
                                <p className="text-sm font-medium text-slate-800">
                                        Are you sure you want to archive this vendor? They will be hidden from the platform but their data will be saved.
                                </p>
                                <div className="flex gap-2 justify-end">
                                        <button
                                                onClick={() => toast.dismiss(t.id)}
                                                className="px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
                                        >
                                                Cancel
                                        </button>
                                        <button
                                                onClick={async () => {
                                                        toast.dismiss(t.id);
                                                        try {
                                                                const res = await authFetch(`${API_BASE}/api/vendors/${vendorId}/archive`, { method: 'PATCH' });
                                                                if (res.ok) {
                                                                        const archivedVendor = vendors.find(v => v._id === vendorId);
                                                                        setVendors(vendors.filter(v => v._id !== vendorId));
                                                                        if (archivedVendor) setArchivedVendors([...archivedVendors, archivedVendor]);
                                                                        toast.success("Vendor archived successfully");
                                                                }
                                                        } catch (error) {
                                                                console.error('Failed to archive vendor', error);
                                                                toast.error("Failed to archive vendor");
                                                        }
                                                }}
                                                className="px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
                                        >
                                                Archive
                                        </button>
                                </div>
                        </div>
                ), { duration: Infinity });
        };

        const handleDeleteVendor = async (vendorId) => {
                toast((t) => (
                        <div className="flex flex-col gap-3">
                                <p className="text-sm font-medium text-slate-800">
                                        Are you sure you want to delete this vendor account? This action cannot be undone.
                                </p>
                                <div className="flex gap-2 justify-end">
                                        <button
                                                onClick={() => toast.dismiss(t.id)}
                                                className="px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
                                        >
                                                Cancel
                                        </button>
                                        <button
                                                onClick={async () => {
                                                        toast.dismiss(t.id);
                                                        try {
                                                                const res = await authFetch(`${API_BASE}/api/vendors/${vendorId}`, { method: 'DELETE' });
                                                                if (res.ok) {
                                                                        setVendors(vendors.filter(v => v._id !== vendorId));
                                                                        setArchivedVendors(archivedVendors.filter(v => v._id !== vendorId));
                                                                        toast.success("Vendor deleted successfully");
                                                                }
                                                        } catch (error) {
                                                                console.error('Failed to delete vendor', error);
                                                                toast.error("Failed to delete vendor");
                                                        }
                                                }}
                                                className="px-3 py-1.5 text-xs font-medium text-white bg-red-600 hover:bg-red-700 rounded-md transition-colors"
                                        >
                                                Delete
                                        </button>
                                </div>
                        </div>
                ), { duration: Infinity });
        };

        const handleViewClick = (vendor) => {
                setViewingVendor(vendor);
        };

        const getDefaultExpiryDate = () => {
                const date = new Date();
                date.setMonth(date.getMonth() + 1);
                return date.toISOString().split('T')[0];
        };

        const handleEditClick = (vendor) => {
                setEditingVendor(vendor);

                const safeParse = (data, fallback) => {
                        if (!data) return fallback;
                        if (typeof data === 'string' && (data.startsWith('[') || data.startsWith('{'))) {
                                try {
                                        return JSON.parse(data);
                                } catch (e) {
                                        console.error("Error parsing field:", e);
                                        return data || fallback;
                                }
                        }
                        return data;
                };

                const parsedPricingPackages = safeParse(vendor.pricingPackages, {
                        startingPrice: '',
                        packages: []
                });
                if (Array.isArray(parsedPricingPackages?.packages)) {
                        parsedPricingPackages.packages = parsedPricingPackages.packages.map((p) => ({
                                ...p,
                                price: p.price !== '' && p.price !== undefined && Number(p.price) < 0 ? 0 : p.price
                        }));
                }

                setEditFormData({
                        businessName: vendor.businessName || '',
                        ownerName: vendor.ownerName || '',
                        phone: vendor.phone || '',
                        serviceCategory: vendor.serviceCategory || '',
                        isPremium: vendor.isPremium || false,
                        premiumExpiry: vendor.premiumExpiry ? new Date(vendor.premiumExpiry).toISOString().split('T')[0] : getDefaultExpiryDate(),
                        offlineAmountPaid: vendor.offlineAmountPaid || '',
                        description: vendor.description || '',
                        pricingStartingAt: vendor.pricingStartingAt !== undefined && Number(vendor.pricingStartingAt) < 0 ? 0 : (vendor.pricingStartingAt || ''),
                        primaryVehicleName: vendor.primaryVehicleName || '',
                        vehicleType: vendor.vehicleType || 'Others',
                        vehicleDetails: safeParse(vendor.vehicleDetails, {
                                seatingCapacity: '5 Seater',
                                acAvailable: 'AC Available',
                                driverIncluded: 'Yes',
                                decorationPolicy: "Customer's Choice"
                        }),
                        vehiclePricing: safeParse(vendor.vehiclePricing, {
                                localPackage: { price: '', hoursIncluded: 12, kmIncluded: 50 },
                                outstation: { perKmRate: '', minKmPerDay: 250 },
                                extras: { tollAndParkingExtra: true, driverNightChargeExtra: true }
                        }),
                        hallDetails: safeParse(vendor.hallDetails, {
                                guestCapacity: 'Upto 500 Guests',
                                roomsAvailable: '',
                                parkingSpace: 'No Parking',
                                cateringPolicy: 'Outside Catering Allowed'
                        }),
                        pricingType: vendor.pricingType || 'Fixed',
                        vegPlatePrice: vendor.vegPlatePrice || '',
                        nonVegPlatePrice: vendor.nonVegPlatePrice || '',
                        // Pandit specific fields
                        experience: vendor.experience || '',
                        languages: safeParse(vendor.languages, []),
                        rituals: safeParse(vendor.rituals, []),
                        vedShakha: vendor.vedShakha || 'None',
                        availability: vendor.availability || 'Flexible',
                        serviceArea: safeParse(vendor.serviceArea, []),
                        travelCharges: vendor.travelCharges || '',
                        samagriArrangement: vendor.samagriArrangement || 'Family needs to arrange',
                        feeStructure: safeParse(vendor.feeStructure, {
                                startingPrice: '',
                                weddingPujaRange: '',
                                grihaPraveshRange: '',
                                otherRituals: ''
                        }),
                        certifications: vendor.certifications || '',
                        // Decoration specific fields
                        decorationTypes: safeParse(vendor.decorationTypes, []),
                        eventsCovered: safeParse(vendor.eventsCovered, []),
                        experienceYears: vendor.experienceYears || '',
                        // Photography specific fields
                        yearsOfExperience: vendor.yearsOfExperience || '',
                        teamSize: vendor.teamSize || '',
                        servicesOffered: safeParse(vendor.servicesOffered, []),
                        photographyStyle: safeParse(vendor.photographyStyle, []),
                        equipment: safeParse(vendor.equipment, []),
                        coverageOptions: safeParse(vendor.coverageOptions, []),
                        secondPhotographer: vendor.secondPhotographer || 'Not available',
                        deliverables: safeParse(vendor.deliverables, []),
                        turnaroundTime: vendor.turnaroundTime || '',
                        pricingPackages: parsedPricingPackages,
                        // Wedding Cards specific fields
                        cardTypesOffered: safeParse(vendor.cardTypesOffered, []),
                        printedCardsDetails: safeParse(vendor.printedCardsDetails, {
                                minOrderQuantity: '',
                                pricePer100: '',
                                paperOptions: [],
                                sizeOptions: []
                        }),
                        digitalInvitesDetails: safeParse(vendor.digitalInvitesDetails, {
                                startingPrice: '',
                                customDesignAvailable: false,
                                formatsOffered: []
                        }),
                        additionalServices: safeParse(vendor.additionalServices, []),
                        responseTime: vendor.responseTime || ''
                });

                setExistingGallery(vendor.portfolioImages || []);
                setSelectedFiles([]);
                setImagePreviews((prev) => {
                        prev.forEach((url) => URL.revokeObjectURL(url));
                        return [];
                });
        };

        const handleSaveEdit = (e) => {
                e.preventDefault();
                setIsSaving(true);

                const formData = new FormData();
                formData.append('businessName', editFormData.businessName);
                formData.append('ownerName', editFormData.ownerName);
                formData.append('phone', editFormData.phone);
                formData.append('serviceCategory', editFormData.serviceCategory);
                formData.append('isPremium', editFormData.isPremium);
                formData.append('premiumExpiry', editFormData.premiumExpiry);
                formData.append('offlineAmountPaid', editFormData.offlineAmountPaid);
                formData.append('description', editFormData.description);
                formData.append('pricingStartingAt', editFormData.pricingStartingAt);
                formData.append('primaryVehicleName', editFormData.primaryVehicleName);
                formData.append('vehicleType', editFormData.vehicleType);
                formData.append('vehicleDetails', JSON.stringify(editFormData.vehicleDetails));
                formData.append('hallDetails', JSON.stringify(editFormData.hallDetails));
                formData.append('pricingType', editFormData.pricingType || 'Fixed');
                formData.append('vegPlatePrice', editFormData.vegPlatePrice || 0);
                formData.append('nonVegPlatePrice', editFormData.nonVegPlatePrice || 0);
                formData.append('vehiclePricing', JSON.stringify(editFormData.vehiclePricing));

                // Pandit specific fields
                formData.append('experience', editFormData.experience || 0);
                formData.append('languages', JSON.stringify(editFormData.languages || []));
                formData.append('rituals', JSON.stringify(editFormData.rituals || []));
                formData.append('vedShakha', editFormData.vedShakha || 'None');
                formData.append('availability', editFormData.availability || 'Flexible');
                formData.append('serviceArea', JSON.stringify(editFormData.serviceArea || []));
                formData.append('travelCharges', editFormData.travelCharges || '');
                formData.append('samagriArrangement', editFormData.samagriArrangement || 'Family needs to arrange');
                formData.append('feeStructure', JSON.stringify(editFormData.feeStructure || {}));
                formData.append('certifications', editFormData.certifications || '');

                // Decoration specific fields
                formData.append('decorationTypes', JSON.stringify(editFormData.decorationTypes || []));
                formData.append('eventsCovered', JSON.stringify(editFormData.eventsCovered || []));
                formData.append('experienceYears', editFormData.experienceYears || 0);

                // Photography specific fields
                formData.append('yearsOfExperience', editFormData.yearsOfExperience || '');
                formData.append('teamSize', editFormData.teamSize || '');
                formData.append('servicesOffered', JSON.stringify(editFormData.servicesOffered || []));
                formData.append('photographyStyle', JSON.stringify(editFormData.photographyStyle || []));
                formData.append('equipment', JSON.stringify(editFormData.equipment || []));
                formData.append('coverageOptions', JSON.stringify(editFormData.coverageOptions || []));
                formData.append('secondPhotographer', editFormData.secondPhotographer || 'Not available');
                formData.append('deliverables', JSON.stringify(editFormData.deliverables || []));
                formData.append('turnaroundTime', editFormData.turnaroundTime || '');
                formData.append('pricingPackages', JSON.stringify(editFormData.pricingPackages || { startingPrice: '', packages: [] }));

                // Wedding Cards specific fields
                formData.append('cardTypesOffered', JSON.stringify(editFormData.cardTypesOffered || []));
                formData.append('printedCardsDetails', JSON.stringify(editFormData.printedCardsDetails || {}));
                formData.append('digitalInvitesDetails', JSON.stringify(editFormData.digitalInvitesDetails || {}));
                formData.append('additionalServices', JSON.stringify(editFormData.additionalServices || []));
                formData.append('responseTime', editFormData.responseTime || '');


                // Add existing gallery images as JSON string
                formData.append('existingGallery', JSON.stringify(existingGallery));

                // Add new images
                selectedFiles.forEach((file) => {
                        formData.append('portfolioImages', file);
                });

                authFetch(`${API_BASE}/api/vendors/${editingVendor._id}/admin-update`, {
                        method: 'PUT',
                        body: formData
                        // No content-type header for FormData - browser sets it with boundary
                })
                        .then((res) => res.json())
                        .then((data) => {
                                if (data.success) {
                                        toast.success('Vendor profile updated successfully');
                                        setEditingVendor(null);
                                        fetchDashboardData();
                                } else {
                                        toast.error(data.message || 'Error updating profile');
                                }
                        })
                        .catch((err) => {
                                console.error('Error updating vendor:', err);
                                toast.error('Error updating vendor profile');
                        })
                        .finally(() => setIsSaving(false));
        };

        const handleAdminResetPassword = async () => {
                if (!adminNewPassword) {
                        toast.error('Please enter a new password');
                        return;
                }
                if (adminNewPassword.length < 6) {
                        toast.error('Password must be at least 6 characters');
                        return;
                }

                setIsResettingPassword(true);
                try {
                        const res = await authFetch(`${API_BASE}/api/auth/admin/reset-password`, {
                                method: 'PATCH',
                                body: JSON.stringify({
                                        vendorId: editingVendor._id,
                                        newPassword: adminNewPassword
                                })
                        });

                        const data = await res.json();
                        if (res.ok) {
                                toast.success('Password reset successfully');
                                setAdminNewPassword('');
                        } else {
                                toast.error(data.message || 'Failed to reset password');
                        }
                } catch (error) {
                        console.error('Reset password error:', error);
                        toast.error('Server error resetting password');
                } finally {
                        setIsResettingPassword(false);
                }
        };

        const handleGenerateBio = async () => {
                if (!editFormData.businessName || !editFormData.serviceCategory) {
                        toast.error('Please fill Business Name and Category first');
                        return;
                }

                setIsGeneratingBio(true);
                try {
                        const response = await authFetch(`${API_BASE}/api/ai/generate-bio`, {
                                method: 'POST',
                                body: JSON.stringify({
                                        displayName: editFormData.businessName,
                                        serviceCategory: editFormData.serviceCategory,
                                        location: 'Ara, Bihar' // Default location for this platform context
                                })
                        });

                        const data = await response.json();
                        if (data.success) {
                                setEditFormData({
                                        ...editFormData,
                                        description: data.bio
                                });
                                toast.success('Magic Bio generated!');
                        } else {
                                toast.error(data.message || 'Failed to generate bio');
                        }
                } catch (error) {
                        console.error('Bio generation error:', error);
                        toast.error('AI Service is currently busy. Try again.');
                } finally {
                        setIsGeneratingBio(false);
                }
        };

        const handleRestoreVendor = async (vendorId) => {
                try {
                        const res = await authFetch(`${API_BASE}/api/vendors/${vendorId}/restore`, { method: 'PATCH' });
                        if (res.ok) {
                                const restoredVendor = archivedVendors.find(v => v._id === vendorId);
                                setArchivedVendors(archivedVendors.filter(v => v._id !== vendorId));
                                if (restoredVendor) setVendors([...vendors, restoredVendor]);
                                toast.success("Vendor restored successfully");
                        }
                } catch (error) {
                        console.error('Failed to restore vendor', error);
                        toast.error("Failed to restore vendor");
                }
        };

        const handleDeleteLead = async (leadId) => {
                if (!window.confirm('Are you sure you want to delete this lead?')) return;
                try {
                        const res = await authFetch(`${API_BASE}/api/leads/${leadId}`, { method: 'DELETE' });
                        if (res.ok) {
                                setLeads(leads.filter(l => l._id !== leadId));
                        }
                } catch (error) {
                        console.error('Failed to delete lead', error);
                }
        };

        const handleGlobalLeadStatusUpdate = async (leadId, newStatus) => {
                try {
                        const res = await authFetch(`${API_BASE}/api/global-leads/${leadId}/status`, {
                                method: 'PATCH',
                                body: JSON.stringify({ status: newStatus })
                        });
                        const data = await res.json();
                        if (res.ok && data.success) {
                                setGlobalLeads(globalLeads.map(lead =>
                                        lead._id === leadId ? { ...lead, status: newStatus } : lead
                                ));
                                toast.success(`Status updated to ${newStatus}`);
                        } else {
                                toast.error(data.message || 'Failed to update status');
                        }
                } catch (error) {
                        console.error('Error updating global lead status:', error);
                        toast.error('Failed to update status');
                }
        };

        const handleDeleteGlobalLead = async (id) => {
                if (!window.confirm('Are you sure you want to permanently delete this global lead?')) return;
                try {
                        const res = await authFetch(`${API_BASE}/api/global-leads/${id}`, { method: 'DELETE' });
                        if (res.ok) {
                                setGlobalLeads(globalLeads.filter(l => l._id !== id));
                                toast.success('Global lead deleted successfully');
                        }
                } catch (error) {
                        console.error('Error deleting global lead:', error);
                }
        };

        const generateWhatsAppLink = (lead) => {
                const maskedPhone = lead.phone && lead.phone.length >= 10
                        ? lead.phone.substring(0, 5) + "*****"
                        : lead.phone;

                const message = `🚀 *New Lead from UtsavMate!*
*Service:* ${lead.service}
*Location:* ${lead.city}
*Event Date:* ${new Date(lead.eventDate).toLocaleDateString()}
*Customer Name:* ${lead.name}
*Customer Contact:* ${maskedPhone}
👉 *Reply to this message if you are available and want to accept this booking!*`;

                const encodedMessage = encodeURIComponent(message);
                const waLink = `https://wa.me/?text=${encodedMessage}`;

                return { waLink, message };
        };

        const handleWhatsAppClick = async (lead) => {
                const { waLink } = generateWhatsAppLink(lead);
                window.open(waLink, '_blank');

                if (lead.status === 'Pending' || !lead.status) {
                        await handleGlobalLeadStatusUpdate(lead._id, 'Sent to Vendors');
                }
        };

        const handleLeadStatusUpdate = async (leadId, newStatus) => {
                if (newStatus === 'Confirmed') {
                        // Open ledger modal instead of direct API call
                        setLedgerTargetLeadId(leadId);
                        const existingLead = leads.find(l => l._id === leadId);
                        if (existingLead) {
                                setLedgerFormData({
                                        totalAmount: existingLead.totalAmount || '',
                                        tokenAdvancePaid: existingLead.tokenAdvancePaid || '',
                                        commissionKept: existingLead.commissionKept || '',
                                        paymentUtrNumber: existingLead.paymentUtrNumber || ''
                                });
                        } else {
                                setLedgerFormData({ totalAmount: '', tokenAdvancePaid: '', commissionKept: '', paymentUtrNumber: '' });
                        }
                        setLedgerModalOpen(true);
                        return; // Stop here, the modal will handle the API call
                }

                try {
                        const res = await authFetch(`${API_BASE}/api/leads/${leadId}`, {
                                method: 'PATCH',
                                body: JSON.stringify({ status: newStatus })
                        });

                        if (res.ok) {
                                setLeads(leads.map(l => l._id === leadId ? { ...l, status: newStatus } : l));
                                toast.success("Lead status updated to " + newStatus);
                        } else {
                                toast.error("Failed to update lead status");
                        }
                } catch (error) {
                        console.error("Error updating lead status:", error);
                        toast.error("Failed to update lead status");
                }
        };

        const handleLedgerSubmit = async (e) => {
                e.preventDefault();
                setIsSaving(true);

                try {
                        const payload = {
                                status: 'Confirmed',
                                totalAmount: Number(ledgerFormData.totalAmount),
                                tokenAdvancePaid: Number(ledgerFormData.tokenAdvancePaid),
                                commissionKept: Number(ledgerFormData.commissionKept),
                                vendorForwardedAmount: Number(ledgerFormData.tokenAdvancePaid) - Number(ledgerFormData.commissionKept),
                                paymentUtrNumber: ledgerFormData.paymentUtrNumber
                        };

                        const res = await authFetch(`${API_BASE}/api/leads/${ledgerTargetLeadId}`, {
                                method: 'PATCH',
                                body: JSON.stringify(payload)
                        });

                        if (res.ok) {
                                const updatedLead = await res.json();
                                setLeads(leads.map(l => {
                                        if (l._id === ledgerTargetLeadId) {
                                                const mergedVendorId = (typeof updatedLead.vendorId === 'string' && typeof l.vendorId === 'object' && l.vendorId._id === updatedLead.vendorId)
                                                        ? l.vendorId
                                                        : updatedLead.vendorId;
                                                return { ...l, ...updatedLead, vendorId: mergedVendorId };
                                        }
                                        return l;
                                }));
                                toast.success("Ledger saved and Booking Confirmed!");
                                setLedgerModalOpen(false);
                        } else {
                                toast.error("Failed to save ledger data");
                        }
                } catch (error) {
                        console.error('Error saving ledger:', error);
                        toast.error("Error saving ledger");
                } finally {
                        setIsSaving(false);
                }
        };

        const handleMessageStatusUpdate = async (messageId, newStatus) => {
                try {
                        const res = await authFetch(`${API_BASE}/api/contact/${messageId}/status`, {
                                method: 'PATCH',
                                body: JSON.stringify({ status: newStatus })
                        });
                        if (res.ok) {
                                setMessages(messages.map(m => m._id === messageId ? { ...m, status: newStatus } : m));
                        }
                } catch (error) {
                        console.error('Failed to update message status', error);
                }
        };

        const handleDeleteMessage = async (messageId) => {
                if (!window.confirm('Are you sure you want to permanently delete this message?')) return;
                try {
                        const res = await authFetch(`${API_BASE}/api/contact/${messageId}`, { method: 'DELETE' });
                        if (res.ok) {
                                setMessages(messages.filter(m => m._id !== messageId));
                        }
                } catch (error) {
                        console.error('Failed to delete message', error);
                }
        };

        const SidebarItem = ({ icon: Icon, label, id }) => (
                <button
                        onClick={() => {
                                setActiveTab(id);
                                setSidebarOpen(false);
                        }}
                        className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${activeTab === id
                                ? 'bg-blue-600 text-white'
                                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                                }`}
                >
                        <Icon size={20} />
                        <span className="font-medium">{label}</span>
                </button>
        );

        return (
                <>
                        <div className="flex h-screen bg-slate-100">
                                {/* Mobile Sidebar Overlay */}
                                {sidebarOpen && (
                                        <div
                                                className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
                                                onClick={() => setSidebarOpen(false)}
                                        />
                                )}

                                {/* Sidebar */}
                                <aside
                                        className={`fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                                                }`}
                                >
                                        <div className="h-full flex flex-col">
                                                <div className="p-6 border-b border-slate-800">
                                                        <div className="flex items-center gap-2.5 mb-2">
                                                                <span className="h-9 w-11 rounded-lg bg-[#1E2228] flex items-center justify-center border border-amber-500/25 overflow-hidden shrink-0">
                                                                        <img src="/logo.png" alt="UtsavMate" className="h-full w-full object-cover scale-110" />
                                                                </span>
                                                                <span className="text-xl font-bold text-white">Admin</span>
                                                        </div>
                                                        <p className="text-sm text-slate-400 mt-1">Welcome, Admin</p>
                                                </div>

                                                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                                                        <SidebarItem icon={LayoutDashboard} label="Dashboard" id="dashboard" />
                                                        <SidebarItem icon={Users} label="Manage Vendors" id="vendors" />
                                                        <SidebarItem icon={Archive} label="Archived Vendors" id="archived" />
                                                        <SidebarItem icon={FileText} label="Platform Leads" id="leads" />
                                                        <SidebarItem icon={Users} label="Global Leads" id="global-leads" />
                                                        <SidebarItem icon={MessageSquare} label="Customer Reviews" id="reviews" />
                                                        <SidebarItem icon={Mail} label="Contact Messages" id="messages" />
                                                </nav>

                                                <div className="p-4 border-t border-slate-800">
                                                        <button
                                                                onClick={handleLogout}
                                                                className="w-full flex items-center space-x-3 px-4 py-3 text-red-400 hover:bg-slate-800 hover:text-red-300 rounded-lg transition-colors"
                                                        >
                                                                <LogOut size={20} />
                                                                <span className="font-medium">Sign Out</span>
                                                        </button>
                                                </div>
                                        </div>
                                </aside>

                                {/* Main Content */}
                                <div className="flex-1 flex flex-col overflow-hidden">
                                        {/* Top Header */}
                                        <header className="bg-white shadow-sm h-16 flex items-center justify-between px-6 lg:px-8">
                                                <button
                                                        onClick={() => setSidebarOpen(true)}
                                                        className="lg:hidden text-slate-600 hover:text-slate-900"
                                                >
                                                        <Menu size={24} />
                                                </button>
                                                <div className="flex items-center space-x-4">
                                                        {/* Add header content if needed */}
                                                </div>
                                        </header>

                                        {/* Dashboard Content */}
                                        <main className="flex-1 overflow-y-auto p-6 lg:p-8">
                                                <div className="max-w-7xl mx-auto">
                                                        <div className="flex items-center justify-between mb-8">
                                                                <h1 className="text-2xl font-bold text-slate-900">
                                                                        {activeTab === 'dashboard' && 'Dashboard Overview'}
                                                                        {activeTab === 'vendors' && 'All Vendors'}
                                                                        {activeTab === 'archived' && 'Archived Vendors'}
                                                                        {activeTab === 'leads' && 'Platform Leads'}
                                                                        {activeTab === 'global-leads' && 'Global Lead Capture'}
                                                                        {activeTab === 'reviews' && 'Customer Reviews'}
                                                                        {activeTab === 'messages' && 'Contact Messages'}
                                                                </h1>
                                                                {isLoading && (
                                                                        <span className="inline-flex items-center gap-2 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-full">
                                                                                <Loader2 size={14} className="animate-spin" />
                                                                                Refreshing...
                                                                        </span>
                                                                )}
                                                        </div>

                                                        {activeTab === 'dashboard' && (
                                                                <div className="space-y-6">
                                                                        {/* Stats Cards */}
                                                                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                                                                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                                                                                        <h3 className="text-slate-500 text-sm font-medium uppercase">Total Vendors</h3>
                                                                                        <p className="text-3xl font-bold text-slate-900 mt-2">{vendors.length}</p>
                                                                                </div>
                                                                                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                                                                                        <h3 className="text-slate-500 text-sm font-medium uppercase">Pending Approvals</h3>
                                                                                        <p className="text-3xl font-bold text-blue-600 mt-2">{vendors.filter(v => !v.isVerified).length}</p>
                                                                                </div>
                                                                                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                                                                                        <h3 className="text-slate-500 text-sm font-medium uppercase">Global Leads</h3>
                                                                                        <p className="text-3xl font-bold text-amber-600 mt-2">{globalLeads.length}</p>
                                                                                </div>
                                                                                <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                                                                                        <h3 className="text-slate-500 text-sm font-medium uppercase">New Messages</h3>
                                                                                        <p className="text-3xl font-bold text-orange-600 mt-2">{messages.filter(m => m.status === 'New').length}</p>
                                                                                </div>
                                                                        </div>

                                                                        {/* Approvals Table */}
                                                                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                                                                                <div className="px-6 py-4 border-b border-slate-200">
                                                                                        <h3 className="text-lg font-semibold text-slate-900">New Vendor Approvals</h3>
                                                                                </div>
                                                                                <div className="overflow-x-auto">
                                                                                        <table className="min-w-full divide-y divide-slate-200">
                                                                                                <thead className="bg-slate-50">
                                                                                                        <tr>
                                                                                                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Vendor Name</th>
                                                                                                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Category</th>
                                                                                                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                                                                                                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                                                                                                                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                                                                                                        </tr>
                                                                                                </thead>
                                                                                                <tbody className="bg-white divide-y divide-slate-200">
                                                                                                        {vendors.filter(v => !v.isVerified).slice(0, 5).map((vendor) => (
                                                                                                                <tr key={vendor._id}>
                                                                                                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{vendor.businessName}</td>
                                                                                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{vendor.serviceCategory}</td>
                                                                                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{new Date(vendor.createdAt).toLocaleDateString()}</td>
                                                                                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                                                                                                <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-yellow-100 text-yellow-800">
                                                                                                                                        Pending
                                                                                                                                </span>
                                                                                                                        </td>
                                                                                                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                                                                                                <div className="flex justify-end space-x-2">
                                                                                                                                        <button
                                                                                                                                                onClick={() => handleVendorVerification(vendor._id, true)}
                                                                                                                                                className="text-green-600 hover:text-green-900 bg-green-50 hover:bg-green-100 p-1 rounded transition-colors"
                                                                                                                                                title="Approve"
                                                                                                                                        >
                                                                                                                                                <CheckCircle size={20} />
                                                                                                                                        </button>
                                                                                                                                        <button
                                                                                                                                                onClick={() => handleDeleteVendor(vendor._id)}
                                                                                                                                                className="text-red-500 hover:text-red-700 bg-red-50 hover:bg-red-100 p-1 rounded transition-colors"
                                                                                                                                                title="Reject / Delete"
                                                                                                                                        >
                                                                                                                                                <Trash2 size={20} />
                                                                                                                                        </button>
                                                                                                                                </div>
                                                                                                                        </td>
                                                                                                                </tr>
                                                                                                        ))}
                                                                                                </tbody>
                                                                                        </table>
                                                                                        {vendors.filter(v => !v.isVerified).length === 0 && (
                                                                                                <div className="p-6 text-center text-slate-500">
                                                                                                        No pending approvals
                                                                                                </div>
                                                                                        )}
                                                                                </div>
                                                                        </div>
                                                                </div>
                                                        )}

                                                        {activeTab === 'vendors' && (() => {
                                                                const filteredVendors = vendors.filter(vendor => {
                                                                        const searchLower = searchQuery.toLowerCase();
                                                                        const matchesSearch =
                                                                                vendor.businessName?.toLowerCase().includes(searchLower) ||
                                                                                vendor.phone?.includes(searchQuery);

                                                                        let matchesStatus = true;
                                                                        if (statusFilter === 'Pending') matchesStatus = !vendor.isVerified;
                                                                        if (statusFilter === 'Verified') matchesStatus = vendor.isVerified;

                                                                        return matchesSearch && matchesStatus;
                                                                });

                                                                return (
                                                                        <div className="flex flex-col gap-6">
                                                                                {/* Search & Filter Bar */}
                                                                                <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                                                                                        <div className="relative w-full sm:w-96">
                                                                                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                                                                                <input
                                                                                                        type="text"
                                                                                                        placeholder="Search by business name or phone..."
                                                                                                        value={searchQuery}
                                                                                                        onChange={(e) => setSearchQuery(e.target.value)}
                                                                                                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                                                                                                />
                                                                                        </div>
                                                                                        <div className="flex items-center gap-2 w-full sm:w-auto">
                                                                                                <Filter className="text-slate-400" size={20} />
                                                                                                <select
                                                                                                        value={statusFilter}
                                                                                                        onChange={(e) => setStatusFilter(e.target.value)}
                                                                                                        className="w-full sm:w-auto px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                                                                                                >
                                                                                                        <option value="All">All Statuses</option>
                                                                                                        <option value="Pending">Pending</option>
                                                                                                        <option value="Verified">Verified</option>
                                                                                                </select>
                                                                                                <button
                                                                                                        onClick={() => setAddVendorModalOpen(true)}
                                                                                                        className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all active:scale-95 shadow-sm ml-2 whitespace-nowrap"
                                                                                                >
                                                                                                        <Plus size={18} /> Add New Vendor
                                                                                                </button>
                                                                                        </div>
                                                                                </div>

                                                                                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                                                                                        <div className="overflow-x-auto">
                                                                                                <table className="min-w-full divide-y divide-slate-200">
                                                                                                        <thead className="bg-slate-50">
                                                                                                                <tr>
                                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Business Name</th>
                                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Owner / Phone</th>
                                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Category</th>
                                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                                                                                                                        <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                                                                                                                </tr>
                                                                                                        </thead>
                                                                                                        <tbody className="bg-white divide-y divide-slate-200">
                                                                                                                {filteredVendors.map((vendor) => (
                                                                                                                        <tr key={vendor._id}>
                                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{vendor.businessName}</td>
                                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{vendor.ownerName} <br /> <span className="text-xs">{vendor.phone}</span></td>
                                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{vendor.serviceCategory}</td>
                                                                                                                                <td className="px-6 py-4 whitespace-nowrap">
                                                                                                                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${vendor.isVerified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                                                                                                                {vendor.isVerified ? 'Verified' : 'Pending'}
                                                                                                                                        </span>
                                                                                                                                </td>
                                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                                                                                                        <div className="flex justify-end items-center space-x-2">
                                                                                                                                                <button
                                                                                                                                                        onClick={() => handleVendorVerification(vendor._id, !vendor.isVerified)}
                                                                                                                                                        className={`text-xs px-3 py-1.5 rounded transition-colors ${vendor.isVerified ? 'text-amber-600 bg-amber-50 hover:bg-amber-100 border border-amber-200' : 'text-green-600 bg-green-50 hover:bg-green-100 border border-green-200'}`}
                                                                                                                                                >
                                                                                                                                                        {vendor.isVerified ? 'Revoke Verification' : 'Verify'}
                                                                                                                                                </button>
                                                                                                                                                <button
                                                                                                                                                        onClick={() => handleViewClick(vendor)}
                                                                                                                                                        className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded transition-colors"
                                                                                                                                                        title="View Vendor"
                                                                                                                                                >
                                                                                                                                                        <Eye size={16} />
                                                                                                                                                </button>
                                                                                                                                                <button
                                                                                                                                                        onClick={() => handleEditClick(vendor)}
                                                                                                                                                        className="p-1.5 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded transition-colors"
                                                                                                                                                        title="Edit Vendor"
                                                                                                                                                >
                                                                                                                                                        <Edit2 size={16} />
                                                                                                                                                </button>
                                                                                                                                                <button
                                                                                                                                                        onClick={() => handleSoftDelete(vendor._id)}
                                                                                                                                                        className="p-1.5 text-slate-600 bg-slate-100 hover:bg-slate-200 rounded transition-colors"
                                                                                                                                                        title="Archive Vendor"
                                                                                                                                                >
                                                                                                                                                        <Archive size={16} />
                                                                                                                                                </button>
                                                                                                                                                <button
                                                                                                                                                        onClick={() => handleDeleteVendor(vendor._id)}
                                                                                                                                                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded transition-colors"
                                                                                                                                                        title="Delete Vendor"
                                                                                                                                                >
                                                                                                                                                        <Trash2 size={16} />
                                                                                                                                                </button>
                                                                                                                                        </div>
                                                                                                                                </td>
                                                                                                                        </tr>
                                                                                                                ))}
                                                                                                        </tbody>
                                                                                                </table>
                                                                                                {filteredVendors.length === 0 && (
                                                                                                        <div className="p-6 text-center text-slate-500">No vendors found</div>
                                                                                                )}
                                                                                        </div>
                                                                                </div>
                                                                        </div>
                                                                );
                                                        })()}

                                                        {activeTab === 'archived' && (
                                                                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                                                                        <div className="overflow-x-auto">
                                                                                <table className="min-w-full divide-y divide-slate-200">
                                                                                        <thead className="bg-slate-50">
                                                                                                <tr>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Business Name</th>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Owner / Phone</th>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Category</th>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                                                                                                        <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                                                                                                </tr>
                                                                                        </thead>
                                                                                        <tbody className="bg-white divide-y divide-slate-200">
                                                                                                {archivedVendors.map((vendor) => (
                                                                                                        <tr key={vendor._id}>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{vendor.businessName}</td>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{vendor.ownerName} <br /> <span className="text-xs">{vendor.phone}</span></td>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{vendor.serviceCategory}</td>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap">
                                                                                                                        <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-slate-100 text-slate-800">
                                                                                                                                Archived
                                                                                                                        </span>
                                                                                                                </td>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                                                                                        <div className="flex justify-end items-center space-x-2">
                                                                                                                                <button
                                                                                                                                        onClick={() => handleRestoreVendor(vendor._id)}
                                                                                                                                        className="p-1.5 text-blue-600 bg-blue-50 hover:bg-blue-100 rounded transition-colors"
                                                                                                                                        title="Restore Vendor"
                                                                                                                                >
                                                                                                                                        <RefreshCw size={16} />
                                                                                                                                </button>
                                                                                                                                <button
                                                                                                                                        onClick={() => handleDeleteVendor(vendor._id)}
                                                                                                                                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded transition-colors"
                                                                                                                                        title="Permanently Delete"
                                                                                                                                >
                                                                                                                                        <Trash2 size={16} />
                                                                                                                                </button>
                                                                                                                        </div>
                                                                                                                </td>
                                                                                                        </tr>
                                                                                                ))}
                                                                                        </tbody>
                                                                                </table>
                                                                                {archivedVendors.length === 0 && (
                                                                                        <div className="p-6 text-center text-slate-500">No archived vendors found</div>
                                                                                )}
                                                                        </div>
                                                                </div>
                                                        )}

                                                        {activeTab === 'leads' && (
                                                                <div className="space-y-4">
                                                                        {/* Leads Filter Bar */}
                                                                        <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row gap-4 items-center justify-between">
                                                                                <div className="relative w-full md:w-96">
                                                                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
                                                                                        <input
                                                                                                type="text"
                                                                                                placeholder="Search by customer, phone or vendor..."
                                                                                                value={leadSearchQuery}
                                                                                                onChange={(e) => setLeadSearchQuery(e.target.value)}
                                                                                                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
                                                                                        />
                                                                                </div>

                                                                                <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                                                                                        <div className="flex items-center gap-2 flex-1 md:flex-none">
                                                                                                <Filter className="text-slate-400" size={18} />
                                                                                                <select
                                                                                                        value={leadStatusFilter}
                                                                                                        onChange={(e) => setLeadStatusFilter(e.target.value)}
                                                                                                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm bg-white"
                                                                                                >
                                                                                                        <option value="All">All Statuses</option>
                                                                                                        <option value="Pending">Pending</option>
                                                                                                        <option value="Accepted">Accepted</option>
                                                                                                        <option value="Confirmed">Confirmed</option>
                                                                                                        <option value="Negotiating">Negotiating</option>
                                                                                                        <option value="Declined">Declined</option>
                                                                                                        <option value="Lost">Lost</option>
                                                                                                </select>
                                                                                        </div>

                                                                                        <div className="flex items-center gap-2 flex-1 md:flex-none">
                                                                                                <span className="text-sm text-slate-500 whitespace-nowrap">Sort:</span>
                                                                                                <select
                                                                                                        value={leadSortOrder}
                                                                                                        onChange={(e) => setLeadSortOrder(e.target.value)}
                                                                                                        className="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm bg-white"
                                                                                                >
                                                                                                        <option value="newest">Newest First</option>
                                                                                                        <option value="oldest">Oldest First</option>
                                                                                                </select>
                                                                                        </div>
                                                                                </div>
                                                                        </div>

                                                                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                                                                                <div className="overflow-x-auto">
                                                                                        <table className="min-w-full divide-y divide-slate-200">
                                                                                                <thead className="bg-slate-50">
                                                                                                        <tr>
                                                                                                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                                                                                                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Customer Name</th>
                                                                                                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Phone / Event Date</th>
                                                                                                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Vendor</th>
                                                                                                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                                                                                                                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                                                                                                        </tr>
                                                                                                </thead>
                                                                                                <tbody className="bg-white divide-y divide-slate-200">
                                                                                                        {filteredAndSortedLeads.map((lead) => (
                                                                                                                <tr key={lead._id}>
                                                                                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{new Date(lead.createdAt).toLocaleDateString()}</td>
                                                                                                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{lead.customerName}</td>
                                                                                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{lead.customerPhone} <br /> <span className="text-xs">{new Date(lead.eventDate).toLocaleDateString()}</span></td>
                                                                                                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                                                                                                                {lead.vendorId ? (
                                                                                                                                        <>
                                                                                                                                                <span className="font-medium text-slate-800">{lead.vendorId.businessName}</span><br />
                                                                                                                                                <span className="text-xs">{lead.vendorId.serviceCategory}</span>
                                                                                                                                        </>
                                                                                                                                ) : 'Unknown Vendor'}
                                                                                                                        </td>
                                                                                                                        <td className="px-6 py-4 whitespace-nowrap">
                                                                                                                                <select
                                                                                                                                        value={lead.status}
                                                                                                                                        onChange={(e) => handleLeadStatusUpdate(lead._id, e.target.value)}
                                                                                                                                        className={`text-xs font-semibold rounded-full px-2 py-1 outline-none cursor-pointer appearance-none ${lead.status === 'Accepted' || lead.status === 'Confirmed' ? 'bg-green-100 text-green-800' :
                                                                                                                                                lead.status === 'Declined' || lead.status === 'Lost' ? 'bg-red-100 text-red-800' :
                                                                                                                                                        'bg-yellow-100 text-yellow-800'
                                                                                                                                                }`}
                                                                                                                                        style={{ paddingRight: '1rem' }}
                                                                                                                                >
                                                                                                                                        {['Pending', 'Accepted', 'Negotiating', 'Confirmed', 'Closed', 'Lost'].map(status => (
                                                                                                                                                <option key={status} value={status}>{status}</option>
                                                                                                                                        ))}
                                                                                                                                </select>
                                                                                                                        </td>
                                                                                                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                                                                                                <div className="flex justify-end space-x-2">
                                                                                                                                        {(lead.status === 'Accepted' || lead.status === 'Confirmed') && (
                                                                                                                                                <>
                                                                                                                                                        <button
                                                                                                                                                                onClick={() => { setSelectedReceiptLead(lead); setReceiptModalOpen(true); }}
                                                                                                                                                                className="p-1.5 px-3 text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors font-semibold flex items-center space-x-1"
                                                                                                                                                                title="Generate Receipt"
                                                                                                                                                        >
                                                                                                                                                                <span className="text-xs">🧾 Receipt</span>
                                                                                                                                                        </button>
                                                                                                                                                        <button
                                                                                                                                                                onClick={() => { setSelectedSlipLead(lead); setVendorSlipModalOpen(true); }}
                                                                                                                                                                className="p-1.5 px-3 text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition-colors font-semibold flex items-center space-x-1"
                                                                                                                                                                title="Generate Vendor Duty Slip"
                                                                                                                                                        >
                                                                                                                                                                <span className="text-xs">📋 Vendor Slip</span>
                                                                                                                                                        </button>
                                                                                                                                                </>
                                                                                                                                        )}
                                                                                                                                        <button
                                                                                                                                                onClick={() => handleDeleteLead(lead._id)}
                                                                                                                                                className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded transition-colors inline-block"
                                                                                                                                                title="Delete Lead"
                                                                                                                                        >
                                                                                                                                                <Trash2 size={18} />
                                                                                                                                        </button>
                                                                                                                                </div>
                                                                                                                        </td>
                                                                                                                </tr>
                                                                                                        ))}
                                                                                                </tbody>
                                                                                        </table>
                                                                                        {filteredAndSortedLeads.length === 0 && (
                                                                                                <div className="p-6 text-center text-slate-500">No leads found matching your criteria</div>
                                                                                        )}
                                                                                </div>
                                                                        </div>
                                                                </div>
                                                        )}

                                                        {activeTab === 'global-leads' && (
                                                                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                                                                        <div className="overflow-x-auto">
                                                                                <table className="min-w-full divide-y divide-slate-200">
                                                                                        <thead className="bg-slate-50">
                                                                                                <tr>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Customer</th>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Service</th>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">City / Event Date</th>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                                                                                                        <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                                                                                                </tr>
                                                                                        </thead>
                                                                                        <tbody className="bg-white divide-y divide-slate-200">
                                                                                                {globalLeads.map((lead) => (
                                                                                                        <tr key={lead._id}>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                                                                                                        {new Date(lead.createdAt).toLocaleDateString()}
                                                                                                                </td>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                                                                                        <div className="font-medium text-slate-900">{lead.name}</div>
                                                                                                                        <div className="text-slate-500 text-xs">{lead.phone}</div>
                                                                                                                </td>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                                                                                        <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-amber-100 text-amber-800">
                                                                                                                                {lead.service}
                                                                                                                        </span>
                                                                                                                </td>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                                                                                                        {lead.city}{lead.budget ? ` · ${lead.budget}` : ''} <br />
                                                                                                                        <span className="text-xs">{lead.eventDate ? new Date(lead.eventDate).toLocaleDateString() : 'Date not fixed'}</span>
                                                                                                                </td>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                                                                                        <select
                                                                                                                                value={lead.status || 'Pending'}
                                                                                                                                onChange={(e) => handleGlobalLeadStatusUpdate(lead._id, e.target.value)}
                                                                                                                                className={`text-xs font-semibold px-2.5 py-1 rounded-full border-none cursor-pointer focus:ring-2 focus:ring-offset-1 ${(lead.status === 'Pending' || !lead.status) ? 'bg-slate-100 text-slate-800' :
                                                                                                                                        lead.status === 'Sent to Vendors' ? 'bg-blue-100 text-blue-800' :
                                                                                                                                                lead.status === 'Vendor Accepted' ? 'bg-green-100 text-green-800' :
                                                                                                                                                        'bg-red-100 text-red-800'
                                                                                                                                        }`}
                                                                                                                        >
                                                                                                                                <option value="Pending">Pending</option>
                                                                                                                                <option value="Sent to Vendors">Sent to Vendors</option>
                                                                                                                                <option value="Vendor Accepted">Vendor Accepted</option>
                                                                                                                                <option value="Closed">Closed</option>
                                                                                                                        </select>
                                                                                                                </td>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                                                                                        <div className="flex justify-end space-x-2">
                                                                                                                                <button
                                                                                                                                        onClick={() => handleWhatsAppClick(lead)}
                                                                                                                                        className="p-1.5 text-green-600 bg-green-50 hover:bg-green-100 rounded transition-colors"
                                                                                                                                        title="Forward to Vendor"
                                                                                                                                >
                                                                                                                                        <MessageCircle size={18} />
                                                                                                                                </button>
                                                                                                                                <button
                                                                                                                                        onClick={() => handleDeleteGlobalLead(lead._id)}
                                                                                                                                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded transition-colors"
                                                                                                                                        title="Delete Lead"
                                                                                                                                >
                                                                                                                                        <Trash2 size={18} />
                                                                                                                                </button>
                                                                                                                        </div>
                                                                                                                </td>
                                                                                                        </tr>
                                                                                                ))}
                                                                                        </tbody>
                                                                                </table>
                                                                                {globalLeads.length === 0 && (
                                                                                        <div className="p-6 text-center text-slate-500">No global leads captured yet</div>
                                                                                )}
                                                                        </div>
                                                                </div>
                                                        )}

                                                        {activeTab === 'reviews' && (
                                                                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                                                                        <div className="overflow-x-auto">
                                                                                <table className="min-w-full divide-y divide-slate-200">
                                                                                        <thead className="bg-slate-50">
                                                                                                <tr>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Customer</th>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Vendor</th>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Review</th>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                                                                                                        <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                                                                                                </tr>
                                                                                        </thead>
                                                                                        <tbody className="bg-white divide-y divide-slate-200">
                                                                                                {reviews.map((review) => (
                                                                                                        <tr key={review._id}>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                                                                                                        {new Date(review.createdAt).toLocaleDateString()}
                                                                                                                </td>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                                                                                        <div className="font-medium text-slate-900">{review.customerName}</div>
                                                                                                                        <div className="text-slate-500 text-xs">{review.customerEmail}</div>
                                                                                                                </td>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                                                                                        {review.vendorId ? (
                                                                                                                                <>
                                                                                                                                        <span className="font-medium text-slate-800">{review.vendorId.businessName}</span><br />
                                                                                                                                        <span className="text-xs text-slate-500">{review.vendorId.serviceCategory}</span>
                                                                                                                                </>
                                                                                                                        ) : <span className="text-slate-400">Vendor Deleted</span>}
                                                                                                                </td>
                                                                                                                <td className="px-6 py-4 text-sm text-slate-600 max-w-xs">
                                                                                                                        <div className="flex items-center text-amber-500 mb-1 text-xs">
                                                                                                                                {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                                                                                                                        </div>
                                                                                                                        <p className="truncate" title={review.comment}>{review.comment}</p>
                                                                                                                </td>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap">
                                                                                                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${review.isApproved ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                                                                                                {review.isApproved ? 'Approved' : 'Pending'}
                                                                                                                        </span>
                                                                                                                </td>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                                                                                        <div className="flex justify-end space-x-2">
                                                                                                                                <button
                                                                                                                                        onClick={() => handleReviewApproval(review._id, !review.isApproved)}
                                                                                                                                        className={`p-1.5 rounded transition-colors ${review.isApproved ? 'text-amber-600 bg-amber-50 hover:bg-amber-100' : 'text-green-600 bg-green-50 hover:bg-green-100'}`}
                                                                                                                                        title={review.isApproved ? 'Revoke Approval' : 'Approve Review'}
                                                                                                                                >
                                                                                                                                        {review.isApproved ? <XCircle size={18} /> : <CheckCircle size={18} />}
                                                                                                                                </button>
                                                                                                                                <button
                                                                                                                                        onClick={() => handleDeleteReview(review._id)}
                                                                                                                                        className="p-1.5 text-red-600 bg-red-50 hover:bg-red-100 rounded transition-colors"
                                                                                                                                        title="Permanently Delete"
                                                                                                                                >
                                                                                                                                        <Trash2 size={18} />
                                                                                                                                </button>
                                                                                                                        </div>
                                                                                                                </td>
                                                                                                        </tr>
                                                                                                ))}
                                                                                        </tbody>
                                                                                </table>
                                                                                {reviews.length === 0 && (
                                                                                        <div className="p-6 text-center text-slate-500">No reviews found</div>
                                                                                )}
                                                                        </div>
                                                                </div>
                                                        )}

                                                        {activeTab === 'messages' && (
                                                                <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                                                                        <div className="overflow-x-auto">
                                                                                <table className="min-w-full divide-y divide-slate-200">
                                                                                        <thead className="bg-slate-50">
                                                                                                <tr>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Sender</th>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Message</th>
                                                                                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                                                                                                        <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                                                                                                </tr>
                                                                                        </thead>
                                                                                        <tbody className="bg-white divide-y divide-slate-200">
                                                                                                {messages.map((message) => (
                                                                                                        <tr key={message._id}>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                                                                                                        {new Date(message.createdAt).toLocaleDateString()}
                                                                                                                </td>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                                                                                        <div className="font-medium text-slate-900">{message.name}</div>
                                                                                                                        <div className="text-slate-500 text-xs">{message.email}</div>
                                                                                                                        <div className="text-slate-500 text-xs">{message.mobile}</div>
                                                                                                                </td>
                                                                                                                <td className="px-6 py-4 text-sm text-slate-600 max-w-sm">
                                                                                                                        <p className="truncate" title={message.message}>{message.message}</p>
                                                                                                                </td>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap">
                                                                                                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                                                                                                                        ${message.status === 'New' ? 'bg-orange-100 text-orange-800' :
                                                                                                                                        message.status === 'Resolved' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                                                                                                                                {message.status}
                                                                                                                        </span>
                                                                                                                </td>
                                                                                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                                                                                        <div className="flex justify-end space-x-2">
                                                                                                                                <select
                                                                                                                                        value={message.status}
                                                                                                                                        onChange={(e) => handleMessageStatusUpdate(message._id, e.target.value)}
                                                                                                                                        className="text-xs border-slate-200 rounded text-slate-600 bg-slate-50 p-1"
                                                                                                                                >
                                                                                                                                        <option value="New">New</option>
                                                                                                                                        <option value="Read">Read</option>
                                                                                                                                        <option value="Resolved">Resolved</option>
                                                                                                                                </select>
                                                                                                                                <button
                                                                                                                                        onClick={() => handleDeleteMessage(message._id)}
                                                                                                                                        className="p-1 text-red-600 bg-red-50 hover:bg-red-100 rounded transition-colors"
                                                                                                                                        title="Permanently Delete"
                                                                                                                                >
                                                                                                                                        <Trash2 size={16} />
                                                                                                                                </button>
                                                                                                                        </div>
                                                                                                                </td>
                                                                                                        </tr>
                                                                                                ))}
                                                                                        </tbody>
                                                                                </table>
                                                                                {messages.length === 0 && (
                                                                                        <div className="p-6 text-center text-slate-500">No contact messages found</div>
                                                                                )}
                                                                        </div>
                                                                </div>
                                                        )}
                                                </div>
                                        </main>
                                </div>
                        </div>

                        {/* View Modal */}
                        {
                                viewingVendor && (
                                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                                                <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity" onClick={() => setViewingVendor(null)}></div>
                                                <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden relative z-10">
                                                        <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50">
                                                                <h3 className="text-lg font-bold text-slate-900">Vendor Details</h3>
                                                                <button onClick={() => setViewingVendor(null)} className="text-slate-400 hover:text-slate-600 bg-white p-1 rounded-full shadow-sm">
                                                                        <X size={20} />
                                                                </button>
                                                        </div>
                                                        <div className="p-6 space-y-4 text-sm">
                                                                <div>
                                                                        <p className="text-slate-500 uppercase text-xs font-semibold mb-1">Business Name</p>
                                                                        <p className="font-medium text-slate-900 text-base">{viewingVendor.businessName}</p>
                                                                </div>
                                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                                        <div>
                                                                                <p className="text-slate-500 uppercase text-xs font-semibold mb-1">Owner Name</p>
                                                                                <p className="font-medium text-slate-900">{viewingVendor.ownerName}</p>
                                                                        </div>
                                                                        <div>
                                                                                <p className="text-slate-500 uppercase text-xs font-semibold mb-1">Phone Number</p>
                                                                                <p className="font-medium text-slate-900">{viewingVendor.phone}</p>
                                                                        </div>
                                                                </div>
                                                                <div>
                                                                        <p className="text-slate-500 uppercase text-xs font-semibold mb-1">Service Category</p>
                                                                        <span className="inline-block bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-medium">
                                                                                {viewingVendor.serviceCategory || 'N/A'}
                                                                        </span>
                                                                </div>

                                                                {viewingVendor.serviceCategory === 'Car & Vehicle Rent' && (
                                                                        <div className="bg-blue-50 p-3 rounded-lg border border-blue-100 space-y-2">
                                                                                <p className="text-blue-800 font-bold text-xs uppercase tracking-wider flex items-center gap-2">
                                                                                        <Car size={14} /> Vehicle Information
                                                                                </p>
                                                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs">
                                                                                        <div>
                                                                                                <p className="text-blue-600/70 font-medium">Name</p>
                                                                                                <p className="text-blue-900 font-bold">{viewingVendor.primaryVehicleName || 'N/A'}</p>
                                                                                        </div>
                                                                                        <div>
                                                                                                <p className="text-blue-600/70 font-medium">Type</p>
                                                                                                <p className="text-blue-900 font-bold">{viewingVendor.vehicleType || 'N/A'}</p>
                                                                                        </div>
                                                                                        {viewingVendor.vehicleDetails && (
                                                                                                <>
                                                                                                        <div>
                                                                                                                <p className="text-blue-600/70 font-medium">Seating</p>
                                                                                                                <p className="text-blue-900 font-bold">{viewingVendor.vehicleDetails.seatingCapacity}</p>
                                                                                                        </div>
                                                                                                        <div>
                                                                                                                <p className="text-blue-600/70 font-medium">AC</p>
                                                                                                                <p className="text-blue-900 font-bold">{viewingVendor.vehicleDetails.acAvailable}</p>
                                                                                                        </div>
                                                                                                        <div>
                                                                                                                <p className="text-blue-600/70 font-medium">Driver</p>
                                                                                                                <p className="text-blue-900 font-bold">{viewingVendor.vehicleDetails.driverIncluded}</p>
                                                                                                        </div>
                                                                                                        <div>
                                                                                                                <p className="text-blue-600/70 font-medium">Decoration</p>
                                                                                                                <p className="text-blue-900 font-bold">{viewingVendor.vehicleDetails.decorationPolicy}</p>
                                                                                                        </div>
                                                                                                </>
                                                                                        )}
                                                                                </div>
                                                                        </div>
                                                                )}

                                                                <div>
                                                                        <p className="text-slate-500 uppercase text-xs font-semibold mb-1">Verification Status</p>
                                                                        <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${viewingVendor.isVerified ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                                                {viewingVendor.isVerified ? 'Verified' : 'Pending Review'}
                                                                        </span>
                                                                </div>
                                                        </div>
                                                        <div className="p-4 border-t border-slate-100 flex justify-end bg-slate-50">
                                                                <button
                                                                        onClick={() => setViewingVendor(null)}
                                                                        className="px-4 py-2 text-sm font-medium text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
                                                                >
                                                                        Close
                                                                </button>
                                                        </div>
                                                </div>
                                        </div>
                                )
                        }

                        {/* Edit Slide-over */}
                        {
                                editingVendor && (
                                        <div className="fixed inset-0 z-50 overflow-hidden">
                                                <div
                                                        className="absolute inset-0 bg-black bg-opacity-50 transition-opacity"
                                                        onClick={() => setEditingVendor(null)}
                                                />
                                                <div className="fixed inset-y-0 right-0 max-w-2xl w-full flex">
                                                        <div className="w-full h-full bg-white shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out z-10">
                                                                <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-white shadow-sm z-20">
                                                                        <h3 className="text-lg font-bold text-slate-900">Edit Vendor Profile</h3>
                                                                        <button onClick={() => setEditingVendor(null)} className="text-slate-400 hover:text-slate-600 bg-slate-50 p-1.5 rounded-full transition-colors">
                                                                                <X size={20} />
                                                                        </button>
                                                                </div>
                                                                <form onSubmit={handleSaveEdit} className="flex-1 overflow-y-auto p-6 space-y-6">
                                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                                                <div>
                                                                                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Business Name</label>
                                                                                        <input
                                                                                                type="text"
                                                                                                value={editFormData.businessName}
                                                                                                onChange={(e) => setEditFormData({ ...editFormData, businessName: e.target.value })}
                                                                                                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-shadow"
                                                                                                required
                                                                                        />
                                                                                </div>
                                                                                <div>
                                                                                        <div className="flex justify-between items-center mb-1.5">
                                                                                                <label className="text-sm font-medium text-slate-700">Base Price (₹)</label>
                                                                                                {editFormData.serviceCategory === "Marriage Hall / Lawn" && (
                                                                                                        <select
                                                                                                                value={editFormData.pricingType || "Fixed"}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, pricingType: e.target.value })}
                                                                                                                className="text-[10px] font-bold bg-rose-50 text-rose-600 border border-rose-200 rounded-lg px-2 py-1 focus:ring-0 cursor-pointer"
                                                                                                        >
                                                                                                                <option value="Venue Rent Only">Venue Rent Only</option>
                                                                                                                <option value="Per Plate">Per Plate</option>
                                                                                                                <option value="Complete Package">Complete Package</option>
                                                                                                        </select>
                                                                                                )}
                                                                                        </div>
                                                                                        {editFormData.pricingType === "Per Plate" ? (
                                                                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 animate-in fade-in slide-in-from-top-1">
                                                                                                        <div>
                                                                                                                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 px-1 flex items-center gap-1">
                                                                                                                        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> Veg Price
                                                                                                                </label>
                                                                                                                <input
                                                                                                                        type="number"
                                                                                                                        min="0"
                                                                                                                        onWheel={preventWheelNumberChange}
                                                                                                                        onKeyDown={preventNegativeNumberKeys}
                                                                                                                        value={editFormData.vegPlatePrice}
                                                                                                                        onChange={(e) => setEditFormData({ ...editFormData, vegPlatePrice: sanitizeNonNegativeNumber(e.target.value) })}
                                                                                                                        className="w-full px-3 py-2 border border-green-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
                                                                                                                        placeholder="Veg ₹"
                                                                                                                />
                                                                                                        </div>
                                                                                                        <div>
                                                                                                                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 px-1 flex items-center gap-1">
                                                                                                                        <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span> Non-Veg
                                                                                                                </label>
                                                                                                                <input
                                                                                                                        type="number"
                                                                                                                        min="0"
                                                                                                                        onWheel={preventWheelNumberChange}
                                                                                                                        onKeyDown={preventNegativeNumberKeys}
                                                                                                                        value={editFormData.nonVegPlatePrice}
                                                                                                                        onChange={(e) => setEditFormData({ ...editFormData, nonVegPlatePrice: sanitizeNonNegativeNumber(e.target.value) })}
                                                                                                                        className="w-full px-3 py-2 border border-red-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 text-sm"
                                                                                                                        placeholder="Non-Veg ₹"
                                                                                                                />
                                                                                                        </div>
                                                                                                </div>
                                                                                        ) : (
                                                                                                <input
                                                                                                        type="number"
                                                                                                        min="0"
                                                                                                        onWheel={preventWheelNumberChange}
                                                                                                        onKeyDown={preventNegativeNumberKeys}
                                                                                                        value={editFormData.pricingStartingAt}
                                                                                                        onChange={(e) => setEditFormData({ ...editFormData, pricingStartingAt: sanitizeNonNegativeNumber(e.target.value) })}
                                                                                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-shadow"
                                                                                                        required
                                                                                                />
                                                                                        )}
                                                                                        {editFormData.serviceCategory === "Marriage Hall / Lawn" && (
                                                                                                <p className="text-[10px] text-slate-500 mt-1 italic">
                                                                                                        {editFormData.pricingType === "Venue Rent Only" && "*(Only venue booking, catering extra)"}
                                                                                                        {editFormData.pricingType === "Per Plate" && "*(Price per person, including food)"}
                                                                                                        {editFormData.pricingType === "Complete Package" && "*(Includes venue, food & basic decor)"}
                                                                                                </p>
                                                                                        )}
                                                                                </div>
                                                                        </div>

                                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                                                <div>
                                                                                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Owner Name</label>
                                                                                        <input
                                                                                                type="text"
                                                                                                value={editFormData.ownerName}
                                                                                                onChange={(e) => setEditFormData({ ...editFormData, ownerName: e.target.value })}
                                                                                                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-shadow"
                                                                                                required
                                                                                        />
                                                                                </div>
                                                                                <div>
                                                                                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone Number</label>
                                                                                        <input
                                                                                                type="text"
                                                                                                value={editFormData.phone}
                                                                                                onChange={(e) => setEditFormData({ ...editFormData, phone: e.target.value })}
                                                                                                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-shadow"
                                                                                                required
                                                                                        />
                                                                                </div>
                                                                        </div>

                                                                        <div>
                                                                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Category</label>
                                                                                <select
                                                                                        value={editFormData.serviceCategory}
                                                                                        onChange={(e) => setEditFormData({ ...editFormData, serviceCategory: e.target.value })}
                                                                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white transition-shadow"
                                                                                        required
                                                                                >
                                                                                        <option value="">Select Category</option>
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

                                                                        {editFormData.serviceCategory === 'Car & Vehicle Rent' && (
                                                                                <>
                                                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200 animate-in fade-in slide-in-from-top-1">
                                                                                                <div>
                                                                                                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Primary Vehicle Name</label>
                                                                                                        <input
                                                                                                                type="text"
                                                                                                                value={editFormData.primaryVehicleName}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, primaryVehicleName: e.target.value })}
                                                                                                                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                                                                                                                placeholder="e.g. Scorpio S11"
                                                                                                        />
                                                                                                </div>
                                                                                                <div>
                                                                                                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Vehicle Type</label>
                                                                                                        <select
                                                                                                                value={editFormData.vehicleType}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, vehicleType: e.target.value })}
                                                                                                                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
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
                                                                                                <div>
                                                                                                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Seating Capacity</label>
                                                                                                        <select
                                                                                                                value={editFormData.vehicleDetails?.seatingCapacity || '5 Seater'}
                                                                                                                onChange={(e) => setEditFormData({
                                                                                                                        ...editFormData,
                                                                                                                        vehicleDetails: { ...editFormData.vehicleDetails, seatingCapacity: e.target.value }
                                                                                                                })}
                                                                                                                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                                                                                                        >
                                                                                                                <option value="4 Seater">4 Seater</option>
                                                                                                                <option value="5 Seater">5 Seater</option>
                                                                                                                <option value="7 Seater">7 Seater</option>
                                                                                                                <option value="8+ Seater">8+ Seater</option>
                                                                                                        </select>
                                                                                                </div>
                                                                                                <div>
                                                                                                        <label className="block text-sm font-medium text-slate-700 mb-1.5">AC / Non-AC</label>
                                                                                                        <select
                                                                                                                value={editFormData.vehicleDetails?.acAvailable || 'AC Available'}
                                                                                                                onChange={(e) => setEditFormData({
                                                                                                                        ...editFormData,
                                                                                                                        vehicleDetails: { ...editFormData.vehicleDetails, acAvailable: e.target.value }
                                                                                                                })}
                                                                                                                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                                                                                                        >
                                                                                                                <option value="AC Available">AC Available</option>
                                                                                                                <option value="Non-AC">Non-AC</option>
                                                                                                        </select>
                                                                                                </div>
                                                                                                <div>
                                                                                                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Driver Included</label>
                                                                                                        <select
                                                                                                                value={editFormData.vehicleDetails?.driverIncluded || 'Yes'}
                                                                                                                onChange={(e) => setEditFormData({
                                                                                                                        ...editFormData,
                                                                                                                        vehicleDetails: { ...editFormData.vehicleDetails, driverIncluded: e.target.value }
                                                                                                                })}
                                                                                                                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                                                                                                        >
                                                                                                                <option value="Yes">Yes</option>
                                                                                                                <option value="No">No</option>
                                                                                                        </select>
                                                                                                </div>
                                                                                                <div>
                                                                                                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Decoration Policy</label>
                                                                                                        <select
                                                                                                                value={editFormData.vehicleDetails?.decorationPolicy || "Customer's Choice"}
                                                                                                                onChange={(e) => setEditFormData({
                                                                                                                        ...editFormData,
                                                                                                                        vehicleDetails: { ...editFormData.vehicleDetails, decorationPolicy: e.target.value }
                                                                                                                })}
                                                                                                                className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                                                                                                        >
                                                                                                                <option value="Customer's Choice">Customer's Choice</option>
                                                                                                                <option value="Included">Included</option>
                                                                                                                <option value="Not Allowed">Not Allowed</option>
                                                                                                        </select>
                                                                                                </div>
                                                                                        </div>

                                                                                        {/* 3-Tier Pricing Model (Vehicle Exclusive) */}
                                                                                        <div className="mt-4 p-4 bg-amber-50 rounded-xl border border-amber-100 space-y-4">
                                                                                                <h4 className="text-xs font-black text-amber-700 uppercase tracking-widest flex items-center gap-2">
                                                                                                        <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                                                                                                        3-Tier Pricing Model
                                                                                                </h4>

                                                                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                                                                        {/* Local Package */}
                                                                                                        <div className="bg-white p-3 rounded-lg border border-amber-200">
                                                                                                                <label className="block text-[10px] font-bold text-amber-600 uppercase mb-2 line-clamp-1">Local Package</label>
                                                                                                                <div className="space-y-2">
                                                                                                                        <div className="relative group">
                                                                                                                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 text-xs font-bold group-focus-within:text-amber-500">₹</span>
                                                                                                                                <input
                                                                                                                                        type="number"
                                                                                                                                        min="0"
                                                                                                                                        onWheel={preventWheelNumberChange}
                                                                                                                                        onKeyDown={preventNegativeNumberKeys}
                                                                                                                                        placeholder="Price"
                                                                                                                                        value={editFormData.vehiclePricing?.localPackage?.price || ''}
                                                                                                                                        onChange={(e) => setEditFormData({
                                                                                                                                                ...editFormData,
                                                                                                                                                vehiclePricing: {
                                                                                                                                                        ...editFormData.vehiclePricing,
                                                                                                                                                        localPackage: { ...editFormData.vehiclePricing?.localPackage, price: sanitizeNonNegativeNumber(e.target.value) }
                                                                                                                                                }
                                                                                                                                        })}
                                                                                                                                        className="w-full pl-7 pr-3 py-1.5 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-amber-500 outline-none font-bold"
                                                                                                                                />
                                                                                                                        </div>
                                                                                                                        <div className="grid grid-cols-2 gap-2">
                                                                                                                                <div>
                                                                                                                                        <p className="text-[9px] text-slate-400 mb-0.5 ml-1">Hours</p>
                                                                                                                                        <input
                                                                                                                                                type="number"
                                                                                                                                                min="0"
                                                                                                                                                onWheel={preventWheelNumberChange}
                                                                                                                                                onKeyDown={preventNegativeNumberKeys}
                                                                                                                                                value={editFormData.vehiclePricing?.localPackage?.hoursIncluded}
                                                                                                                                                onChange={(e) => setEditFormData({
                                                                                                                                                        ...editFormData,
                                                                                                                                                        vehiclePricing: {
                                                                                                                                                                ...editFormData.vehiclePricing,
                                                                                                                                                                localPackage: { ...editFormData.vehiclePricing?.localPackage, hoursIncluded: sanitizeNonNegativeNumber(e.target.value) }
                                                                                                                                                        }
                                                                                                                                                })}
                                                                                                                                                className="w-full px-2 py-1 border border-slate-100 rounded text-xs text-center"
                                                                                                                                        />
                                                                                                                                </div>
                                                                                                                                <div>
                                                                                                                                        <p className="text-[9px] text-slate-400 mb-0.5 ml-1">KM</p>
                                                                                                                                        <input
                                                                                                                                                type="number"
                                                                                                                                                min="0"
                                                                                                                                                onWheel={preventWheelNumberChange}
                                                                                                                                                onKeyDown={preventNegativeNumberKeys}
                                                                                                                                                value={editFormData.vehiclePricing?.localPackage?.kmIncluded}
                                                                                                                                                onChange={(e) => setEditFormData({
                                                                                                                                                        ...editFormData,
                                                                                                                                                        vehiclePricing: {
                                                                                                                                                                ...editFormData.vehiclePricing,
                                                                                                                                                                localPackage: { ...editFormData.vehiclePricing?.localPackage, kmIncluded: sanitizeNonNegativeNumber(e.target.value) }
                                                                                                                                                        }
                                                                                                                                                })}
                                                                                                                                                className="w-full px-2 py-1 border border-slate-100 rounded text-xs text-center"
                                                                                                                                        />
                                                                                                                                </div>
                                                                                                                        </div>
                                                                                                                </div>
                                                                                                        </div>

                                                                                                        {/* Outstation */}
                                                                                                        <div className="bg-white p-3 rounded-lg border border-amber-200">
                                                                                                                <label className="block text-[10px] font-bold text-amber-600 uppercase mb-2 line-clamp-1">Outstation Duty</label>
                                                                                                                <div className="space-y-2">
                                                                                                                        <div className="relative group">
                                                                                                                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 text-xs font-bold group-focus-within:text-amber-500">₹</span>
                                                                                                                                <input
                                                                                                                                        type="number"
                                                                                                                                        min="0"
                                                                                                                                        onWheel={preventWheelNumberChange}
                                                                                                                                        onKeyDown={preventNegativeNumberKeys}
                                                                                                                                        placeholder="Rate / KM"
                                                                                                                                        value={editFormData.vehiclePricing?.outstation?.perKmRate || ''}
                                                                                                                                        onChange={(e) => setEditFormData({
                                                                                                                                                ...editFormData,
                                                                                                                                                vehiclePricing: {
                                                                                                                                                        ...editFormData.vehiclePricing,
                                                                                                                                                        outstation: { ...editFormData.vehiclePricing?.outstation, perKmRate: sanitizeNonNegativeNumber(e.target.value) }
                                                                                                                                                }
                                                                                                                                        })}
                                                                                                                                        className="w-full pl-7 pr-3 py-1.5 border border-slate-200 rounded text-sm focus:ring-1 focus:ring-amber-500 outline-none font-bold"
                                                                                                                                />
                                                                                                                        </div>
                                                                                                                        <div>
                                                                                                                                <p className="text-[9px] text-slate-400 mb-0.5 ml-1">Min KM / Day</p>
                                                                                                                                <input
                                                                                                                                        type="number"
                                                                                                                                        min="0"
                                                                                                                                        onWheel={preventWheelNumberChange}
                                                                                                                                        onKeyDown={preventNegativeNumberKeys}
                                                                                                                                        value={editFormData.vehiclePricing?.outstation?.minKmPerDay}
                                                                                                                                        onChange={(e) => setEditFormData({
                                                                                                                                                ...editFormData,
                                                                                                                                                vehiclePricing: {
                                                                                                                                                        ...editFormData.vehiclePricing,
                                                                                                                                                        outstation: { ...editFormData.vehiclePricing?.outstation, minKmPerDay: sanitizeNonNegativeNumber(e.target.value) }
                                                                                                                                                }
                                                                                                                                        })}
                                                                                                                                        className="w-full px-2 py-1 border border-slate-100 rounded text-xs text-center"
                                                                                                                                />
                                                                                                                        </div>
                                                                                                                </div>
                                                                                                        </div>
                                                                                                </div>

                                                                                                {/* Extras Toggles */}
                                                                                                <div className="flex flex-wrap gap-4 pt-2 border-t border-amber-100">
                                                                                                        <label className="flex items-center gap-2 cursor-pointer group">
                                                                                                                <input
                                                                                                                        type="checkbox"
                                                                                                                        checked={editFormData.vehiclePricing?.extras?.tollAndParkingExtra !== false}
                                                                                                                        onChange={(e) => setEditFormData({
                                                                                                                                ...editFormData,
                                                                                                                                vehiclePricing: {
                                                                                                                                        ...editFormData.vehiclePricing,
                                                                                                                                        extras: { ...editFormData.vehiclePricing?.extras, tollAndParkingExtra: e.target.checked }
                                                                                                                                }
                                                                                                                        })}
                                                                                                                        className="w-3.5 h-3.5 rounded border-amber-300 text-amber-600 focus:ring-amber-500"
                                                                                                                />
                                                                                                                <span className="text-[11px] font-bold text-slate-600 group-hover:text-amber-700 transition-colors uppercase">Tolls & Parking Extra</span>
                                                                                                        </label>
                                                                                                        <label className="flex items-center gap-2 cursor-pointer group">
                                                                                                                <input
                                                                                                                        type="checkbox"
                                                                                                                        checked={editFormData.vehiclePricing?.extras?.driverNightChargeExtra !== false}
                                                                                                                        onChange={(e) => setEditFormData({
                                                                                                                                ...editFormData,
                                                                                                                                vehiclePricing: {
                                                                                                                                        ...editFormData.vehiclePricing,
                                                                                                                                        extras: { ...editFormData.vehiclePricing?.extras, driverNightChargeExtra: e.target.checked }
                                                                                                                                }
                                                                                                                        })}
                                                                                                                        className="w-3.5 h-3.5 rounded border-amber-300 text-amber-600 focus:ring-amber-500"
                                                                                                                />
                                                                                                                <span className="text-[11px] font-bold text-slate-600 group-hover:text-amber-700 transition-colors uppercase">Night Halt Extra</span>
                                                                                                        </label>
                                                                                                </div>
                                                                                        </div>
                                                                                </>
                                                                        )}

                                                                        {editFormData.serviceCategory === 'Marriage Hall / Lawn' && (
                                                                                <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg border border-slate-200 animate-in fade-in slide-in-from-top-1">
                                                                                        <div>
                                                                                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Guest Capacity</label>
                                                                                                <select
                                                                                                        value={editFormData.hallDetails?.guestCapacity || 'Upto 500 Guests'}
                                                                                                        onChange={(e) => setEditFormData({
                                                                                                                ...editFormData,
                                                                                                                hallDetails: { ...editFormData.hallDetails, guestCapacity: e.target.value }
                                                                                                        })}
                                                                                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                                                                                                >
                                                                                                        <option value="Upto 500 Guests">Upto 500 Guests</option>
                                                                                                        <option value="500-1000 Guests">500-1000 Guests</option>
                                                                                                        <option value="1000+ Guests">1000+ Guests</option>
                                                                                                </select>
                                                                                        </div>
                                                                                        <div>
                                                                                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Rooms Available</label>
                                                                                                <input
                                                                                                        type="text"
                                                                                                        value={editFormData.hallDetails?.roomsAvailable || ''}
                                                                                                        onChange={(e) => setEditFormData({
                                                                                                                ...editFormData,
                                                                                                                hallDetails: { ...editFormData.hallDetails, roomsAvailable: e.target.value }
                                                                                                        })}
                                                                                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                                                                                                        placeholder="e.g. 2 AC Rooms"
                                                                                                />
                                                                                        </div>
                                                                                        <div>
                                                                                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Parking Space</label>
                                                                                                <select
                                                                                                        value={editFormData.hallDetails?.parkingSpace || 'No Parking'}
                                                                                                        onChange={(e) => setEditFormData({
                                                                                                                ...editFormData,
                                                                                                                hallDetails: { ...editFormData.hallDetails, parkingSpace: e.target.value }
                                                                                                        })}
                                                                                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                                                                                                >
                                                                                                        <option value="No Parking">No Parking</option>
                                                                                                        <option value="Upto 20 Cars">Upto 20 Cars</option>
                                                                                                        <option value="Upto 50 Cars">Upto 50 Cars</option>
                                                                                                        <option value="100+ Cars">100+ Cars</option>
                                                                                                </select>
                                                                                        </div>
                                                                                        <div>
                                                                                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Catering Policy</label>
                                                                                                <select
                                                                                                        value={editFormData.hallDetails?.cateringPolicy || 'Outside Catering Allowed'}
                                                                                                        onChange={(e) => setEditFormData({
                                                                                                                ...editFormData,
                                                                                                                hallDetails: { ...editFormData.hallDetails, cateringPolicy: e.target.value }
                                                                                                        })}
                                                                                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                                                                                                >
                                                                                                        <option value="Outside Catering Allowed">Outside Allowed</option>
                                                                                                        <option value="Only In-house Catering">Only In-house</option>
                                                                                                        <option value="Both Available">Both</option>
                                                                                                </select>
                                                                                        </div>
                                                                                </div>
                                                                        )}

                                                                        {editFormData.serviceCategory === 'Pandit & Ritual Services' && (
                                                                                <div className="p-4 bg-orange-50 rounded-xl border border-orange-100 space-y-6 animate-in fade-in slide-in-from-top-1 mb-6">
                                                                                        <h4 className="text-xs font-black text-orange-700 uppercase tracking-widest flex items-center gap-2">
                                                                                                <div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>
                                                                                                Pandit Profile Details
                                                                                        </h4>

                                                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                                                                <div>
                                                                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Years of Experience</label>
                                                                                                        <input
                                                                                                                type="number"
                                                                                                                min="0"
                                                                                                                onWheel={preventWheelNumberChange}
                                                                                                                onKeyDown={preventNegativeNumberKeys}
                                                                                                                value={editFormData.experience}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, experience: sanitizeNonNegativeNumber(e.target.value) })}
                                                                                                                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm"
                                                                                                                placeholder="e.g. 10"
                                                                                                        />
                                                                                                </div>
                                                                                                <div>
                                                                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Ved / Shakha</label>
                                                                                                        <select
                                                                                                                value={editFormData.vedShakha}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, vedShakha: e.target.value })}
                                                                                                                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm bg-white"
                                                                                                        >
                                                                                                                {VED_SHAKHAS.map(v => <option key={v} value={v}>{v}</option>)}
                                                                                                        </select>
                                                                                                </div>
                                                                                        </div>

                                                                                        <div>
                                                                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Languages Spoken</label>
                                                                                                <div className="flex flex-wrap gap-2">
                                                                                                        {LANGUAGES.map(lang => (
                                                                                                                <label key={lang} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 cursor-pointer hover:border-orange-300 transition-colors">
                                                                                                                        <input
                                                                                                                                type="checkbox"
                                                                                                                                checked={editFormData.languages?.includes(lang)}
                                                                                                                                onChange={(e) => {
                                                                                                                                        const prev = editFormData.languages || [];
                                                                                                                                        const next = e.target.checked
                                                                                                                                                ? [...prev, lang]
                                                                                                                                                : prev.filter(l => l !== lang);
                                                                                                                                        setEditFormData({ ...editFormData, languages: next });
                                                                                                                                }}
                                                                                                                                className="w-3.5 h-3.5 rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                                                                                                                        />
                                                                                                                        <span className="text-xs font-medium text-slate-700">{lang}</span>
                                                                                                                </label>
                                                                                                        ))}
                                                                                                </div>
                                                                                        </div>

                                                                                        <div>
                                                                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Rituals & Expertise</label>
                                                                                                <div className="grid grid-cols-1 gap-2 bg-white p-3 rounded-lg border border-slate-200 max-h-48 overflow-y-auto">
                                                                                                        {RITUALS.map(ritual => (
                                                                                                                <label key={ritual} className="flex items-center gap-3 cursor-pointer group">
                                                                                                                        <input
                                                                                                                                type="checkbox"
                                                                                                                                checked={editFormData.rituals?.includes(ritual)}
                                                                                                                                onChange={(e) => {
                                                                                                                                        const prev = editFormData.rituals || [];
                                                                                                                                        const next = e.target.checked
                                                                                                                                                ? [...prev, ritual]
                                                                                                                                                : prev.filter(r => r !== ritual);
                                                                                                                                        setEditFormData({ ...editFormData, rituals: next });
                                                                                                                                }}
                                                                                                                                className="w-4 h-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                                                                                                                        />
                                                                                                                        <span className="text-sm text-slate-700 group-hover:text-orange-600 transition-colors">{ritual}</span>
                                                                                                                </label>
                                                                                                        ))}
                                                                                                </div>
                                                                                        </div>

                                                                                        <div>
                                                                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Service Areas</label>
                                                                                                <div className="flex flex-wrap gap-2">
                                                                                                        {SERVICE_AREAS_PANDIT.map(area => (
                                                                                                                <label key={area} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 cursor-pointer hover:border-orange-300 transition-colors">
                                                                                                                        <input
                                                                                                                                type="checkbox"
                                                                                                                                checked={editFormData.serviceArea?.includes(area)}
                                                                                                                                onChange={(e) => {
                                                                                                                                        const prev = editFormData.serviceArea || [];
                                                                                                                                        const next = e.target.checked
                                                                                                                                                ? [...prev, area]
                                                                                                                                                : prev.filter(a => a !== area);
                                                                                                                                        setEditFormData({ ...editFormData, serviceArea: next });
                                                                                                                                }}
                                                                                                                                className="w-3.5 h-3.5 rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                                                                                                                        />
                                                                                                                        <span className="text-xs font-medium text-slate-700">{area}</span>
                                                                                                                </label>
                                                                                                        ))}
                                                                                                </div>
                                                                                        </div>

                                                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                                                                <div>
                                                                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Availability</label>
                                                                                                        <select
                                                                                                                value={editFormData.availability}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, availability: e.target.value })}
                                                                                                                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm bg-white"
                                                                                                        >
                                                                                                                {AVAILABILITY_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                                                                                                        </select>
                                                                                                </div>
                                                                                                <div>
                                                                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Samagri Arrangement</label>
                                                                                                        <select
                                                                                                                value={editFormData.samagriArrangement}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, samagriArrangement: e.target.value })}
                                                                                                                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm bg-white"
                                                                                                        >
                                                                                                                {SAMAGRI_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                                                                                                        </select>
                                                                                                </div>
                                                                                        </div>

                                                                                        <div className="space-y-4 pt-4 border-t border-orange-100">
                                                                                                <h4 className="text-xs font-black text-orange-700 uppercase tracking-widest flex items-center gap-2">
                                                                                                        Fee Structure
                                                                                                </h4>
                                                                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                                                                        <div>
                                                                                                                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Starting Price (₹)</label>
                                                                                                                <input
                                                                                                                        type="number"
                                                                                                                        min="0"
                                                                                                                        onWheel={preventWheelNumberChange}
                                                                                                                        onKeyDown={preventNegativeNumberKeys}
                                                                                                                        value={editFormData.feeStructure?.startingPrice}
                                                                                                                        onChange={(e) => setEditFormData({
                                                                                                                                ...editFormData,
                                                                                                                                feeStructure: { ...editFormData.feeStructure, startingPrice: sanitizeNonNegativeNumber(e.target.value) }
                                                                                                                        })}
                                                                                                                        className="w-full px-3 py-1.5 border border-slate-200 rounded text-sm font-bold"
                                                                                                                />
                                                                                                        </div>
                                                                                                        <div>
                                                                                                                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Wedding Puja Range</label>
                                                                                                                <input
                                                                                                                        type="text"
                                                                                                                        value={editFormData.feeStructure?.weddingPujaRange}
                                                                                                                        onChange={(e) => setEditFormData({
                                                                                                                                ...editFormData,
                                                                                                                                feeStructure: { ...editFormData.feeStructure, weddingPujaRange: e.target.value }
                                                                                                                        })}
                                                                                                                        className="w-full px-3 py-1.5 border border-slate-200 rounded text-sm"
                                                                                                                        placeholder="e.g. ₹5100 - ₹11000"
                                                                                                                />
                                                                                                        </div>
                                                                                                        <div>
                                                                                                                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Griha Pravesh Range</label>
                                                                                                                <input
                                                                                                                        type="text"
                                                                                                                        value={editFormData.feeStructure?.grihaPraveshRange}
                                                                                                                        onChange={(e) => setEditFormData({
                                                                                                                                ...editFormData,
                                                                                                                                feeStructure: { ...editFormData.feeStructure, grihaPraveshRange: e.target.value }
                                                                                                                        })}
                                                                                                                        className="w-full px-3 py-1.5 border border-slate-200 rounded text-sm"
                                                                                                                        placeholder="e.g. ₹2100 - ₹5100"
                                                                                                                />
                                                                                                        </div>
                                                                                                        <div>
                                                                                                                <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Other Rituals</label>
                                                                                                                <input
                                                                                                                        type="text"
                                                                                                                        value={editFormData.feeStructure?.otherRituals}
                                                                                                                        onChange={(e) => setEditFormData({
                                                                                                                                ...editFormData,
                                                                                                                                feeStructure: { ...editFormData.feeStructure, otherRituals: e.target.value }
                                                                                                                        })}
                                                                                                                        className="w-full px-3 py-1.5 border border-slate-200 rounded text-sm"
                                                                                                                        placeholder="e.g. ₹501 onwards"
                                                                                                                />
                                                                                                        </div>
                                                                                                </div>
                                                                                        </div>

                                                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                                                                <div>
                                                                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Travel Charges</label>
                                                                                                        <input
                                                                                                                type="text"
                                                                                                                value={editFormData.travelCharges}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, travelCharges: e.target.value })}
                                                                                                                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm"
                                                                                                                placeholder="e.g. Extra for > 10km"
                                                                                                        />
                                                                                                </div>
                                                                                                <div>
                                                                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Certifications</label>
                                                                                                        <input
                                                                                                                type="text"
                                                                                                                value={editFormData.certifications}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, certifications: e.target.value })}
                                                                                                                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm"
                                                                                                                placeholder="e.g. Acharya in Sanskrit"
                                                                                                        />
                                                                                                </div>
                                                                                        </div>
                                                                                </div>
                                                                        )}

                                                                        {editFormData.serviceCategory === 'Decoration' && (
                                                                                <div className="p-4 bg-pink-50 rounded-xl border border-pink-100 space-y-6 animate-in fade-in slide-in-from-top-1 mb-6">
                                                                                        <h4 className="text-xs font-black text-pink-700 uppercase tracking-widest flex items-center gap-2">
                                                                                                <div className="w-1.5 h-1.5 rounded-full bg-pink-500"></div>
                                                                                                Decoration Details
                                                                                        </h4>

                                                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                                                                <div>
                                                                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Years of Experience</label>
                                                                                                        <input
                                                                                                                type="number"
                                                                                                                min="0"
                                                                                                                onWheel={preventWheelNumberChange}
                                                                                                                onKeyDown={preventNegativeNumberKeys}
                                                                                                                value={editFormData.experienceYears}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, experienceYears: sanitizeNonNegativeNumber(e.target.value) })}
                                                                                                                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm"
                                                                                                                placeholder="e.g. 5"
                                                                                                        />
                                                                                                </div>
                                                                                        </div>

                                                                                        <div>
                                                                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Decoration Types</label>
                                                                                                <div className="flex flex-wrap gap-2">
                                                                                                        {DECORATION_TYPES.map(type => (
                                                                                                                <label key={type} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 cursor-pointer hover:border-pink-300 transition-colors">
                                                                                                                        <input
                                                                                                                                type="checkbox"
                                                                                                                                checked={editFormData.decorationTypes?.includes(type)}
                                                                                                                                onChange={(e) => {
                                                                                                                                        const prev = editFormData.decorationTypes || [];
                                                                                                                                        const next = e.target.checked
                                                                                                                                                ? [...prev, type]
                                                                                                                                                : prev.filter(t => t !== type);
                                                                                                                                        setEditFormData({ ...editFormData, decorationTypes: next });
                                                                                                                                }}
                                                                                                                                className="w-3.5 h-3.5 rounded border-slate-300 text-pink-600 focus:ring-pink-500"
                                                                                                                        />
                                                                                                                        <span className="text-xs font-medium text-slate-700">{type}</span>
                                                                                                                </label>
                                                                                                        ))}
                                                                                                </div>
                                                                                        </div>

                                                                                        <div>
                                                                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Events Covered</label>
                                                                                                <div className="flex flex-wrap gap-2">
                                                                                                        {DECORATION_EVENTS.map(event => (
                                                                                                                <label key={event} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 cursor-pointer hover:border-pink-300 transition-colors">
                                                                                                                        <input
                                                                                                                                type="checkbox"
                                                                                                                                checked={editFormData.eventsCovered?.includes(event)}
                                                                                                                                onChange={(e) => {
                                                                                                                                        const prev = editFormData.eventsCovered || [];
                                                                                                                                        const next = e.target.checked
                                                                                                                                                ? [...prev, event]
                                                                                                                                                : prev.filter(ev => ev !== event);
                                                                                                                                        setEditFormData({ ...editFormData, eventsCovered: next });
                                                                                                                                }}
                                                                                                                                className="w-3.5 h-3.5 rounded border-slate-300 text-pink-600 focus:ring-pink-500"
                                                                                                                        />
                                                                                                                        <span className="text-xs font-medium text-slate-700">{event}</span>
                                                                                                                </label>
                                                                                                        ))}
                                                                                                </div>
                                                                                        </div>
                                                                                </div>
                                                                        )}

                                                                        {editFormData.serviceCategory === 'Photography & Video' && (
                                                                                <div className="p-4 bg-purple-50 rounded-xl border border-purple-100 space-y-6 animate-in fade-in slide-in-from-top-1 mb-6">
                                                                                        <h4 className="text-xs font-black text-purple-700 uppercase tracking-widest flex items-center gap-2">
                                                                                                <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
                                                                                                Photography & Video Details
                                                                                        </h4>

                                                                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                                                                                <div>
                                                                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Years of Experience</label>
                                                                                                        <input
                                                                                                                type="number"
                                                                                                                min="0"
                                                                                                                onWheel={preventWheelNumberChange}
                                                                                                                onKeyDown={preventNegativeNumberKeys}
                                                                                                                value={editFormData.yearsOfExperience}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, yearsOfExperience: sanitizeNonNegativeNumber(e.target.value) })}
                                                                                                                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm"
                                                                                                                placeholder="e.g. 8"
                                                                                                        />
                                                                                                </div>
                                                                                                <div>
                                                                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Team Size</label>
                                                                                                        <input
                                                                                                                type="text"
                                                                                                                value={editFormData.teamSize}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, teamSize: e.target.value })}
                                                                                                                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm"
                                                                                                                placeholder="e.g. 5 members"
                                                                                                        />
                                                                                                </div>
                                                                                                <div>
                                                                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Starting Price (₹)</label>
                                                                                                        <input
                                                                                                                type="number"
                                                                                                                min="0"
                                                                                                                onWheel={preventWheelNumberChange}
                                                                                                                onKeyDown={preventNegativeNumberKeys}
                                                                                                                value={editFormData.pricingPackages?.startingPrice}
                                                                                                                onChange={(e) => {
                                                                                                                        const safeVal = sanitizeNonNegativeNumber(e.target.value);
                                                                                                                        setEditFormData({
                                                                                                                                ...editFormData,
                                                                                                                                pricingPackages: { ...editFormData.pricingPackages, startingPrice: safeVal },
                                                                                                                                pricingStartingAt: safeVal
                                                                                                                        });
                                                                                                                }}
                                                                                                                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm font-bold"
                                                                                                                placeholder="e.g. 25000"
                                                                                                        />
                                                                                                </div>
                                                                                        </div>

                                                                                        <div>
                                                                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Services Offered</label>
                                                                                                <div className="flex flex-wrap gap-2">
                                                                                                        {SERVICES_PHOTO.map(service => (
                                                                                                                <label key={service} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 cursor-pointer hover:border-purple-300 transition-colors">
                                                                                                                        <input
                                                                                                                                type="checkbox"
                                                                                                                                checked={editFormData.servicesOffered?.includes(service)}
                                                                                                                                onChange={(e) => {
                                                                                                                                        const prev = editFormData.servicesOffered || [];
                                                                                                                                        const next = e.target.checked
                                                                                                                                                ? [...prev, service]
                                                                                                                                                : prev.filter(s => s !== service);
                                                                                                                                        setEditFormData({ ...editFormData, servicesOffered: next });
                                                                                                                                }}
                                                                                                                                className="w-3.5 h-3.5 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
                                                                                                                        />
                                                                                                                        <span className="text-xs font-medium text-slate-700">{service}</span>
                                                                                                                </label>
                                                                                                        ))}
                                                                                                </div>
                                                                                        </div>

                                                                                        <div>
                                                                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Photography Style</label>
                                                                                                <div className="flex flex-wrap gap-2">
                                                                                                        {STYLES_PHOTO.map(style => (
                                                                                                                <label key={style} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 cursor-pointer hover:border-purple-300 transition-colors">
                                                                                                                        <input
                                                                                                                                type="checkbox"
                                                                                                                                checked={editFormData.photographyStyle?.includes(style)}
                                                                                                                                onChange={(e) => {
                                                                                                                                        const prev = editFormData.photographyStyle || [];
                                                                                                                                        const next = e.target.checked
                                                                                                                                                ? [...prev, style]
                                                                                                                                                : prev.filter(s => s !== style);
                                                                                                                                        setEditFormData({ ...editFormData, photographyStyle: next });
                                                                                                                                }}
                                                                                                                                className="w-3.5 h-3.5 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
                                                                                                                        />
                                                                                                                        <span className="text-xs font-medium text-slate-700">{style}</span>
                                                                                                                </label>
                                                                                                        ))}
                                                                                                </div>
                                                                                        </div>

                                                                                        <div>
                                                                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Equipment Used</label>
                                                                                                <div className="flex flex-wrap gap-2">
                                                                                                        {EQUIPMENT_PHOTO.map(item => (
                                                                                                                <label key={item} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 cursor-pointer hover:border-purple-300 transition-colors">
                                                                                                                        <input
                                                                                                                                type="checkbox"
                                                                                                                                checked={editFormData.equipment?.includes(item)}
                                                                                                                                onChange={(e) => {
                                                                                                                                        const prev = editFormData.equipment || [];
                                                                                                                                        const next = e.target.checked
                                                                                                                                                ? [...prev, item]
                                                                                                                                                : prev.filter(i => i !== item);
                                                                                                                                        setEditFormData({ ...editFormData, equipment: next });
                                                                                                                                }}
                                                                                                                                className="w-3.5 h-3.5 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
                                                                                                                        />
                                                                                                                        <span className="text-xs font-medium text-slate-700">{item}</span>
                                                                                                                </label>
                                                                                                        ))}
                                                                                                </div>
                                                                                        </div>

                                                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                                                                <div>
                                                                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Second Photographer</label>
                                                                                                        <select
                                                                                                                value={editFormData.secondPhotographer}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, secondPhotographer: e.target.value })}
                                                                                                                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm bg-white"
                                                                                                        >
                                                                                                                {SECOND_PHOTOGRAPHER_OPTS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                                                                                                        </select>
                                                                                                </div>
                                                                                                <div>
                                                                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Turnaround Time</label>
                                                                                                        <input
                                                                                                                type="text"
                                                                                                                value={editFormData.turnaroundTime}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, turnaroundTime: e.target.value })}
                                                                                                                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm"
                                                                                                                placeholder="e.g. 4-6 weeks"
                                                                                                        />
                                                                                                </div>
                                                                                        </div>

                                                                                         <div className="mt-8 mb-6">
                                                                                                 <div className="flex items-center gap-2 mb-6 px-1">
                                                                                                         <div className="w-1.5 h-6 bg-purple-600 rounded-full"></div>
                                                                                                         <label className="text-xs font-black text-slate-800 uppercase tracking-widest">Photography Package Pricing</label>
                                                                                                 </div>
                                                                                                 
                                                                                                 <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                                                                                                         {['Silver', 'Gold', 'Platinum'].map((pkgName) => {
                                                                                                                 const pkgIndex = editFormData.pricingPackages?.packages?.findIndex(p => p.name === pkgName);
                                                                                                                 const pkg = (pkgIndex !== undefined && pkgIndex !== -1) ? editFormData.pricingPackages.packages[pkgIndex] : { name: pkgName, price: '' };

                                                                                                                 const themeColors = {
                                                                                                                         'Silver': 'from-slate-600 to-slate-700',
                                                                                                                         'Gold': 'from-amber-400 to-amber-600',
                                                                                                                         'Platinum': 'from-purple-600 to-purple-800'
                                                                                                                 };

                                                                                                                 return (
                                                                                                                         <div key={pkgName} className="bg-white rounded-3xl border-2 border-slate-100 shadow-sm overflow-hidden flex flex-col group hover:border-purple-400/30 hover:shadow-xl hover:shadow-purple-500/5 transition-all duration-500">
                                                                                                                                 <div className={`h-1.5 w-full bg-gradient-to-r ${themeColors[pkgName]}`}></div>
                                                                                                                                 <div className="p-6 flex flex-col items-center">
                                                                                                                                         <div className="flex items-center gap-2 mb-6">
                                                                                                                                                 <span className={`text-[10px] font-black tracking-[0.2em] uppercase ${pkgName === 'Silver' ? 'text-slate-500' : pkgName === 'Gold' ? 'text-amber-500' : 'text-purple-600'}`}>{pkgName} Plan</span>
                                                                                                                                         </div>
                                                                                                                                         
                                                                                                                                         <div className="relative w-full flex items-center justify-center">
                                                                                                                                                 <span className="text-slate-300 font-black text-2xl mr-2 pointer-events-none group-focus-within:text-purple-500 transition-colors">₹</span>
                                                                                                                                                 <input
                                                                                                                                                         type="number"
                                                                                                                                                         min="0"
                                                                                                                                                         onWheel={preventWheelNumberChange}
                                                                                                                                                         onKeyDown={preventNegativeNumberKeys}
                                                                                                                                                         placeholder="0"
                                                                                                                                                         value={pkg.price !== '' && pkg.price !== undefined && Number(pkg.price) >= 0 ? pkg.price : ''}
                                                                                                                                                         onChange={(e) => {
                                                                                                                                                                 const safePrice = sanitizeNonNegativeNumber(e.target.value);
                                                                                                                                                                 const newPackages = [...(editFormData.pricingPackages?.packages || [])];
                                                                                                                                                                 const currentPkgIndex = newPackages.findIndex(p => p.name === pkgName);
                                                                                                                                                                 if (currentPkgIndex !== -1) {
                                                                                                                                                                         newPackages[currentPkgIndex] = { ...newPackages[currentPkgIndex], price: safePrice };
                                                                                                                                                                 } else {
                                                                                                                                                                         newPackages.push({
                                                                                                                                                                                 name: pkgName,
                                                                                                                                                                                 price: safePrice,
                                                                                                                                                                                 description: pkgName === 'Silver' ? 'Essential wedding coverage' : pkgName === 'Gold' ? 'Premium coverage with albums' : 'Full cinematic experience',
                                                                                                                                                                                 features: []
                                                                                                                                                                         });
                                                                                                                                                                 }
                                                                                                                                                                 setEditFormData({
                                                                                                                                                                         ...editFormData,
                                                                                                                                                                         pricingPackages: { ...editFormData.pricingPackages, packages: newPackages }
                                                                                                                                                                 });
                                                                                                                                                         }}
                                                                                                                                                         className="w-full max-w-[140px] text-3xl font-black text-slate-800 text-center bg-transparent border-b-2 border-slate-200 focus:border-purple-500 outline-none transition-all duration-300 placeholder:text-slate-300 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                                                                                                                                 />
                                                                                                                                         </div>
                                                                                                                                         
                                                                                                                                         <div className="mt-6 flex items-center gap-2 px-3 py-1 bg-slate-50 rounded-full border border-slate-100 group-focus-within:bg-purple-50 group-focus-within:border-purple-100 transition-all">
                                                                                                                                                 <span className="text-[10px] font-bold text-slate-400 group-focus-within:text-purple-400 uppercase tracking-tighter">Enter Price</span>
                                                                                                                                         </div>
                                                                                                                                 </div>
                                                                                                                         </div>
                                                                                                                 );
                                                                                                         })}
                                                                                                 </div>
                                                                                         </div>

                                                                                        <div>
                                                                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Coverage Options</label>
                                                                                                <div className="flex flex-wrap gap-2">
                                                                                                        {COVERAGE_PHOTO.map(opt => (
                                                                                                                <label key={opt} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 cursor-pointer hover:border-purple-300 transition-colors">
                                                                                                                        <input
                                                                                                                                type="checkbox"
                                                                                                                                checked={editFormData.coverageOptions?.includes(opt)}
                                                                                                                                onChange={(e) => {
                                                                                                                                        const prev = editFormData.coverageOptions || [];
                                                                                                                                        const next = e.target.checked
                                                                                                                                                ? [...prev, opt]
                                                                                                                                                : prev.filter(o => o !== opt);
                                                                                                                                        setEditFormData({ ...editFormData, coverageOptions: next });
                                                                                                                                }}
                                                                                                                                className="w-3.5 h-3.5 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
                                                                                                                        />
                                                                                                                        <span className="text-xs font-medium text-slate-700">{opt}</span>
                                                                                                                </label>
                                                                                                        ))}
                                                                                                </div>
                                                                                        </div>

                                                                                        <div>
                                                                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Deliverables</label>
                                                                                                <div className="flex flex-wrap gap-2">
                                                                                                        {DELIVERABLES_PHOTO.map(item => (
                                                                                                                <label key={item} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 cursor-pointer hover:border-purple-300 transition-colors">
                                                                                                                        <input
                                                                                                                                type="checkbox"
                                                                                                                                checked={editFormData.deliverables?.includes(item)}
                                                                                                                                onChange={(e) => {
                                                                                                                                        const prev = editFormData.deliverables || [];
                                                                                                                                        const next = e.target.checked
                                                                                                                                                ? [...prev, item]
                                                                                                                                                : prev.filter(i => i !== item);
                                                                                                                                        setEditFormData({ ...editFormData, deliverables: next });
                                                                                                                                }}
                                                                                                                                className="w-3.5 h-3.5 rounded border-slate-300 text-purple-600 focus:ring-purple-500"
                                                                                                                        />
                                                                                                                        <span className="text-xs font-medium text-slate-700">{item}</span>
                                                                                                                </label>
                                                                                                        ))}
                                                                                                </div>
                                                                                        </div>
                                                                                </div>
                                                                        )}

                                                                        {editFormData.serviceCategory === 'Wedding Cards & Printing' && (
                                                                                <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100 space-y-6 animate-in fade-in slide-in-from-top-1 mb-6">
                                                                                        <h4 className="text-xs font-black text-indigo-700 uppercase tracking-widest flex items-center gap-2">
                                                                                                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500"></div>
                                                                                                Wedding Cards Details
                                                                                        </h4>

                                                                                        <div>
                                                                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Card Types Offered</label>
                                                                                                <div className="flex flex-wrap gap-4">
                                                                                                        {['printed', 'digital', 'both'].map(type => (
                                                                                                                <label key={type} className="flex items-center gap-2 cursor-pointer bg-white px-3 py-1.5 rounded-full border border-slate-200 hover:border-indigo-300 transition-colors">
                                                                                                                        <input
                                                                                                                                type="checkbox"
                                                                                                                                checked={editFormData.cardTypesOffered?.includes(type)}
                                                                                                                                onChange={(e) => {
                                                                                                                                        const prev = editFormData.cardTypesOffered || [];
                                                                                                                                        const next = e.target.checked
                                                                                                                                                ? [...prev, type]
                                                                                                                                                : prev.filter(t => t !== type);
                                                                                                                                        setEditFormData({ ...editFormData, cardTypesOffered: next });
                                                                                                                                }}
                                                                                                                                className="w-3.5 h-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                                                                                                        />
                                                                                                                        <span className="text-xs font-medium text-slate-700 capitalize">{type} Cards</span>
                                                                                                                </label>
                                                                                                        ))}
                                                                                                </div>
                                                                                        </div>

                                                                                        {(editFormData.cardTypesOffered?.includes('printed') || editFormData.cardTypesOffered?.includes('both')) && (
                                                                                                <div className="space-y-4 pt-4 border-t border-indigo-100">
                                                                                                        <h5 className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Printed Cards Details</h5>
                                                                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                                                                                <div>
                                                                                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Min Order Quantity</label>
                                                                                                                        <input
                                                                                                                                type="number"
                                                                                                                                min="0"
                                                                                                                                onWheel={preventWheelNumberChange}
                                                                                                                                onKeyDown={preventNegativeNumberKeys}
                                                                                                                                value={editFormData.printedCardsDetails?.minOrderQuantity}
                                                                                                                                onChange={(e) => setEditFormData({
                                                                                                                                        ...editFormData,
                                                                                                                                        printedCardsDetails: { ...editFormData.printedCardsDetails, minOrderQuantity: sanitizeNonNegativeNumber(e.target.value) }
                                                                                                                                })}
                                                                                                                                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm"
                                                                                                                                placeholder="e.g. 100"
                                                                                                                        />
                                                                                                                </div>
                                                                                                                <div>
                                                                                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Price per 100 Cards (₹)</label>
                                                                                                                        <input
                                                                                                                                type="number"
                                                                                                                                min="0"
                                                                                                                                onWheel={preventWheelNumberChange}
                                                                                                                                onKeyDown={preventNegativeNumberKeys}
                                                                                                                                value={editFormData.printedCardsDetails?.pricePer100}
                                                                                                                                onChange={(e) => setEditFormData({
                                                                                                                                        ...editFormData,
                                                                                                                                        printedCardsDetails: { ...editFormData.printedCardsDetails, pricePer100: sanitizeNonNegativeNumber(e.target.value) }
                                                                                                                                })}
                                                                                                                                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm"
                                                                                                                                placeholder="e.g. 1500"
                                                                                                                        />
                                                                                                                </div>
                                                                                                        </div>
                                                                                                        <div>
                                                                                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Paper Options</label>
                                                                                                                <div className="flex flex-wrap gap-2">
                                                                                                                        {PAPER_OPTIONS.map(opt => (
                                                                                                                                <label key={opt} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 cursor-pointer hover:border-indigo-300 transition-colors">
                                                                                                                                        <input
                                                                                                                                                type="checkbox"
                                                                                                                                                checked={editFormData.printedCardsDetails?.paperOptions?.includes(opt)}
                                                                                                                                                onChange={(e) => {
                                                                                                                                                        const prev = editFormData.printedCardsDetails?.paperOptions || [];
                                                                                                                                                        const next = e.target.checked ? [...prev, opt] : prev.filter(o => o !== opt);
                                                                                                                                                        setEditFormData({
                                                                                                                                                                ...editFormData,
                                                                                                                                                                printedCardsDetails: { ...editFormData.printedCardsDetails, paperOptions: next }
                                                                                                                                                        });
                                                                                                                                                }}
                                                                                                                                                className="w-3.5 h-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                                                                                                                        />
                                                                                                                                        <span className="text-xs font-medium text-slate-700">{opt}</span>
                                                                                                                                </label>
                                                                                                                        ))}
                                                                                                                </div>
                                                                                                        </div>
                                                                                                        <div>
                                                                                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Size Options</label>
                                                                                                                <div className="flex flex-wrap gap-2">
                                                                                                                        {SIZE_OPTIONS.map(opt => (
                                                                                                                                <label key={opt} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 cursor-pointer hover:border-indigo-300 transition-colors">
                                                                                                                                        <input
                                                                                                                                                type="checkbox"
                                                                                                                                                checked={editFormData.printedCardsDetails?.sizeOptions?.includes(opt)}
                                                                                                                                                onChange={(e) => {
                                                                                                                                                        const prev = editFormData.printedCardsDetails?.sizeOptions || [];
                                                                                                                                                        const next = e.target.checked ? [...prev, opt] : prev.filter(o => o !== opt);
                                                                                                                                                        setEditFormData({
                                                                                                                                                                ...editFormData,
                                                                                                                                                                printedCardsDetails: { ...editFormData.printedCardsDetails, sizeOptions: next }
                                                                                                                                                        });
                                                                                                                                                }}
                                                                                                                                                className="w-3.5 h-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                                                                                                                        />
                                                                                                                                        <span className="text-xs font-medium text-slate-700">{opt}</span>
                                                                                                                                </label>
                                                                                                                        ))}
                                                                                                                </div>
                                                                                                        </div>
                                                                                                </div>
                                                                                        )}

                                                                                        {(editFormData.cardTypesOffered?.includes('digital') || editFormData.cardTypesOffered?.includes('both')) && (
                                                                                                <div className="space-y-4 pt-4 border-t border-indigo-100">
                                                                                                        <h5 className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Digital Invitations Details</h5>
                                                                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                                                                                <div>
                                                                                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Starting Price (₹)</label>
                                                                                                                        <input
                                                                                                                                type="number"
                                                                                                                                min="0"
                                                                                                                                onWheel={preventWheelNumberChange}
                                                                                                                                onKeyDown={preventNegativeNumberKeys}
                                                                                                                                value={editFormData.digitalInvitesDetails?.startingPrice}
                                                                                                                                onChange={(e) => setEditFormData({
                                                                                                                                        ...editFormData,
                                                                                                                                        digitalInvitesDetails: { ...editFormData.digitalInvitesDetails, startingPrice: sanitizeNonNegativeNumber(e.target.value) }
                                                                                                                                })}
                                                                                                                                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm"
                                                                                                                                placeholder="e.g. 500"
                                                                                                                        />
                                                                                                                </div>
                                                                                                                <div className="flex items-center pt-6">
                                                                                                                        <label className="flex items-center gap-2 cursor-pointer">
                                                                                                                                <input
                                                                                                                                        type="checkbox"
                                                                                                                                        checked={editFormData.digitalInvitesDetails?.customDesignAvailable}
                                                                                                                                        onChange={(e) => setEditFormData({
                                                                                                                                                ...editFormData,
                                                                                                                                                digitalInvitesDetails: { ...editFormData.digitalInvitesDetails, customDesignAvailable: e.target.checked }
                                                                                                                                        })}
                                                                                                                                        className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                                                                                                                />
                                                                                                                                <span className="text-xs font-bold text-slate-700">Custom Design Available</span>
                                                                                                                        </label>
                                                                                                                </div>
                                                                                                        </div>
                                                                                                        <div>
                                                                                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Formats Offered</label>
                                                                                                                <div className="flex flex-wrap gap-2">
                                                                                                                        {FORMATS_OFFERED.map(opt => (
                                                                                                                                <label key={opt} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 cursor-pointer hover:border-indigo-300 transition-colors">
                                                                                                                                        <input
                                                                                                                                                type="checkbox"
                                                                                                                                                checked={editFormData.digitalInvitesDetails?.formatsOffered?.includes(opt)}
                                                                                                                                                onChange={(e) => {
                                                                                                                                                        const prev = editFormData.digitalInvitesDetails?.formatsOffered || [];
                                                                                                                                                        const next = e.target.checked ? [...prev, opt] : prev.filter(o => o !== opt);
                                                                                                                                                        setEditFormData({
                                                                                                                                                                ...editFormData,
                                                                                                                                                                digitalInvitesDetails: { ...editFormData.digitalInvitesDetails, formatsOffered: next }
                                                                                                                                                        });
                                                                                                                                                }}
                                                                                                                                                className="w-3.5 h-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                                                                                                                        />
                                                                                                                                        <span className="text-xs font-medium text-slate-700">{opt}</span>
                                                                                                                                </label>
                                                                                                                        ))}
                                                                                                                </div>
                                                                                                        </div>
                                                                                                </div>
                                                                                        )}

                                                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-indigo-100">
                                                                                                <div>
                                                                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Turnaround Time</label>
                                                                                                        <input
                                                                                                                type="text"
                                                                                                                value={editFormData.turnaroundTime}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, turnaroundTime: e.target.value })}
                                                                                                                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm"
                                                                                                                placeholder="e.g. 5-7 working days"
                                                                                                        />
                                                                                                </div>
                                                                                                <div>
                                                                                                        <label className="block text-xs font-bold text-slate-500 uppercase mb-1.5">Response Time</label>
                                                                                                        <input
                                                                                                                type="text"
                                                                                                                value={editFormData.responseTime}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, responseTime: e.target.value })}
                                                                                                                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm"
                                                                                                                placeholder="e.g. 2-4 hours"
                                                                                                        />
                                                                                                </div>
                                                                                        </div>

                                                                                        <div>
                                                                                                <label className="block text-xs font-bold text-slate-500 uppercase mb-2">Additional Services</label>
                                                                                                <div className="flex flex-wrap gap-2">
                                                                                                        {ADDITIONAL_SERVICES.map(service => (
                                                                                                                <label key={service} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full border border-slate-200 cursor-pointer hover:border-indigo-300 transition-colors">
                                                                                                                        <input
                                                                                                                                type="checkbox"
                                                                                                                                checked={editFormData.additionalServices?.includes(service)}
                                                                                                                                onChange={(e) => {
                                                                                                                                        const prev = editFormData.additionalServices || [];
                                                                                                                                        const next = e.target.checked
                                                                                                                                                ? [...prev, service]
                                                                                                                                                : prev.filter(s => s !== service);
                                                                                                                                        setEditFormData({ ...editFormData, additionalServices: next });
                                                                                                                                }}
                                                                                                                                className="w-3.5 h-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                                                                                                                        />
                                                                                                                        <span className="text-xs font-medium text-slate-700">{service}</span>
                                                                                                                </label>
                                                                                                        ))}
                                                                                                </div>
                                                                                        </div>
                                                                                </div>
                                                                        )}



                                                                        {/* Rich Text Description */}
                                                                        <div>
                                                                                <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                                                                                <div className="prose-sm bg-white">
                                                                                        <ReactQuill
                                                                                                theme="snow"
                                                                                                value={editFormData.description}
                                                                                                onChange={(val) => setEditFormData({ ...editFormData, description: val })}
                                                                                                className="h-48 mb-12"
                                                                                                placeholder="Write a professional description for the vendor..."
                                                                                        />
                                                                                </div>
                                                                                <button
                                                                                        type="button"
                                                                                        onClick={handleGenerateBio}
                                                                                        disabled={isGeneratingBio}
                                                                                        className="w-full py-2 px-4 rounded-lg bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 group border border-white/20"
                                                                                >
                                                                                        {isGeneratingBio ? (
                                                                                                <>
                                                                                                        <Loader2 size={16} className="animate-spin" />
                                                                                                        <span>Writing perfectly...</span>
                                                                                                </>
                                                                                        ) : (
                                                                                                <>
                                                                                                        <Wand2 size={16} className="group-hover:rotate-12 transition-transform" />
                                                                                                        <span>Auto-Write Magic Bio ✨</span>
                                                                                                </>
                                                                                        )}
                                                                                </button>
                                                                        </div>

                                                                        {/* Gallery Manager */}
                                                                        <div>
                                                                                <label className="block text-sm font-medium text-slate-700 mb-2">Image Gallery (Portfolio)</label>
                                                                                <div
                                                                                        onDragOver={handleDragOver}
                                                                                        onDrop={handleDrop}
                                                                                        onClick={() => fileInputRef.current.click()}
                                                                                        className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-blue-500 hover:bg-blue-50 transition-all cursor-pointer group"
                                                                                >
                                                                                        <input
                                                                                                type="file"
                                                                                                multiple
                                                                                                accept="image/*"
                                                                                                className="hidden"
                                                                                                ref={fileInputRef}
                                                                                                onChange={handleFileSelect}
                                                                                        />
                                                                                        <div className="flex flex-col items-center">
                                                                                                <div className="p-3 bg-blue-100 text-blue-600 rounded-full mb-3 group-hover:scale-110 transition-transform">
                                                                                                        <Upload size={24} />
                                                                                                </div>
                                                                                                <p className="text-sm font-semibold text-slate-900">Click or Drag & Drop to Upload</p>
                                                                                                <p className="text-xs text-slate-500 mt-1">PNG, JPG, WEBP (Max 50MB per file)</p>
                                                                                        </div>
                                                                                </div>

                                                                                {/* Image Grid */}
                                                                                <div className="mt-4 grid grid-cols-3 gap-3">
                                                                                        {/* Existing Images */}
                                                                                        {existingGallery.map((url, idx) => (
                                                                                                <div key={`exist-${idx}`} className="relative aspect-square rounded-lg overflow-hidden group border border-slate-100">
                                                                                                        <img
                                                                                                                src={url}
                                                                                                                alt="Vendor"
                                                                                                                className="w-full h-full object-cover"
                                                                                                                onError={(e) => {
                                                                                                                        e.currentTarget.onerror = null;
                                                                                                                        e.currentTarget.src = '/vendor-placeholder.svg';
                                                                                                                }}
                                                                                                        />
                                                                                                        <button
                                                                                                                type="button"
                                                                                                                onClick={(e) => { e.stopPropagation(); removeExistingImage(url); }}
                                                                                                                className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                                                                                                        >
                                                                                                                <X size={14} />
                                                                                                        </button>
                                                                                                        <div className="absolute bottom-0 left-0 right-0 bg-black/40 py-1 text-[10px] text-white text-center">Existing</div>
                                                                                                </div>
                                                                                        ))}

                                                                                        {/* New File Previews */}
                                                                                        {imagePreviews.map((url, idx) => (
                                                                                                <div key={`new-${idx}`} className="relative aspect-square rounded-lg overflow-hidden group border-2 border-green-200">
                                                                                                        <img src={url} alt="Preview" className="w-full h-full object-cover" />
                                                                                                        <button
                                                                                                                type="button"
                                                                                                                onClick={(e) => { e.stopPropagation(); removeNewImage(idx); }}
                                                                                                                className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-lg"
                                                                                                        >
                                                                                                                <X size={14} />
                                                                                                        </button>
                                                                                                        <div className="absolute bottom-0 left-0 right-0 bg-green-500/80 py-1 text-[10px] text-white text-center font-bold uppercase">New</div>
                                                                                                </div>
                                                                                        ))}
                                                                                </div>
                                                                        </div>

                                                                        {/* Premium Grant Section */}
                                                                        <div className="p-4 border border-amber-200 bg-amber-50 rounded-lg">
                                                                                <label className="flex items-center space-x-3 cursor-pointer mb-2">
                                                                                        <div className="relative">
                                                                                                <input
                                                                                                        type="checkbox"
                                                                                                        className="sr-only"
                                                                                                        checked={editFormData.isPremium}
                                                                                                        onChange={(e) => setEditFormData({ ...editFormData, isPremium: e.target.checked })}
                                                                                                />
                                                                                                <div className={`block w-10 h-6 rounded-full transition-colors ${editFormData.isPremium ? 'bg-amber-500' : 'bg-slate-300'}`}></div>
                                                                                                <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${editFormData.isPremium ? 'transform translate-x-4' : ''}`}></div>
                                                                                        </div>
                                                                                        <span className="text-sm font-semibold text-amber-900">⭐ Grant Premium Partner Status</span>
                                                                                </label>

                                                                                {editFormData.isPremium && (
                                                                                        <div className="mt-4 space-y-4 border-t border-amber-200 pt-4">
                                                                                                <div>
                                                                                                        <label className="block text-sm font-medium text-amber-900 mb-1.5">Premium Expiry Date</label>
                                                                                                        <input
                                                                                                                type="date"
                                                                                                                value={editFormData.premiumExpiry}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, premiumExpiry: e.target.value })}
                                                                                                                className="w-full px-4 py-2.5 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm bg-white"
                                                                                                        />
                                                                                                </div>
                                                                                                <div>
                                                                                                        <label className="block text-sm font-medium text-amber-900 mb-1.5">Amount Collected (Offline - ₹)</label>
                                                                                                        <input
                                                                                                                type="number"
                                                                                                                min="0"
                                                                                                                onWheel={preventWheelNumberChange}
                                                                                                                onKeyDown={preventNegativeNumberKeys}
                                                                                                                placeholder="e.g. 500, 999 or 0 for free"
                                                                                                                value={editFormData.offlineAmountPaid}
                                                                                                                onChange={(e) => setEditFormData({ ...editFormData, offlineAmountPaid: sanitizeNonNegativeNumber(e.target.value) })}
                                                                                                                className="w-full px-4 py-2.5 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm bg-white"
                                                                                                        />
                                                                                                </div>
                                                                                        </div>
                                                                                )}
                                                                                <div className="pt-6 border-t border-slate-100 mb-6 px-6 pb-2">
                                                                                        <h4 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
                                                                                                <Lock size={16} className="text-blue-500" />
                                                                                                Reset Vendor Password
                                                                                        </h4>
                                                                                        <div className="flex gap-3">
                                                                                                <input
                                                                                                        type="text"
                                                                                                        placeholder="Enter new password"
                                                                                                        value={adminNewPassword}
                                                                                                        onChange={(e) => setAdminNewPassword(e.target.value)}
                                                                                                        className="flex-1 px-4 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                                                                                                />
                                                                                                <button
                                                                                                        type="button"
                                                                                                        onClick={handleAdminResetPassword}
                                                                                                        disabled={isResettingPassword || !adminNewPassword}
                                                                                                        className="px-4 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 rounded-lg text-sm font-bold transition-colors disabled:opacity-50"
                                                                                                >
                                                                                                        {isResettingPassword ? 'Resetting...' : 'Reset'}
                                                                                                </button>
                                                                                        </div>
                                                                                        <p className="text-[10px] text-slate-500 mt-2 italic">
                                                                                                *This will change the vendor's password immediately. They will need to use the new password for their next login.
                                                                                        </p>
                                                                                </div>
                                                                        </div>
                                                                </form>
                                                                <div className="p-6 border-t border-slate-100 flex gap-3 justify-end bg-slate-50">
                                                                        <button
                                                                                type="button"
                                                                                onClick={() => setEditingVendor(null)}
                                                                                className="px-5 py-2.5 text-sm font-medium text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
                                                                        >
                                                                                Cancel
                                                                        </button>
                                                                        <button
                                                                                type="submit"
                                                                                disabled={isSaving}
                                                                                onClick={handleSaveEdit}
                                                                                className="px-5 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-70 flex items-center gap-2"
                                                                        >
                                                                                {isSaving ? 'Saving...' : 'Save Changes'}
                                                                        </button>
                                                                </div>
                                                        </div>
                                                </div>
                                        </div>
                                )
                        }

                        {/* Financial Ledger Form Modal */}
                        {
                                ledgerModalOpen && (
                                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                                                <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setLedgerModalOpen(false)}></div>
                                                <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
                                                        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50 relative z-10 sticky top-0">
                                                                <h3 className="text-xl font-bold text-slate-800">Financial Ledger</h3>
                                                                <button
                                                                        onClick={() => setLedgerModalOpen(false)}
                                                                        className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
                                                                >
                                                                        ×
                                                                </button>
                                                        </div>
                                                        <div className="p-6 overflow-y-auto custom-scrollbar">
                                                                <form onSubmit={handleLedgerSubmit} className="space-y-5">
                                                                        <div>
                                                                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Total Booking Amount (₹)</label>
                                                                                <input
                                                                                        type="number"
                                                                                        min="0"
                                                                                        onWheel={preventWheelNumberChange}
                                                                                        onKeyDown={preventNegativeNumberKeys}
                                                                                        value={ledgerFormData.totalAmount}
                                                                                        onChange={(e) => setLedgerFormData({ ...ledgerFormData, totalAmount: sanitizeNonNegativeNumber(e.target.value) })}
                                                                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
                                                                                        required
                                                                                />
                                                                        </div>
                                                                        <div>
                                                                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Token Advance Received (₹)</label>
                                                                                <input
                                                                                        type="number"
                                                                                        min="0"
                                                                                        onWheel={preventWheelNumberChange}
                                                                                        onKeyDown={preventNegativeNumberKeys}
                                                                                        value={ledgerFormData.tokenAdvancePaid}
                                                                                        onChange={(e) => setLedgerFormData({ ...ledgerFormData, tokenAdvancePaid: sanitizeNonNegativeNumber(e.target.value) })}
                                                                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
                                                                                        required
                                                                                />
                                                                        </div>
                                                                        <div>
                                                                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Platform Commission Kept (₹)</label>
                                                                                <input
                                                                                        type="number"
                                                                                        min="0"
                                                                                        onWheel={preventWheelNumberChange}
                                                                                        onKeyDown={preventNegativeNumberKeys}
                                                                                        value={ledgerFormData.commissionKept}
                                                                                        onChange={(e) => setLedgerFormData({ ...ledgerFormData, commissionKept: sanitizeNonNegativeNumber(e.target.value) })}
                                                                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
                                                                                        required
                                                                                />
                                                                        </div>
                                                                        <div>
                                                                                <label className="block text-sm font-medium text-slate-700 mb-1.5">Payment Reference / UTR Number</label>
                                                                                <input
                                                                                        type="text"
                                                                                        placeholder="e.g. UPI Ref / Bank UTR"
                                                                                        value={ledgerFormData.paymentUtrNumber}
                                                                                        onChange={(e) => setLedgerFormData({ ...ledgerFormData, paymentUtrNumber: e.target.value })}
                                                                                        className="w-full px-4 py-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 text-sm"
                                                                                        required
                                                                                />
                                                                        </div>

                                                                        <div className="mt-6 p-4 border border-blue-200 bg-blue-50 flex justify-between items-center rounded-lg">
                                                                                <span className="text-sm font-medium text-blue-900">Forwarded to Vendor:</span>
                                                                                <span className="text-lg font-bold text-blue-700">
                                                                                        ₹ {Math.max(0, Number(ledgerFormData.tokenAdvancePaid) - Number(ledgerFormData.commissionKept))}
                                                                                </span>
                                                                        </div>

                                                                        <div className="pt-4 flex justify-end gap-3">
                                                                                <button
                                                                                        type="button"
                                                                                        onClick={() => setLedgerModalOpen(false)}
                                                                                        className="px-5 py-2.5 text-sm font-medium text-slate-600 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors"
                                                                                >
                                                                                        Cancel
                                                                                </button>
                                                                                <button
                                                                                        type="submit"
                                                                                        disabled={isSaving}
                                                                                        className="px-5 py-2.5 text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 rounded-lg transition-colors disabled:opacity-70"
                                                                                >
                                                                                        {isSaving ? 'Saving...' : 'Confirm Ledger & Save'}
                                                                                </button>
                                                                        </div>
                                                                </form>
                                                        </div>
                                                </div>
                                        </div>
                                )
                        }

                        <CustomerReceiptModal
                                isOpen={receiptModalOpen}
                                onClose={() => { setReceiptModalOpen(false); setSelectedReceiptLead(null); }}
                                lead={selectedReceiptLead}
                        />
                        <VendorDutySlipModal
                                isOpen={vendorSlipModalOpen}
                                onClose={() => { setVendorSlipModalOpen(false); setSelectedSlipLead(null); }}
                                lead={selectedSlipLead}
                        />
                        <AdminAddVendorModal
                                isOpen={addVendorModalOpen}
                                onClose={() => setAddVendorModalOpen(false)}
                                onVendorAdded={fetchDashboardData}
                                API_BASE={API_BASE}
                        />
                </>
        );
};

export default AdminDashboard;
