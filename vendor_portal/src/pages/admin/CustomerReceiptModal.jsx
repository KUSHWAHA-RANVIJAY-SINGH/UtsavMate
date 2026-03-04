import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Printer, X, CheckCircle2, ShieldCheck, Phone, Mail, Calendar, User, Briefcase } from 'lucide-react';

const CustomerReceiptModal = ({ isOpen, onClose, lead }) => {
         const [totalAmount, setTotalAmount] = useState('');
         const [advancePaid, setAdvancePaid] = useState('');

         // Update state when lead changes
         React.useEffect(() => {
                  if (lead) {
                           setTotalAmount(lead.totalAmount ? lead.totalAmount.toString() : '');
                           setAdvancePaid(lead.tokenAdvancePaid ? lead.tokenAdvancePaid.toString() : '');
                  }
         }, [lead]);

         if (!isOpen || !lead) return null;

         const handlePrint = () => {
                  window.print();
         };

         const bookingId = `BKG-${new Date(lead.createdAt || Date.now()).getTime().toString().slice(-6)}`;
         const receiptDate = new Date().toLocaleDateString('en-IN', {
                  day: '2-digit', month: 'short', year: 'numeric'
         });
         const eventDate = lead.eventDate ? new Date(lead.eventDate).toLocaleDateString('en-IN', {
                  day: '2-digit', month: 'long', year: 'numeric'
         }) : 'TBD';

         const displayTotal = lead.totalAmount || Number(totalAmount) || 0;
         const displayAdvance = lead.tokenAdvancePaid || Number(advancePaid) || 0;
         const balanceDue = displayTotal - displayAdvance;

         const vendorName = lead.vendorId?.businessName || lead.businessName || lead.vendorName || 'N/A';
         const vendorCategory = lead.vendorId?.serviceCategory || lead.vendorId?.category || lead.serviceCategory || lead.category || 'N/A';

         // The Modal Content
         const modalContent = (
                  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-900/60 backdrop-blur-sm print:bg-white print:static print:block print:p-0 print:m-0 print:overflow-visible">
                           {/* Print Isolation Style - PORTAL STRATEGY */}
                           <style dangerouslySetInnerHTML={{
                                    __html: `
				@media print {
					/* 1. Hide the entire application root */
					#root {
						display: none !important;
					}
					
					/* 2. Reset body for the portal content */
					html, body {
						height: auto !important;
						overflow: visible !important;
						margin: 0 !important;
						padding: 0 !important;
						background: white !important;
					}

					/* 3. Reveal the portal wrapper */
					#print-portal-wrapper {
						visibility: visible !important;
						display: block !important;
						position: static !important;
						width: 100% !important;
					}

					/* 4. Strip modal styling for paper */
					#printable-receipt-container {
						width: 100% !important;
						max-width: none !important;
						box-shadow: none !important;
						border: none !important;
						border-radius: 0 !important;
						padding: 0 !important;
						margin: 0 !important;
						display: block !important;
						position: static !important;
					}

					.no-print {
						display: none !important;
					}

					* {
						-webkit-print-color-adjust: exact !important;
						print-color-adjust: exact !important;
					}

					@page {
						size: A4;
						margin: 10mm;
					}
				}
			` }} />

                           <div id="print-portal-wrapper" className="flex items-center justify-center w-full h-full pointer-events-none print:block print:static">
                                    <div
                                             id="printable-receipt-container"
                                             className="bg-white rounded-2xl w-full max-w-2xl max-h-[95vh] overflow-y-auto shadow-2xl relative pointer-events-auto print:bg-white print:w-full print:max-w-none print:rounded-none print:p-0 print:overflow-visible print:static print:max-h-none print:block"
                                    >
                                             {/* Controls (Hidden on Print) */}
                                             <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-slate-50 sticky top-0 z-10 no-print rounded-t-2xl">
                                                      <div className="flex items-center gap-2">
                                                               <ShieldCheck className="text-rose-600" size={18} />
                                                               <h2 className="font-bold text-slate-800">Generate Official Receipt</h2>
                                                      </div>
                                                      <div className="flex items-center gap-3">
                                                               <button onClick={handlePrint} className="flex items-center gap-2 bg-rose-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold active:scale-95">
                                                                        <Printer size={18} /> Print / Save PDF
                                                               </button>
                                                               <button onClick={onClose} className="text-slate-400 p-2"><X size={20} /></button>
                                                      </div>
                                             </div>

                                             {/* Receipt Content */}
                                             <div className="p-10 bg-white print:p-0 print:w-full">
                                                      <div className="flex justify-between items-center border-b-2 border-slate-100 pb-8 mb-8">
                                                               <div className="space-y-3">
                                                                        <img src="/logo.png" alt="UtsavMate" className="h-12 w-auto" />
                                                                        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Official Receipt</h1>
                                                               </div>
                                                               <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-left">
                                                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Receipt No</p>
                                                                        <p className="text-xl font-black text-rose-600">{bookingId}</p>
                                                                        <p className="text-[10px] font-black text-slate-700 mt-1">{receiptDate}</p>
                                                               </div>
                                                      </div>

                                                      <div className="grid grid-cols-2 gap-10 mb-10">
                                                               <div>
                                                                        <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2">Customer</h3>
                                                                        <p className="font-black text-slate-900 text-xl">{lead.customerName || 'N/A'}</p>
                                                                        <p className="text-sm text-slate-600">{lead.customerPhone || 'N/A'}</p>
                                                                        <p className="text-sm text-slate-900 font-bold mt-2">Event Date: {eventDate}</p>
                                                               </div>
                                                               <div>
                                                                        <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-widest mb-2">Service Provider</h3>
                                                                        <p className="font-black text-slate-900 text-xl">{vendorName}</p>
                                                                        <div className="inline-block px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] font-black rounded border border-emerald-100 uppercase">
                                                                                 {vendorCategory}
                                                                        </div>
                                                               </div>
                                                      </div>

                                                      <div className="border border-slate-200 rounded-2xl overflow-hidden mb-10">
                                                               <div className="bg-slate-50 px-6 py-3 border-b border-slate-200">
                                                                        <h3 className="font-black text-slate-900 text-xs uppercase">Payment Details</h3>
                                                               </div>
                                                               <div className="p-6 space-y-4">
                                                                        <div className="flex justify-between text-sm text-slate-500">
                                                                                 <span>Total Booking Amount</span>
                                                                                 <span className="font-black text-slate-900">₹ {displayTotal.toLocaleString('en-IN')}</span>
                                                                        </div>
                                                                        <div className="flex justify-between text-sm">
                                                                                 <span className="text-emerald-600 font-bold">Advance Token Paid</span>
                                                                                 <span className="font-black text-emerald-700">- ₹ {displayAdvance.toLocaleString('en-IN')}</span>
                                                                        </div>
                                                                        <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-rose-700">
                                                                                 <span className="font-black text-sm uppercase">Balance Due</span>
                                                                                 <span className="font-black text-2xl">₹ {balanceDue.toLocaleString('en-IN')}</span>
                                                                        </div>
                                                               </div>
                                                      </div>

                                                      <div className="mt-12 text-center text-slate-400 text-[9px] uppercase tracking-widest">
                                                               Thank you for booking with UtsavMate. This is a system generated document.
                                                      </div>
                                             </div>
                                    </div>
                           </div>
                  </div>
         );

         return createPortal(modalContent, document.body);
};

export default CustomerReceiptModal;
