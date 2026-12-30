const mongoose = require('mongoose');

const SERVICE_CATEGORIES = [
         'Marriage Hall / Lawn',
         'Catering',
         'Car & Vehicle Rent',
         'Gol-Gappa / Chaat Counter',
         'Ice-Cream / Sweets Stall',
         'Decoration',
         'Band / DJ / Orchestra',
         'Makeup Artist',
         'Photography & Video',
         'Pandit & Ritual Services',
         'Wedding Cards & Printing',
         'Mehendi Artist',
         'Others'
];

const vendorSchema = new mongoose.Schema(
         {
                  businessName: {
                           type: String,
                           required: true,
                           trim: true,
                  },
                  ownerName: {
                           type: String,
                           required: true,
                           trim: true,
                  },
                  phone: {
                           type: String,
                           required: true,
                           unique: true,
                  },
                  password: {
                           type: String,
                           required: true,
                  },
                  email: {
                           type: String,
                           trim: true,
                           lowercase: true,
                  },
                  serviceCategory: {
                           type: String,
                           required: true,
                           enum: SERVICE_CATEGORIES,
                  },
                  location: {
                           village: String,
                           block: String,
                           district: {
                                    type: String,
                                    default: 'Bhojpur',
                           },
                           state: {
                                    type: String,
                                    default: 'Bihar',
                           },
                  },
                  description: {
                           type: String,
                           trim: true,
                  },
                  portfolioImages: [String],
                  portfolioImageAssets: [
                           {
                                    url: { type: String, required: true },
                                    publicId: { type: String, required: true },
                           },
                  ],
                  isVerified: {
                           type: Boolean,
                           default: false,
                  },
                  isActive: {
                           type: Boolean,
                           default: true,
                  },
                  isDeleted: {
                           type: Boolean,
                           default: false,
                           index: true,
                  },
                  isPremium: {
                           type: Boolean,
                           default: false,
                  },
                  rating: {
                           type: Number,
                           default: 0,
                  },
                  reviewCount: {
                           type: Number,
                           default: 0,
                  },
                  pricingStartingAt: {
                           type: Number,
                           default: 0,
                  },
                  pricingType: {
                           type: String,
                           enum: ['Per Plate', 'Fixed', 'Venue Rent Only', 'Complete Package'],
                           default: 'Fixed',
                  },
                  vegPlatePrice: {
                           type: Number,
                           default: 0,
                  },
                  nonVegPlatePrice: {
                           type: Number,
                           default: 0,
                  },
                  hallDetails: {
                           capacity: { type: String, default: 'Upto 500 Guests' },
                           rooms: { type: String, default: '' },
                           hasParking: { type: String, default: 'No Parking' },
                           foodPolicy: {
                                    type: String,
                                    enum: ["In-house Only", "Outside Allowed", "Both", "Only In-house Catering", "Outside Catering Allowed", "Both Available"],
                                    default: "Outside Catering Allowed"
                           }
                  },
                  primaryVehicleName: {
                           type: String,
                           trim: true,
                  },
                  vehicleType: {
                           type: String,
                           enum: [
                                    'Vintage Car',
                                    'Luxury Car',
                                    'SUV/MUV',
                                    'Sedan',
                                    'Classic/Old School',
                                    'Limousine',
                                    'Convertible',
                                    'Others'
                           ],
                           default: 'Others',
                  },
                  vehicleDetails: {
                           seater: {
                                    type: String,
                                    default: '5 Seater',
                           },
                           isAc: {
                                    type: String,
                                    default: 'AC Available',
                           },
                           driverIncluded: {
                                    type: String,
                                    default: 'Yes',
                           },
                           decorationIncluded: {
                                    type: String,
                                    enum: ["In-house Only", "Outside Allowed", "Customer's Choice", "Included", "Not Allowed"],
                                    default: "Customer's Choice",
                           }
                  },
                  vehiclePricing: {
                           localPackage: {
                                    price: { type: Number, default: 0 },
                                    hoursIncluded: { type: Number, default: 12 },
                                    kmIncluded: { type: Number, default: 50 },
                                    extraKmRate: { type: Number },
                                    extraHourRate: { type: Number }
                           },
                           outstation: {
                                    perKmRate: { type: Number },
                                    minKmPerDay: { type: Number, default: 250 }
                           },
                           extras: {
                                    tollAndParkingExtra: { type: Boolean, default: true },
                                    driverNightChargeExtra: { type: Boolean, default: true }
                           }
                  },
                  slug: {
                           type: String,
                           unique: true,
                           index: true,
                           lowercase: true,
                           trim: true
                  },
                  role: {
                           type: String,
                           default: 'vendor'
                  },
                  // Wedding Cards & Printing specific fields
                  cardTypesOffered: [{
                           type: String,
                           enum: ['printed', 'digital', 'both']
                  }],
                  printedCardsDetails: {
                           minOrderQuantity: Number,
                           pricePer100: Number,
                           paperOptions: [{
                                    type: String,
                                    enum: ['Matt', 'Glossy', 'Handmade', 'Textured', 'Recycled']
                           }],
                           sizeOptions: [{
                                    type: String,
                                    enum: ['5x7', '6x8', '7x9', 'Custom']
                           }]
                  },
                  digitalInvitesDetails: {
                           startingPrice: Number,
                           formatsOffered: [{
                                    type: String,
                                    enum: ['MP4', 'GIF', 'SVG', 'PDF', 'Animated Video']
                           }],
                           customDesignAvailable: Boolean
                  },
                  additionalServices: [{
                           type: String,
                           enum: ['Envelope Printing', 'Address Printing', 'Return Gifts', 'Shipping Available', 'Rush Orders Available']
                  }],
                  turnaroundTime: String,
                  responseTime: String,

                  // Pandit & Ritual Services specific fields
                  experience: Number,
                  languages: [{
                           type: String,
                           enum: ['Hindi', 'Sanskrit', 'English', 'Bhojpuri', 'Maithili']
                  }],
                  rituals: [{
                           type: String,
                           enum: [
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
                           ]
                  }],
                  vedShakha: {
                           type: String,
                           enum: ['Rigveda', 'Yajurveda', 'Samveda', 'Atharvaveda', 'None']
                  },
                  availability: {
                           type: String,
                           enum: ['Full Time', 'Weekends Only', 'Evenings Only', 'Flexible']
                  },
                  serviceArea: [{
                           type: String,
                           enum: ['Ara City', 'Bhojpur District', 'Nearby Villages', 'Will travel to other cities']
                  }],
                  travelCharges: String,
                  samagriArrangement: {
                           type: String,
                           enum: ['I provide all samagri', 'Family needs to arrange', 'Partially provided']
                  },
                  feeStructure: {
                           startingPrice: Number,
                           weddingPujaRange: String,
                           grihaPraveshRange: String,
                           otherRituals: String
                  },
                  certifications: String,

                  // Photography & Video specific fields
                  yearsOfExperience: Number,
                  teamSize: String,
                  servicesOffered: [{
                           type: String,
                           enum: [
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
                           ]
                   }],
                   photographyStyle: [{
                            type: String,
                            enum: ['Candid', 'Traditional', 'Artistic', 'Documentary', 'Fashion']
                   }],
                   equipment: [{
                            type: String,
                            enum: ['DSLR Cameras', 'Mirrorless Cameras', 'Drone', 'Gimbal/Stabilizer', 'Studio Setup', 'Lighting Equipment']
                   }],
                   coverageOptions: [{
                            type: String,
                            enum: ['Full Day (12+ hours)', 'Half Day (6-8 hours)', 'Per Event Basis']
                   }],
                   deliverables: [{
                            type: String,
                            enum: [
                                     'High-res Photos (Digital)',
                                     'Printed Album',
                                     'Photo Book',
                                     'USB Drive with all photos',
                                     'Video Highlights (3-5 mins)',
                                     'Full Wedding Video',
                                     'Raw Footage'
                            ]
                   }],
                   turnaroundTime: String,
                   secondPhotographer: {
                            type: String,
                            enum: ['Available at extra cost', 'Included in package', 'Not available']
                   },
                   pricingPackages: {
                            startingPrice: Number,
                            packages: [{
                                     name: String,  // Silver, Gold, Platinum
                                     description: String,
                                     price: Number,
                                     features: [String]
                            }]
                   },

                   // Decoration specific fields
                   decorationTypes: [{
                            type: String,
                            enum: ['Floral', 'Theme Based', 'Lighting & Truss', 'Balloon Decor', 'Traditional', 'Modern/Minimalist']
                   }],
                   eventsCovered: [{
                            type: String,
                            enum: ['Wedding', 'Reception', 'Haldi & Mehendi', 'Sangeet', 'Corporate Events', 'Birthdays']
                   }],
                   experienceYears: Number,

                   // Generic features & amenities, overridden for this category
                   featuresAndAmenities: {
                            type: Map,
                            of: Boolean,
                            default: {}
                   },

                   // Bulk discovery / onboarding tracking fields
                   needsPhotos: {
                            type: Boolean,
                            default: false
                   },
                   source: {
                            type: String,
                            enum: ['signup', 'admin', 'bulk_import'],
                            default: 'signup'
                   },
                   isClaimed: {
                            type: Boolean,
                            default: true
                   },
                   googleMapsUrl: {
                            type: String,
                            trim: true
                   },
                   address: {
                            type: String,
                            trim: true
                   }
          },
          { timestamps: true }
);

// Pre-save hook to generate slug
vendorSchema.pre('save', async function (next) {
         if (!this.isModified('businessName') && !this.isModified('location.district') && this.slug) {
                  return next();
         }

         // Generate base slug: businessName-district
         let baseSlug = `${this.businessName}-${this.location.district || 'Bihar'}`
                  .toLowerCase()
                  .replace(/[^a-z0-9]/g, '-') // Replace non-alphanumeric with hyphen
                  .replace(/-+/g, '-')        // Replace multiple hyphens with single
                  .replace(/^-|-$/g, '');     // Remove leading/trailing hyphens

         // Ensure uniqueness
         let slug = baseSlug;
         let counter = 1;
         const Vendor = mongoose.model('Vendor');

         while (await Vendor.findOne({ slug, _id: { $ne: this._id } })) {
                  slug = `${baseSlug}-${counter}`;
                  counter++;
         }

         this.slug = slug;
         next();
});

// Text index for search
vendorSchema.index({ businessName: 'text', description: 'text', slug: 'text' });

module.exports = mongoose.model('Vendor', vendorSchema);
module.exports.SERVICE_CATEGORIES = SERVICE_CATEGORIES;
