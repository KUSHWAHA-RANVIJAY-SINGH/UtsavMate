const mongoose = require('mongoose');

const SERVICE_CATEGORIES = [
         'Car & Vehicle Rent',
         'Marriage Hall / Lawn',
         'Bridal Makeup',
         'Tattoo Artist',
         'Photographer',
         'Event Planner',
         'Caterer',
         'Florist',
         'Mehndi Artist',
         'Jewelry',
         'Invitation Cards',
         'Anchor',
         'Band, Baja & Ghodi',
         'DJ & Sound',
         'Lighting & Decoration',
         'Dance Choreographer',
         'Travel Agent',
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
                                    required: true,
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
                  isVerified: {
                           type: Boolean,
                           default: false,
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
                           capacity: Number,
                           rooms: {
                                    count: Number,
                                    isAc: Boolean
                           },
                           hasParking: Boolean,
                           decorationPolicy: {
                                    type: String,
                                    enum: ["In-house Only", "Outside Allowed", "Customer's Choice"],
                                    default: "Customer's Choice"
                           },
                           foodPolicy: {
                                    type: String,
                                    enum: ["In-house Only", "Outside Allowed", "Both"],
                                    default: "In-house Only"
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
                                    type: Number,
                                    default: 4,
                           },
                           isAc: {
                                    type: Boolean,
                                    default: true,
                           },
                           decorationIncluded: {
                                    type: String,
                                    enum: ["In-house Only", "Outside Allowed", "Customer's Choice"],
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
