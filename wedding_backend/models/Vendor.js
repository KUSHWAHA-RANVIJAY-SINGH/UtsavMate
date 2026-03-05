// models/Vendor.js – Mongoose model for wedding service vendors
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
];

const vendorSchema = new mongoose.Schema(
         {
                  businessName: {
                           type: String,
                           required: [true, 'Business name is required'],
                           trim: true,
                  },
                  ownerName: {
                           type: String,
                           required: [true, 'Owner name is required'],
                           trim: true,
                  },
                  phone: {
                           type: String,
                           required: [true, 'Phone number is required'],
                           unique: true,
                           trim: true,
                  },
                  email: {
                           type: String,
                           required: [true, 'Email is required'],
                           unique: true,
                           trim: true,
                           lowercase: true,
                  },
                  password: {
                           type: String,
                           required: [true, 'Password is required'],
                           minlength: 6,
                  },
                  role: {
                           type: String,
                           default: 'vendor',
                           enum: ['vendor', 'admin'],
                  },
                  serviceCategory: {
                           type: String,
                           enum: SERVICE_CATEGORIES,
                           required: [true, 'Service category is required'],
                  },
                  location: {
                           district: { type: String, default: 'Bhojpur' },
                           block: { type: String, trim: true },
                           village: { type: String, trim: true },
                  },
                  pricingStartingAt: {
                           type: Number,
                           min: 0,
                           default: 0,
                  },
                  portfolioImages: {
                           type: [String],
                           default: [],
                  },
                  description: {
                           type: String,
                           trim: true,
                           maxlength: 1000,
                  },
                  servicesProvided: {
                           type: [String],
                           default: [],
                  },
                  isPremium: {
                           type: Boolean,
                           default: false,
                  },
                  isVerified: {
                           type: Boolean,
                           default: false,
                  },
                  rating: {
                           type: Number,
                           default: 0,
                           min: 0,
                           max: 5,
                  },
                  reviewCount: {
                           type: Number,
                           default: 0,
                  },
                  reviews: [
                           {
                                    authorName: { type: String, required: true },
                                    rating: { type: Number, required: true, min: 1, max: 5 },
                                    comment: { type: String, required: true },
                                    createdAt: { type: Date, default: Date.now },
                           }
                  ],
                  isDeleted: {
                           type: Boolean,
                           default: false,
                  },
                  vehicleDetails: {
                           seatingCapacity: { type: Number },
                           acAvailable: { type: Boolean },
                           driverIncluded: { type: Boolean },
                           decorationIncluded: { type: Boolean }
                  },
                  primaryVehicleName: { type: String, default: "" },
                  vehicleType: {
                           type: String,
                           enum: ['SUV', 'Sedan', 'Hatchback', 'Rath', 'Bus/Tempo', 'Vintage', 'Others'],
                           default: "Others"
                  },
         },
         { timestamps: true }
);

// Text index for search
vendorSchema.index({ businessName: 'text', description: 'text' });

module.exports = mongoose.model('Vendor', vendorSchema);
module.exports.SERVICE_CATEGORIES = SERVICE_CATEGORIES;
