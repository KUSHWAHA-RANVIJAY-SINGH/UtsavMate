import React, { useState } from 'react';
import { Printer, X, CheckCircle2 } from 'lucide-react';

const VendorDutySlipModal = ({ isOpen, onClose, lead }) => {
         const [totalAmount, setTotalAmount] = useState('');
         const [advanceTransferred, setAdvanceTransferred] = useState('');

         // Update state when lead changes
         React.useEffect(() => {
                  if (lead) {
                           setTotalAmount(lead.totalAmount ? lead.totalAmount.toString() : '');
                           // For vendor slip, advance is the forwarded amount
                           setAdvanceTransferred(lead.vendorForwardedAmount ? lead.vendorForwardedAmount.toString() : '');
                  }
         }, [lead]);

         if (!isOpen || !lead) return null;

         const handlePrint = () => {
                  window.print();
         };

         const bookingId = `BKG-${new Date(lead.createdAt).getTime().toString().slice(-6)}`;
         const receiptDate = new Date().toLocaleDateString('en-IN', {
                  day: '2-digit', month: 'short', year: 'numeric'
         });
         const eventDate = new Date(lead.eventDate).toLocaleDateString('en-IN', {
                  day: '2-digit', month: 'long', year: 'numeric'
         });

         const total = Number(totalAmount) || 0;
         const advance = Number(advanceTransferred) || 0;
         const balanceDue = total - advance;

         return (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm print:bg-white print:static print:h-auto print:block">
                           {/* Modal Container */}
                           <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative print:shadow-none print:w-full print:max-w-none print:rounded-none">

                                    {/* Controls Header (Hidden on Print) */}
                                    <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-slate-50 sticky top-0 z-10 print:hidden rounded-t-2xl">
                                             <h2 className="font-bold text-slate-800">Generate Vendor Duty Slip</h2>
                                             <div className="flex items-center gap-3">
                                                      <button
                                                               onClick={handlePrint}
                                                               disabled={!totalAmount || !advanceTransferred}
                                                               className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                      >
                                                               <Printer size={18} />
                                                               Print / Save PDF
                                                      </button>
                                                      <button
                                                               onClick={onClose}
                                                               className="text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-200 transition-colors"
                                                      >
                                                               <X size={20} />
                                                      </button>
                                             </div>
                                    </div>

                                    {/* Financial Inputs (Hidden on Print) */}
                                    {(!lead.totalAmount || !lead.vendorForwardedAmount) && (
                                             <div className="p-6 bg-indigo-50 border-b border-indigo-100 print:hidden">
                                                      <h3 className="text-sm font-bold text-indigo-800 mb-4 uppercase tracking-wider">Financial Ledger Setup (Override)</h3>
                                                      <div className="grid grid-cols-2 gap-4">
                                                               <div>
                                                                        <label className="block text-xs font-semibold text-slate-600 mb-1">Total Deal Value (₹)</label>
                                                                        <input
                                                                                 type="number"
                                                                                 value={totalAmount}
                                                                                 onChange={(e) => setTotalAmount(e.target.value)}
                                                                                 placeholder="e.g. 50000"
                                                                                 className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                                                        />
                                                               </div>
                                                               <div>
                                                                        <label className="block text-xs font-semibold text-slate-600 mb-1">Advance Transferred to Vendor (₹)</label>
                                                                        <input
                                                                                 type="number"
                                                                                 value={advanceTransferred}
                                                                                 onChange={(e) => setAdvanceTransferred(e.target.value)}
                                                                                 placeholder="e.g. 10000"
                                                                                 className="w-full px-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                                                        />
                                                               </div>
                                                      </div>
                                                      {(!totalAmount || !advanceTransferred) && (
                                                               <p className="text-xs text-indigo-500 mt-2 font-medium flex items-center gap-1">
                                                                        Please fill in the financial details to enable printing.
                                                               </p>
                                                      )}
                                             </div>
                                    )}

                                    {/* Printable Receipt Area */}
                                    <div id="printable-receipt" className="p-8 bg-white print:p-0">

                                             {/* Header */}
                                             <div className="flex justify-between items-start border-b-2 border-slate-100 pb-6 mb-6">
                                                      <div>
                                                               <div className="flex items-center gap-2 mb-1">
                                                                        <img src="/logo.png" alt="UtsavMate" className="h-10 w-auto" />
                                                               </div>
                                                               <h1 className="text-xl font-black text-slate-800 tracking-tight">Official Vendor Duty Slip / Confirmation Voucher</h1>
                                                      </div>
                                                      <div className="text-right">
                                                               <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Booking ID</p>
                                                               <p className="text-lg font-black text-indigo-600">{bookingId}</p>
                                                               <p className="text-xs text-slate-400 mt-1">Date: {receiptDate}</p>
                                                      </div>
                                             </div>

                                             <div className="grid grid-cols-2 gap-8 mb-8">
                                                      {/* Service/Vendor Info */}
                                                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                                               <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Service Details</h3>
                                                               <p className="font-bold text-slate-800 text-lg">{lead.vendorId?.businessName || 'N/A'}</p>
                                                               <p className="text-sm text-slate-600 mt-1">
                                                                        Category: <span className="font-semibold">{lead.vendorId?.serviceCategory || lead.vendorId?.category || 'N/A'}</span>
                                                               </p>
                                                      </div>

                                                      {/* Customer Info */}
                                                      <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                                               <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Customer Details</h3>
                                                               <p className="font-bold text-slate-800 text-lg">{lead.customerName}</p>
                                                               <p className="text-sm text-slate-600 mt-1">📞 {lead.customerPhone}</p>
                                                               {lead.customerEmail && <p className="text-sm text-slate-600 mt-1">✉️ {lead.customerEmail}</p>}
                                                               <div className="mt-3 pt-3 border-t border-slate-200">
                                                                        <p className="text-xs font-semibold text-slate-500">Event Date</p>
                                                                        <p className="font-bold text-slate-800">{eventDate}</p>
                                                               </div>
                                                      </div>
                                             </div>

                                             {/* Payment Summary */}
                                             <div className="border rounded-xl border-slate-200 overflow-hidden mb-8">
                                                      <div className="bg-slate-50 px-6 py-3 border-b border-slate-200">
                                                               <h3 className="font-bold text-slate-800 uppercase tracking-wide text-sm">Financial Breakdown</h3>
                                                      </div>
                                                      <div className="p-6 space-y-4">
                                                               <div className="flex justify-between items-center text-slate-600">
                                                                        <span className="font-medium">Total Deal Value</span>
                                                                        <span className="font-bold text-lg text-slate-800">₹ {total.toLocaleString('en-IN')}</span>
                                                               </div>

                                                               <div className="flex justify-between items-center bg-emerald-50 p-3 rounded-lg border border-emerald-100 mb-2">
                                                                        <div className="flex flex-col">
                                                                                 <div className="flex items-center gap-2 text-emerald-700 font-semibold">
                                                                                          <CheckCircle2 className="text-emerald-500" size={20} />
                                                                                          Advance Transferred by UtsavMate
                                                                                 </div>
                                                                                 {lead.paymentUtrNumber && (
                                                                                          <span className="text-xs font-medium text-emerald-600/80 ml-7 mt-1">UTR/Ref: {lead.paymentUtrNumber}</span>
                                                                                 )}
                                                                        </div>
                                                                        <span className="font-bold text-lg text-emerald-700">₹ {advance.toLocaleString('en-IN')}</span>
                                                               </div>

                                                               <div className="pt-4 border-t border-slate-100">
                                                                        <div className="flex justify-between items-center bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                                                                                 <div>
                                                                                          <span className="block font-black text-indigo-800 text-lg">Balance to Collect in Cash</span>
                                                                                          <span className="text-xs font-medium text-indigo-600/80">From customer on event day</span>
                                                                                 </div>
                                                                                 <span className="font-black text-2xl text-indigo-700">₹ {balanceDue.toLocaleString('en-IN')}</span>
                                                                        </div>
                                                               </div>
                                                      </div>
                                             </div>

                                             {/* Footer */}
                                             <div className="mt-12 text-center border-t border-slate-100 pt-6">
                                                      <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Important Notice</p>
                                                      <p className="text-sm text-slate-600 italic">By accepting this advance, the vendor confirms the booking for the specified date and time. Failure to provide service may result in platform penalties.</p>
                                             </div>

                                    </div>
                           </div>
                  </div>
         );
};

export default VendorDutySlipModal;
