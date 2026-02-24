export const metadata = {
         title: 'Terms & Conditions - UtsavMate',
         description: 'Terms and Conditions for using the UtsavMate marketplace.',
};

export default function TermsPage() {
         const currentDate = new Date().toLocaleDateString('en-US', {
                  month: 'long',
                  day: 'numeric',
                  year: 'numeric',
         });

         return (
                  <div className="min-h-screen bg-slate-50 pt-[72px] md:pt-[80px]">
                           <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 lg:py-24">

                                    {/* Header content */}
                                    <div className="mb-12 border-b border-slate-200 pb-8 text-center md:text-left">
                                             <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-4 font-display">
                                                      Terms & Conditions
                                             </h1>
                                             <p className="text-slate-500 font-medium">
                                                      Last Updated: {currentDate}
                                             </p>
                                    </div>

                                    {/* Legal Text Body */}
                                    <div className="prose prose-slate prose-lg max-w-none text-slate-700 leading-relaxed font-medium">

                                             <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-10 mb-4 tracking-tight">
                                                      1. Acceptance of Terms
                                             </h2>
                                             <p>
                                                      By accessing UtsavMate.in, you agree to these Terms. UtsavMate is an online marketplace connecting customers with wedding service providers in Bihar.
                                             </p>

                                             <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-10 mb-4 tracking-tight">
                                                      2. Vendor Responsibilities
                                             </h2>
                                             <p>
                                                      Vendors must provide accurate pricing, high-quality images, and genuine service descriptions. UtsavMate reserves the right to remove unverified or fraudulent vendors.
                                             </p>

                                             <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-10 mb-4 tracking-tight">
                                                      3. User Responsibilities
                                             </h2>
                                             <p>
                                                      Users agree to use the platform for genuine booking inquiries. UtsavMate is a facilitator and is not directly responsible for the quality of offline services provided by the vendors.
                                             </p>

                                             <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-10 mb-4 tracking-tight">
                                                      4. Payments and Bookings
                                             </h2>
                                             <p>
                                                      Currently, UtsavMate facilitates connections. Any advance payments or contracts made directly between the user and the vendor are at their own risk. UtsavMate does not charge commissions on direct offline dealings unless specified.
                                             </p>

                                             <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-10 mb-4 tracking-tight">
                                                      Contact Us
                                             </h2>
                                             <p>
                                                      For any disputes or terms-related queries, email us at{' '}
                                                      <a href="mailto:support@utsavmate.in" className="text-orange-500 hover:text-orange-600 font-semibold underline decoration-orange-200 hover:decoration-orange-500 transition-colors">
                                                               support@utsavmate.in
                                                      </a>
                                                      .
                                             </p>

                                    </div>
                           </div>
                  </div>
         );
}
