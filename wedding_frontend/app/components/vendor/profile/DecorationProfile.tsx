'use client';

import React, { useState, useEffect } from 'react';
import { MapPin, CheckCircle2, QrCode, Share2, Award, Clock, Zap, MessageSquare, Phone, Sparkles, Layout, PartyPopper } from 'lucide-react';
import LightboxGallery from '../../LightboxGallery';
import { Vendor } from '../../VendorCard';
import SharePopup from '../../vendor-profile/SharePopup';
import DecorationLeadModal from './DecorationLeadModal';

interface DecorationProfileViewProps {
    vendor: Vendor & {
        decorationTypes?: string[];
        eventsCovered?: string[];
        experienceYears?: number;
    };
}

export default function DecorationProfile({ vendor }: DecorationProfileViewProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isPhoneRevealed, setIsPhoneRevealed] = useState(false);
    const [isShareModalOpen, setIsShareModalOpen] = useState(false);

    useEffect(() => {
        const revealed = sessionStorage.getItem(`phone_revealed_${vendor._id}`);
        if (revealed === 'true') {
            setIsPhoneRevealed(true);
        }
    }, [vendor._id]);

    const handleRevealPhone = (e: React.MouseEvent) => {
        e.preventDefault();
        setIsModalOpen(true);
    };

    const whatsappNumber = vendor.phone.startsWith('91') ? vendor.phone : `91${vendor.phone}`;
    const whatsappMessage = encodeURIComponent(`Hi ${vendor.businessName}, I saw your decoration portfolio on UtsavMate and would like to discuss my event!`);
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

    return (
        <div className="min-h-screen bg-slate-50 pb-24">
            {/* Header Section */}
            <header className="bg-white border-b border-slate-100 pt-28 pb-12">
                <div className="max-w-6xl mx-auto px-4 md:px-8">
                    <div className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-2xl mb-8 border border-pink-100 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="bg-pink-100 text-pink-700 text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest border border-pink-200">
                                        Decoration & Events
                                    </span>
                                    {vendor.isVerified && (
                                        <div className="flex items-center gap-1.5 bg-blue-50 text-blue-600 px-3 py-1 rounded-full border border-blue-100 shadow-sm">
                                            <CheckCircle2 size={14} />
                                            <span className="text-[10px] font-bold uppercase tracking-wider">Verified</span>
                                        </div>
                                    )}
                                </div>
                                <h1 className="text-4xl md:text-5xl font-display font-extrabold text-slate-900 mb-3 tracking-tight">
                                    {vendor.businessName}
                                </h1>
                                <div className="flex flex-col sm:flex-row sm:items-center text-slate-600 text-[15px] font-medium gap-3 sm:gap-6">
                                    <span className="flex items-center">
                                        <MapPin size={18} className="mr-2 text-pink-600" />
                                        {vendor.location?.village ? `${vendor.location.village}, ` : ''}
                                        {vendor.location?.block ? `${vendor.location.block}, ` : ''}
                                        {vendor.location?.district || 'Ara, Bihar'}
                                    </span>
                                    {vendor.experienceYears ? (
                                        <span className="flex items-center text-pink-700 font-bold bg-pink-50 px-2.5 py-1 rounded-lg">
                                            <Award size={16} className="mr-1.5" />
                                            {vendor.experienceYears}+ Years Experience
                                        </span>
                                    ) : null}
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-3">
                                <div className="flex flex-col items-end">
                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Starting Price</p>
                                    <div className="bg-slate-900 text-white px-6 py-3 rounded-xl border border-slate-800 font-bold shadow-lg flex items-center gap-2">
                                        <span className="text-pink-400 text-xl font-black">₹</span>
                                        <span className="text-2xl">{vendor.pricingStartingAt?.toLocaleString('en-IN') || 'Price on Request'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-4 md:px-8 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">
                        {/* Gallery Section - PRIORITIZED for Decorators */}
                        {vendor.portfolioImages && vendor.portfolioImages.length > 0 && (
                            <section id="gallery">
                                <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                                    <div className="w-1.5 h-8 bg-pink-500 rounded-full"></div>
                                    Our Portfolio
                                </h2>
                                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8">
                                    <LightboxGallery images={vendor.portfolioImages} />
                                </div>
                            </section>
                        )}

                        {/* Summary & About */}
                        <section>
                            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                                <div className="w-1.5 h-8 bg-slate-900 rounded-full"></div>
                                About the Decorator
                            </h3>
                            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm text-slate-600 leading-relaxed text-lg">
                                {vendor.description ? (
                                    <p>{vendor.description}</p>
                                ) : (
                                    <p className="italic text-slate-400">Professional wedding and event decorator specializing in creating magical atmospheres for your special occasions.</p>
                                )}
                            </div>
                        </section>

                        {/* Decoration Types & Specialties */}
                        <section>
                            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                                <div className="w-1.5 h-8 bg-indigo-500 rounded-full"></div>
                                Decoration Specialties
                            </h3>
                            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                                {vendor.decorationTypes && vendor.decorationTypes.length > 0 ? (
                                    <div className="flex flex-wrap gap-3">
                                        {vendor.decorationTypes.map((type, idx) => (
                                            <div key={idx} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 border border-indigo-100 font-bold">
                                                <Sparkles size={16} />
                                                <span>{type}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-slate-500 italic">Floral, Traditional, and Modern theme decorations available.</p>
                                )}
                            </div>
                        </section>

                        {/* Events Covered */}
                        <section>
                            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                                <div className="w-1.5 h-8 bg-emerald-500 rounded-full"></div>
                                Events Covered
                            </h3>
                            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm">
                                {vendor.eventsCovered && vendor.eventsCovered.length > 0 ? (
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        {vendor.eventsCovered.map((event, idx) => (
                                            <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 border border-emerald-100">
                                                <PartyPopper className="text-emerald-500 flex-shrink-0" size={18} />
                                                <span className="font-bold text-slate-700 text-sm">{event}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="flex flex-wrap gap-2">
                                        {['Wedding', 'Reception', 'Engagement', 'Haldi/Mehendi'].map((event, idx) => (
                                            <span key={idx} className="bg-slate-100 text-slate-600 px-3 py-1.5 rounded-lg text-sm font-medium">
                                                {event}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar / Actions */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-28 space-y-6">
                            <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
                                <h3 className="text-xl font-bold text-slate-900 mb-6">Contact Decorator</h3>

                                <div className="space-y-4 mb-8">
                                    <a
                                        href={`tel:${vendor.phone}`}
                                        onClick={!isPhoneRevealed ? handleRevealPhone : undefined}
                                        className="flex items-center gap-4 p-4 rounded-xl bg-pink-50 border border-pink-100 hover:border-pink-300 hover:bg-pink-100 transition-all group cursor-pointer"
                                    >
                                        <div className="w-10 h-10 bg-pink-200 rounded-lg flex items-center justify-center text-pink-700 group-hover:scale-110 transition-transform shadow-sm">
                                            <Phone size={20} />
                                        </div>
                                        <div>
                                            <p className="text-[11px] text-pink-800 font-bold uppercase tracking-wider mb-0.5">
                                                Direct Call
                                            </p>
                                            <p className="text-slate-900 font-extrabold text-lg">
                                                {isPhoneRevealed ? vendor.phone : `${vendor.phone.slice(0, 5)}XXXXX`}
                                            </p>
                                        </div>
                                    </a>

                                    <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center text-blue-600">
                                            <Zap size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-slate-400 font-bold uppercase mb-0.5">Response Time</p>
                                            <p className="text-slate-900 font-bold">Fast Callback</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <button
                                        onClick={() => setIsModalOpen(true)}
                                        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl shadow-md transition-colors flex items-center justify-center gap-2"
                                    >
                                        <Phone size={18} />
                                        Book Now
                                    </button>
                                    <a
                                        href={whatsappLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full bg-[#25D366] text-white font-bold py-4 rounded-xl hover:bg-[#20bd5a] transition-colors shadow-md flex items-center justify-center gap-2"
                                    >
                                        <MessageSquare size={18} />
                                        WhatsApp Chat
                                    </a>
                                </div>
                            </div>

                            {/* Trust Badge */}
                            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-[2rem] p-8 text-white text-center border border-white/5">
                                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 text-pink-400">
                                    <Layout size={30} />
                                </div>
                                <h4 className="font-bold mb-2">UtsavMate Guarantee</h4>
                                <p className="text-slate-400 text-xs leading-relaxed">Verified professionals with quality guarantee for your special day.</p>
                            </div>

                            {/* Share Card */}
                            <div className="bg-white rounded-[2rem] p-8 border border-slate-100 text-center shadow-sm">
                                <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center mx-auto mb-4 text-pink-500 shadow-sm border border-pink-100">
                                    <QrCode size={30} />
                                </div>
                                <h4 className="font-bold text-slate-900 mb-2">Share Artist Profile</h4>
                                <p className="text-slate-500 text-sm mb-6 leading-relaxed">Share this decorator with friends and family.</p>
                                <button
                                    onClick={() => setIsShareModalOpen(true)}
                                    className="w-full bg-white text-slate-900 font-bold py-3 rounded-xl border border-pink-200 hover:bg-pink-50 transition-colors flex items-center justify-center gap-2 shadow-sm"
                                >
                                    <Share2 size={18} /> Share Profile
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <SharePopup
                isOpen={isShareModalOpen}
                onClose={() => setIsShareModalOpen(false)}
                vendorName={vendor.businessName}
                vendorDistrict={vendor.location?.district}
                vendorPrice={vendor.pricingStartingAt}
                slug={vendor.slug}
                vendorId={vendor._id}
            />

            <DecorationLeadModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                vendorId={vendor._id}
                vendorName={vendor.businessName}
                vendorPhone={vendor.phone}
            />
        </div>
    );
}
