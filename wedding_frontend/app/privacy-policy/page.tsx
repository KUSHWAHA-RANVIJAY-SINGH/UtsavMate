export const metadata = {
         title: 'Privacy Policy - UtsavMate',
         description: 'Privacy Policy and data usage guidelines for UtsavMate.',
};

export default function PrivacyPolicyPage() {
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
                                                      Privacy Policy for UtsavMate
                                             </h1>
                                             <p className="text-slate-500 font-medium">
                                                      Last Updated: {currentDate}
                                             </p>
                                    </div>

                                    {/* Legal Text Body */}
                                    <div className="prose prose-slate prose-lg max-w-none text-slate-700 leading-relaxed font-medium">

                                             <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-10 mb-4 tracking-tight">
                                                      1. Information We Collect
                                             </h2>
                                             <p>
                                                      When you register as a user or a vendor on UtsavMate, we collect personal information such as your name, email address, phone number, and location (Ara & Bhojpur).
                                             </p>

                                             <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-10 mb-4 tracking-tight">
                                                      2. How We Use Your Information
                                             </h2>
                                             <p>
                                                      We use your information to connect users with wedding vendors, facilitate communication (via WhatsApp/Call), improve our platform, and send important updates.
                                             </p>

                                             <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-10 mb-4 tracking-tight">
                                                      3. Information Sharing
                                             </h2>
                                             <p>
                                                      We do not sell your personal data. Vendor details are displayed publicly to facilitate bookings. User contact details may be shared with vendors only when an inquiry or booking is made.
                                             </p>

                                             <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-10 mb-4 tracking-tight">
                                                      4. Data Security
                                             </h2>
                                             <p>
                                                      We implement standard security measures to protect your data. However, no internet transmission is 100% secure.
                                             </p>

                                             <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-10 mb-4 tracking-tight">
                                                      Contact Us
                                             </h2>
                                             <p>
                                                      If you have privacy-related questions, contact us at{' '}
                                                      <a href="mailto:privacy@utsavmate.in" className="text-orange-500 hover:text-orange-600 font-semibold underline decoration-orange-200 hover:decoration-orange-500 transition-colors">
                                                               privacy@utsavmate.in
                                                      </a>
                                                      .
                                             </p>

                                    </div>
                           </div>
                  </div>
         );
}
