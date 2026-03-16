export const siteConfig = {
         supportPhone: "9135173003",
         supportPhoneDisplay: "+91 91351-73003",
         whatsappLink: "https://wa.me/919135173003",
         vendorPortalUrl: "https://vendor.utsavmate.in",
         API_BASE: process.env.NEXT_PUBLIC_API_URL ||
                  (typeof window !== 'undefined' &&
                           (window.location.hostname === 'localhost' ||
                                    window.location.hostname === '127.0.0.1' ||
                                    /^192\.168\./.test(window.location.hostname) ||
                                    /^10\./.test(window.location.hostname) ||
                                    /^[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}$/.test(window.location.hostname))
                           ? `${window.location.protocol}//${window.location.hostname}:5000`
                           : 'https://functionwale.onrender.com'),
         weddingServices: [
                  "Marriage Hall / Lawn",
                  "Car & Vehicle Rent",
                  "Decoration",
                  "Catering",
                  "Photography & Video",
                  "Band / DJ / Orchestra",
                  "Makeup Artist",
                  "Pandit & Ritual Services",
                  "Wedding Cards & Printing",
                  "Mehendi Artist",
                  "Gol-Gappa / Chaat Counter",
                  "Ice-Cream / Sweets Stall"
         ]
};
